//! Issue #198 acceptance gate: fused multi-weight search vs repeated
//! single-weight calls, with a bit-exact parity assertion per shape.
//!
//! This is the ship/don't-ship measurement for `try_search_lambda_aware_multi`
//! and friends. The crate itself carries only a quick-reference bench
//! (arrowspace-rs `benches/multiweight_search_bench.rs`); the numbers recorded
//! here decide whether the API stays enabled or gets deprecated in 0.32.
//!
//! Arms per (n, W, k) cell, mirroring the issue's cost model:
//!   scan_a    = try_search_lambda_aware x W          (reference)
//!   scan_b    = try_search_lambda_aware_multi        (fused)
//!   hybrid_c  = search_lambda_aware_hybrid x W       (reference)
//!   hybrid_d  = try_search_lambda_aware_hybrid_multi (fused)
//!   prep_e    = try_prepare_query_item + W searches
//!   prep_f    = try_prepare_multi_search + one multi call
//! e/f isolate the lambda read-out reuse the single-weight path repeats;
//! report them separately from a/b/c/d and do not blend ratios across n.
//!
//! Parity: before timing each cell, the fused output is asserted bit-exact
//! (index and f64::to_bits()) against the repeated-call reference, so a leg
//! that measures speed without correctness cannot pass. Determinism: the
//! fused scan must answer byte-identically five times per cell.
//!
//! Query pool: rows taken via `get_item` then re-prepared through
//! `try_prepare_query_item`, keeping every query in-distribution (the eps
//! trap and the repo rule against random out-of-distribution queries).
//!
//! Compiles only under `--features local-arrowspace` with a path-swap
//! arrowspace carrying #198 (see bench.yml `v031` job).

#![expect(dead_code)]

use arrowspace::builder::ArrowSpaceBuilder;
use arrowspace::core::{ArrowItem, ArrowSpace};
use arrowspace::graph::GraphLaplacian;
use arrowspace::search::multiweight::MultiSearchResults;
use criterion::{Criterion, criterion_group, criterion_main};
use std::hint::black_box;
use std::time::Duration;

mod common;

fn heavy_enabled() -> bool {
    std::env::var("V031_HEAVY").as_deref() == Ok("1")
}

fn index(
    rows: Vec<Vec<f64>>,
    eps: f64,
    k: usize,
    topk: usize,
    sigma: Option<f64>,
) -> (ArrowSpace, GraphLaplacian) {
    ArrowSpaceBuilder::new()
        .with_seed(common::SEED)
        .with_lambda_graph(eps, k, topk, 2.0, sigma)
        .with_sparsity_check(false)
        .build(rows)
}

fn bit_exact(got: &MultiSearchResults, want: &MultiSearchResults, cell: &str) {
    assert_eq!(got.len(), want.len(), "{cell}: one set per weight");
    for (w, (g, r)) in got.iter().zip(want).enumerate() {
        assert_eq!(g.len(), r.len(), "{cell}: slot {w} length");
        for (rank, ((gi, gs), (ri, rs))) in g.iter().zip(r).enumerate() {
            assert_eq!(gi, ri, "{cell}: slot {w} rank {rank} index");
            assert_eq!(
                gs.to_bits(),
                rs.to_bits(),
                "{cell}: slot {w} rank {rank} score bits"
            );
        }
    }
}

fn score_bits(r: &MultiSearchResults) -> Vec<(u64, u64)> {
    r.iter()
        .flat_map(|set| set.iter().map(|(i, s)| (*i as u64, s.to_bits())))
        .collect()
}

fn suite(c: &mut Criterion) {
    let cells: Vec<(&str, usize, usize, (f64, usize, usize, Option<f64>))> = {
        let mut v = vec![
            ("n500-d64", 500usize, 64usize, (1.5, 6, 3, None)),
            ("n500-d384", 500, 384, (1.5, 6, 3, None)),
            ("n2000-d384", 2_000, 384, (1.5, 6, 3, None)),
            ("n80000-d384", 80_000, 384, (1.5, 6, 3, None)),
        ];
        if heavy_enabled() {
            // CVE mimic params from pyarrowspace test_8_CVE_db_sweep.
            v.push((
                "n300000-d384-cve",
                300_000,
                384,
                (1.31, 25, 15, Some(0.535)),
            ));
        }
        v
    };

    for (label, n, d, (eps, ck, topk, sigma)) in cells {
        let rows = common::clustered_rows(n, d, d / 4 + 1);
        let (aspace, gl) = index(rows, eps, ck, topk, sigma);

        // Query pool: stored rows whose prepared lambda is non-degenerate.
        let mut queries: Vec<ArrowItem> = Vec::new();
        let stride = (n / 256).max(1);
        let mut i = 0usize;
        while queries.len() < 8 && i < n {
            let raw = aspace.get_item(i).item;
            if let Ok(lambda) = aspace.try_prepare_query_item(&raw, &gl) {
                queries.push(ArrowItem::new(&raw, lambda));
            }
            i += stride;
        }
        assert!(!queries.is_empty(), "{label}: need a usable query pool");

        for (weights, alphas) in [
            (2usize, vec![0.0, 1.0]),
            (3, vec![0.25, 0.5, 0.75]),
            (8, vec![0.0, 0.1, 0.25, 0.5, 0.5, 0.65, 0.9, 1.0]),
        ] {
            for k in [10usize, 50] {
                let cell = format!("{label}/W{weights}/k{k}");
                let a = &alphas;

                // Parity before timing: fused == repeated reference, bits exact.
                for q in queries.iter().take(3) {
                    let ref_scan: MultiSearchResults = a
                        .iter()
                        .map(|&w| aspace.try_search_lambda_aware(q, k, w).unwrap())
                        .collect();
                    bit_exact(
                        &black_box(aspace.try_search_lambda_aware_multi(q, k, a).unwrap()),
                        &ref_scan,
                        &format!("{cell} scan"),
                    );
                    let ref_hyb: MultiSearchResults = a
                        .iter()
                        .map(|&w| aspace.search_lambda_aware_hybrid(q, k, w))
                        .collect();
                    bit_exact(
                        &black_box(
                            aspace
                                .try_search_lambda_aware_hybrid_multi(q, k, a)
                                .unwrap(),
                        ),
                        &ref_hyb,
                        &format!("{cell} hybrid"),
                    );
                }

                // Determinism: five identical fused calls must be byte-identical.
                let q0 = &queries[0];
                let first = score_bits(&aspace.try_search_lambda_aware_multi(q0, k, a).unwrap());
                for _ in 0..4 {
                    assert_eq!(
                        first,
                        score_bits(&aspace.try_search_lambda_aware_multi(q0, k, a).unwrap()),
                        "{cell}: fused scan not repeatable"
                    );
                }

                c.bench_function(&format!("scan_a/{cell}"), |b| {
                    b.iter(|| {
                        for q in black_box(&queries) {
                            black_box(
                                a.iter()
                                    .map(|&w| aspace.try_search_lambda_aware(q, k, w).unwrap())
                                    .collect::<Vec<_>>(),
                            );
                        }
                    });
                });
                c.bench_function(&format!("scan_b/{cell}"), |b| {
                    b.iter(|| {
                        for q in black_box(&queries) {
                            black_box(aspace.try_search_lambda_aware_multi(q, k, a).unwrap());
                        }
                    });
                });
                c.bench_function(&format!("hybrid_c/{cell}"), |b| {
                    b.iter(|| {
                        for q in black_box(&queries) {
                            black_box(
                                a.iter()
                                    .map(|&w| aspace.search_lambda_aware_hybrid(q, k, w))
                                    .collect::<Vec<_>>(),
                            );
                        }
                    });
                });
                c.bench_function(&format!("hybrid_d/{cell}"), |b| {
                    b.iter(|| {
                        for q in black_box(&queries) {
                            black_box(
                                aspace
                                    .try_search_lambda_aware_hybrid_multi(q, k, a)
                                    .unwrap(),
                            );
                        }
                    });
                });

                if weights == 3 {
                    c.bench_function(&format!("prep_e/{cell}"), |b| {
                        b.iter(|| {
                            let raw = black_box(&queries[0].item).clone();
                            let lambda = aspace.try_prepare_query_item(&raw, &gl).unwrap();
                            let q = ArrowItem::new(&raw, lambda);
                            black_box(
                                a.iter()
                                    .map(|&w| aspace.try_search_lambda_aware(&q, k, w).unwrap())
                                    .collect::<Vec<_>>(),
                            );
                        });
                    });
                    c.bench_function(&format!("prep_f/{cell}"), |b| {
                        b.iter(|| {
                            let raw = black_box(&queries[0].item).clone();
                            let p = aspace.try_prepare_multi_search(&raw, &gl).unwrap();
                            black_box(p.try_search_multi(k, a).unwrap());
                        });
                    });
                }
            }
        }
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
