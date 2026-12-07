//! Issue #196 acceptance gate: `try_append_items` throughput.
//!
//! Canonical home of the "<= 2 ms per item at 40000x384" bar. The local
//! quick-reference in arrowspace-rs `benches/append_bench.rs` only shows the
//! cost shape; numbers recorded here are the release gate.
//!
//! Method notes:
//! - The measured routine is the full staged append sequence (1000 rows in
//!   `batch` blocks per pass). The pristine index is re-materialised in the
//!   batched setup (`ArrowSpace` is `Clone`), so criterion does not time the
//!   clone and repeated iterations append identical content to identical
//!   state. Divide wall time by the staged row count for ms/item.
//! - Two call shapes are reported separately and MUST NOT be blended:
//!   batched (one call per staged block) amortises the per-call promotion
//!   copy of the dense matrix; the per-row shape pays that copy every call
//!   and is the shape expected to breach the bar until the stored type
//!   becomes growable.
//! - Base graphs use `with_lambda_graph(1.5, 6, 3, 2.0, None)`: the eps trap
//!   (empty feature graph at default eps on clustered data) applies to the
//!   append path exactly as to the search path, since promotion scores
//!   through the query machinery.
//! - Compiles only under `--features local-arrowspace` with a path-swap
//!   arrowspace carrying #196 (see bench.yml `v031` job).

#![expect(dead_code)]

use arrowspace::append::AppendDegeneratePolicy;
use arrowspace::builder::ArrowSpaceBuilder;
use arrowspace::core::ArrowSpace;
use arrowspace::graph::GraphLaplacian;
use criterion::{BatchSize, Criterion, criterion_group, criterion_main};
use rand::prelude::*;
use rand_chacha::ChaCha8Rng;
use std::hint::black_box;
use std::time::Duration;

mod common;
use common::SEED;

/// Disjoint fresh rows for promotion: a different stream from
/// `common::clustered_rows`, so appended content never duplicates base rows.
fn fresh_rows(n: usize, d: usize, salt: u64) -> Vec<Vec<f64>> {
    let mut rng = ChaCha8Rng::seed_from_u64(SEED.wrapping_add(salt));
    (0..n)
        .map(|_| {
            (0..d)
                .map(|_| rng.random_range(0.0..1.0))
                .collect::<Vec<f64>>()
        })
        .collect()
}

fn base_index(rows: Vec<Vec<f64>>) -> (ArrowSpace, GraphLaplacian) {
    ArrowSpaceBuilder::new()
        .with_seed(SEED)
        .with_lambda_graph(1.5, 6, 3, 2.0, None)
        .with_sparsity_check(false)
        .build(rows)
}

/// One measured group: appends the whole staged set in blocks of `batch`.
fn append_shape(
    c: &mut Criterion,
    group: &str,
    base: &ArrowSpace,
    gl: &GraphLaplacian,
    staged: &[Vec<f64>],
    batch: usize,
) {
    c.bench_function(&format!("{group}/batch{batch}"), |b| {
        b.iter_batched(
            || (base.clone(), staged.to_vec()),
            |(mut aspace, rows)| {
                let mut promoted = 0usize;
                while promoted < rows.len() {
                    let end = (promoted + batch).min(rows.len());
                    let summary = aspace
                        .try_append_items(&rows[promoted..end], gl, AppendDegeneratePolicy::Error)
                        .expect("append must accept finite, dimension-correct rows");
                    assert_eq!(summary.added, end - promoted);
                    promoted = end;
                }
                assert_eq!(aspace.nitems, base.nitems + rows.len());
                black_box(&aspace);
            },
            BatchSize::LargeInput,
        );
    });
}

fn suite(c: &mut Criterion) {
    // Gate config from the issue: 40000 x 384, 1000 staged rows.
    {
        let d = 384usize;
        let rows = common::clustered_rows(40_000, d, 48);
        let (base, gl) = base_index(rows);
        let staged = fresh_rows(1_000, d, 7_777);
        // Untimed sanity: the query machinery must accept an appended-shape
        // probe against the frozen graph (same path promotion will use).
        let probe = &staged[0];
        let lambda = base
            .try_prepare_query_item(probe, &gl)
            .expect("probe lambda must be non-degenerate");
        let item = arrowspace::core::ArrowItem::new(probe, lambda);
        black_box(
            base.try_search_lambda_aware(&item, 10, 1.0)
                .expect("search on base index"),
        );
        append_shape(c, "n40000-d384", &base, &gl, &staged, 1_000);
        append_shape(c, "n40000-d384", &base, &gl, &staged, 100);
        append_shape(c, "n40000-d384", &base, &gl, &staged[0..40], 1);
    }

    // Evidence-scale config from the issue table (10500 x 384).
    {
        let d = 384usize;
        let rows = common::clustered_rows(10_500, d, 32);
        let (base, gl) = base_index(rows);
        let staged = fresh_rows(1_000, d, 7_777);
        append_shape(c, "n10500-d384", &base, &gl, &staged, 1_000);
        append_shape(c, "n10500-d384", &base, &gl, &staged, 100);
        append_shape(c, "n10500-d384", &base, &gl, &staged[0..40], 1);
    }

    // Small-shape reference: 5000 x 128 (tier-2 scale-test config).
    {
        let d = 128usize;
        let rows = common::clustered_rows(5_000, d, 16);
        let (base, gl) = base_index(rows);
        let staged = fresh_rows(500, d, 7_777);
        append_shape(c, "n5000-d128", &base, &gl, &staged, 100);
        append_shape(c, "n5000-d128", &base, &gl, &staged[0..40], 1);
    }
}

criterion_group! {
    name = benches;
    config = Criterion::default()
        .sample_size(10)
        .measurement_time(Duration::from_secs(5))
        .warm_up_time(Duration::from_secs(1));
    targets = suite
}
criterion_main!(benches);
