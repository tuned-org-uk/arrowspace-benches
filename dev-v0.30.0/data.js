window.BENCHMARK_DATA = {
  "lastUpdate": 1798909643180,
  "repoUrl": "https://github.com/tuned-org-uk/arrowspace-benches",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "tunedconsulting@gmail.com",
            "name": "Lorenzo",
            "username": "Mec-iS"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3e4ab4f0fe9df62ed277af58df123eb26c56345",
          "message": "Merge pull request #3 from tuned-org-uk/bench/v0.30.0-dispersion-gate\n\nbench: dispersion A/B + twonn in matrix, v0.30.0 leg, iai gate decoupled",
          "timestamp": "2026-10-16T02:37:00+09:00",
          "tree_id": "27553ba19e4ba32d7f6217fae20dd9b3eeffeba0",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/f3e4ab4f0fe9df62ed277af58df123eb26c56345"
        },
        "date": 1792101093057,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15298217,
            "range": "± 1087035",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41075638,
            "range": "± 665124",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74263928,
            "range": "± 2316468",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190429962,
            "range": "± 4133287",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 568175172755,
            "range": "± 982030264",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 849069071,
            "range": "± 24861467",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 281561276,
            "range": "± 1451467",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1156434,
            "range": "± 57516",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 491836719,
            "range": "± 2128680",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 112928,
            "range": "± 775",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7916,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8599,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 164782878,
            "range": "± 685325",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 7445160397,
            "range": "± 13947435",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 101104,
            "range": "± 2300",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2358467,
            "range": "± 32579",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7773795,
            "range": "± 40336",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11782128595,
            "range": "± 32169656",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 40052411,
            "range": "± 426548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14952393,
            "range": "± 243774",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 192102,
            "range": "± 2399",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 42572244,
            "range": "± 2041915",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15315191,
            "range": "± 489250",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 242182,
            "range": "± 36664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27625537,
            "range": "± 2167221",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13200,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 435,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 512,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1057203,
            "range": "± 10465",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 136859109,
            "range": "± 1612563",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 308192,
            "range": "± 8764",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 146553,
            "range": "± 2247",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14334,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 307570,
            "range": "± 10116",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 163541,
            "range": "± 2091",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14462,
            "range": "± 802",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 219438,
            "range": "± 7926",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13098,
            "range": "± 444",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 443,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 187993,
            "range": "± 5873",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 964010,
            "range": "± 28197",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1104312,
            "range": "± 43338",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1136820402,
            "range": "± 8193491",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1127541128,
            "range": "± 18822429",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9527829510,
            "range": "± 43152373",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9494531638,
            "range": "± 38198722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226345114651,
            "range": "± 948061489",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 236009728970,
            "range": "± 1288690126",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "fa16b862cccc7deda006a49660001c46df161740",
          "message": "bench(criterion): record v0.30.0 results [skip ci]",
          "timestamp": "2026-10-15T21:51:35Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/fa16b862cccc7deda006a49660001c46df161740"
        },
        "date": 1792168015468,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15239452,
            "range": "± 148527",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40661479,
            "range": "± 405003",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72905756,
            "range": "± 1229971",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 188142909,
            "range": "± 3106938",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 553663241794,
            "range": "± 538218192",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 853633532,
            "range": "± 13512147",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 304071701,
            "range": "± 1782297",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1469120,
            "range": "± 58255",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 495360913,
            "range": "± 17138784",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 114950,
            "range": "± 1328",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7923,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8631,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 162694268,
            "range": "± 1391597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 7485328714,
            "range": "± 94737732",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 103792,
            "range": "± 2419",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2443290,
            "range": "± 36953",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 8014240,
            "range": "± 43604",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10857216904,
            "range": "± 81395677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 40478700,
            "range": "± 1864846",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16907372,
            "range": "± 313391",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 250464,
            "range": "± 10935",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 44811020,
            "range": "± 1492624",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 17235748,
            "range": "± 214410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 270330,
            "range": "± 16914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 29393668,
            "range": "± 1494800",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13384,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 386,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 457,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 998328,
            "range": "± 8273",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 137383856,
            "range": "± 634949",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 317545,
            "range": "± 7120",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 145384,
            "range": "± 2255",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14559,
            "range": "± 581",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 319203,
            "range": "± 8182",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 162148,
            "range": "± 4096",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14596,
            "range": "± 482",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 223352,
            "range": "± 8853",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13283,
            "range": "± 374",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 376,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 442,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 194521,
            "range": "± 6737",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 957086,
            "range": "± 59031",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1055695,
            "range": "± 178866",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1236252592,
            "range": "± 12518136",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1189722396,
            "range": "± 23447676",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9954875429,
            "range": "± 41409169",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9615320123,
            "range": "± 58885957",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 243507956011,
            "range": "± 2149365966",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 236395622801,
            "range": "± 2026586281",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "fa16b862cccc7deda006a49660001c46df161740",
          "message": "bench(criterion): record v0.30.0 results [skip ci]",
          "timestamp": "2026-10-15T21:51:35Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/fa16b862cccc7deda006a49660001c46df161740"
        },
        "date": 1792249351752,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11492391,
            "range": "± 534883",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31230284,
            "range": "± 300549",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 55738363,
            "range": "± 982602",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 144203646,
            "range": "± 2143686",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 416664802623,
            "range": "± 647035317",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629541159,
            "range": "± 5705316",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225575895,
            "range": "± 604298",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 953660,
            "range": "± 147187",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 332562911,
            "range": "± 390597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 82263,
            "range": "± 1062",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4960,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5538,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 124774264,
            "range": "± 363382",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 5416672497,
            "range": "± 4390380",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 71373,
            "range": "± 1101",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1819017,
            "range": "± 10535",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5322589,
            "range": "± 41540",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8538468634,
            "range": "± 196548413",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30252834,
            "range": "± 18159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11479926,
            "range": "± 33474",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 126387,
            "range": "± 3598",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30259957,
            "range": "± 15032",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11843425,
            "range": "± 34334",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 120350,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17021010,
            "range": "± 33360",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10767,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 339,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 399,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 793991,
            "range": "± 8061",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101767455,
            "range": "± 375280",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 233983,
            "range": "± 3784",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 114553,
            "range": "± 3141",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11531,
            "range": "± 418",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 233308,
            "range": "± 3300",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 130003,
            "range": "± 1495",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11550,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 161491,
            "range": "± 3936",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10446,
            "range": "± 424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 314,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 370,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 147917,
            "range": "± 5578",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 729084,
            "range": "± 36615",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831406,
            "range": "± 40707",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 859683096,
            "range": "± 4584064",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 858961388,
            "range": "± 3398394",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7705333483,
            "range": "± 21862417",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7729744431,
            "range": "± 31063410",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 219315034349,
            "range": "± 1479771696",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 234689609589,
            "range": "± 1849059074",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "fa16b862cccc7deda006a49660001c46df161740",
          "message": "bench(criterion): record v0.30.0 results [skip ci]",
          "timestamp": "2026-10-15T21:51:35Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/fa16b862cccc7deda006a49660001c46df161740"
        },
        "date": 1792337559636,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11421466,
            "range": "± 85917",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31178568,
            "range": "± 738911",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 55444638,
            "range": "± 1019855",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 144041725,
            "range": "± 2263566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 418894929986,
            "range": "± 2076985929",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629805445,
            "range": "± 480481",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 228730647,
            "range": "± 1182710",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 774869,
            "range": "± 18986",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 332182058,
            "range": "± 284566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 82817,
            "range": "± 1296",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4964,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5545,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 123160006,
            "range": "± 1265308",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 5431516568,
            "range": "± 156642669",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 74012,
            "range": "± 1048",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1819221,
            "range": "± 10214",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5325104,
            "range": "± 28843",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8552996488,
            "range": "± 47215769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30700985,
            "range": "± 84656",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11529157,
            "range": "± 19634",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 142187,
            "range": "± 3768",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30342485,
            "range": "± 20119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11808176,
            "range": "± 17972",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 143605,
            "range": "± 2330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17046543,
            "range": "± 123257",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10743,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 298,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 372,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 805595,
            "range": "± 7166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101509671,
            "range": "± 349068",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 233359,
            "range": "± 6638",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 117120,
            "range": "± 4040",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11371,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 233952,
            "range": "± 3711",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 129910,
            "range": "± 2642",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11608,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 162390,
            "range": "± 4287",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10573,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 314,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 368,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 146073,
            "range": "± 4307",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 726836,
            "range": "± 27917",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 822124,
            "range": "± 47321",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 855756648,
            "range": "± 4727981",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 853006924,
            "range": "± 6388604",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7601190773,
            "range": "± 25440696",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7743351315,
            "range": "± 22745757",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 221025524276,
            "range": "± 1152673461",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 233452225430,
            "range": "± 846106853",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tunedconsulting@gmail.com",
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS"
          },
          "committer": {
            "email": "tunedconsulting@gmail.com",
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS"
          },
          "distinct": true,
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T07:47:58+01:00",
          "tree_id": "cea27bdc3acefb73fe598929dc989354bb16f651",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792403946462,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 17032712,
            "range": "± 250730",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44527645,
            "range": "± 622097",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 83733329,
            "range": "± 1812002",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 208456532,
            "range": "± 3724146",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 796252272,
            "range": "± 1041085",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 321707658,
            "range": "± 1499753",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 674042,
            "range": "± 19765",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 373882597,
            "range": "± 816407",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 100016,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7774,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8564,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 82476,
            "range": "± 2266",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2694776,
            "range": "± 15216",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 8753192,
            "range": "± 56390",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12766506732,
            "range": "± 63774759",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38080014,
            "range": "± 112533",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16761815,
            "range": "± 17793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 177278,
            "range": "± 1753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38063958,
            "range": "± 86757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 17095915,
            "range": "± 31367",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 181489,
            "range": "± 1680",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20512796,
            "range": "± 92722",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 11683,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 418,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 499,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1130298,
            "range": "± 4299",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 163302033,
            "range": "± 837332",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 277566,
            "range": "± 13046",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 156499,
            "range": "± 2341",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13228,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 278381,
            "range": "± 5830",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 181756,
            "range": "± 4187",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13286,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 176880,
            "range": "± 5847",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 11669,
            "range": "± 1205",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 407,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 484,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 209143,
            "range": "± 9751",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 1111782,
            "range": "± 25530",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1192673,
            "range": "± 28357",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1268744190,
            "range": "± 9033367",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1231312144,
            "range": "± 2690237",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10615447946,
            "range": "± 36097942",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10176132326,
            "range": "± 39945898",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 332989966004,
            "range": "± 5540971382",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 319474071592,
            "range": "± 5815284819",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792429267269,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15680583,
            "range": "± 913855",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42605197,
            "range": "± 1107788",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 75387232,
            "range": "± 1135353",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 196494371,
            "range": "± 3665877",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 793118584,
            "range": "± 21939433",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 281596012,
            "range": "± 1104617",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1375660,
            "range": "± 38055",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 454131412,
            "range": "± 9475389",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 117613,
            "range": "± 744",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7895,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8582,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 96641,
            "range": "± 2042",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2347574,
            "range": "± 52204",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7317556,
            "range": "± 105843",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12068390716,
            "range": "± 31895371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43874583,
            "range": "± 774941",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16043189,
            "range": "± 97886",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 251509,
            "range": "± 21925",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 41009503,
            "range": "± 1106285",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16330171,
            "range": "± 120328",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 252196,
            "range": "± 22198",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 25965375,
            "range": "± 211633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13216,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 443,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 514,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1061221,
            "range": "± 9208",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 132836755,
            "range": "± 764504",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 312305,
            "range": "± 7234",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 150851,
            "range": "± 2898",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14732,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 317910,
            "range": "± 5330",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 163063,
            "range": "± 5538",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14811,
            "range": "± 388",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 218700,
            "range": "± 6533",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13247,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 447,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 194644,
            "range": "± 7967",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 980476,
            "range": "± 68164",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1041595,
            "range": "± 51355",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1192201689,
            "range": "± 14310219",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1150187256,
            "range": "± 15620881",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9977683535,
            "range": "± 39017816",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9585917839,
            "range": "± 50429823",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 243667867058,
            "range": "± 2545991415",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 236956181847,
            "range": "± 2115018872",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792508028012,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10085439,
            "range": "± 469503",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30211516,
            "range": "± 441601",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48806012,
            "range": "± 732270",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138570310,
            "range": "± 3346235",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616382608,
            "range": "± 227718",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 220882629,
            "range": "± 695932",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1272749,
            "range": "± 37469",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 314322900,
            "range": "± 1848558",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75644,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6119,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6674,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 62352,
            "range": "± 534",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1821430,
            "range": "± 10993",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4969775,
            "range": "± 21143",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8864511145,
            "range": "± 315193596",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29079766,
            "range": "± 139147",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10883458,
            "range": "± 39182",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 145260,
            "range": "± 5902",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29093710,
            "range": "± 207815",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11222956,
            "range": "± 63640",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 150104,
            "range": "± 7876",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16123242,
            "range": "± 444896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10981,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 402,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 799557,
            "range": "± 8081",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101673587,
            "range": "± 1572862",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 223521,
            "range": "± 3567",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106896,
            "range": "± 5254",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11734,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 221492,
            "range": "± 4132",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120161,
            "range": "± 1045",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11715,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 155506,
            "range": "± 4771",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10453,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 143985,
            "range": "± 4888",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 719973,
            "range": "± 38237",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 827440,
            "range": "± 38072",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 867557234,
            "range": "± 8553333",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 856458141,
            "range": "± 7745760",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7905516652,
            "range": "± 31587988",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7893704458,
            "range": "± 34982865",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 224214202706,
            "range": "± 1945636864",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 226603723927,
            "range": "± 3533004510",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792596871344,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13652408,
            "range": "± 297891",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40200341,
            "range": "± 473870",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65050892,
            "range": "± 1413335",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 184692083,
            "range": "± 4980925",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 726681081,
            "range": "± 20586516",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 275530255,
            "range": "± 26370624",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1203388,
            "range": "± 47474",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 433135765,
            "range": "± 16660812",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 106717,
            "range": "± 1432",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7861,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8497,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 90832,
            "range": "± 939",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2322643,
            "range": "± 137756",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7262884,
            "range": "± 42145",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12398531878,
            "range": "± 251686768",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38070792,
            "range": "± 1093033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14750524,
            "range": "± 80311",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 215011,
            "range": "± 37763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39121903,
            "range": "± 1362345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15106274,
            "range": "± 32565",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 189154,
            "range": "± 5999",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24925215,
            "range": "± 877282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12596,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1050424,
            "range": "± 4946",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 132774820,
            "range": "± 15587543",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 287880,
            "range": "± 8608",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136076,
            "range": "± 961",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14439,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 288264,
            "range": "± 6962",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 151527,
            "range": "± 8161",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14451,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202888,
            "range": "± 6773",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12868,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 442,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181765,
            "range": "± 6344",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 961556,
            "range": "± 52695",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1022790,
            "range": "± 52033",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1187179812,
            "range": "± 38784500",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1138401396,
            "range": "± 39075681",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10081024329,
            "range": "± 168773263",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9761381172,
            "range": "± 175564393",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 270405963998,
            "range": "± 2751587080",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 265812402399,
            "range": "± 1921054456",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792679164747,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8013782,
            "range": "± 358328",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25191802,
            "range": "± 655028",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39688834,
            "range": "± 894683",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 115260042,
            "range": "± 6121948",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 423654347,
            "range": "± 12509574",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 144685040,
            "range": "± 1368979",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1007825,
            "range": "± 53226",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 206700950,
            "range": "± 940068",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 62229,
            "range": "± 1106",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3444,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3699,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 47020,
            "range": "± 1063",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1714622,
            "range": "± 229373",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 3903355,
            "range": "± 48694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7034224932,
            "range": "± 595565262",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22426550,
            "range": "± 668729",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8346922,
            "range": "± 177728",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 97515,
            "range": "± 3496",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21493095,
            "range": "± 489403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8506560,
            "range": "± 726430",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 101043,
            "range": "± 5531",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13278441,
            "range": "± 506873",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8853,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 210,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 216,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 625145,
            "range": "± 34207",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 76227381,
            "range": "± 716221",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 161845,
            "range": "± 5022",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 78706,
            "range": "± 749",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9726,
            "range": "± 483",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 164751,
            "range": "± 8125",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 89759,
            "range": "± 1986",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9561,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 120846,
            "range": "± 10951",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8530,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 211,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 212,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 107983,
            "range": "± 9786",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 527918,
            "range": "± 33164",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 643573,
            "range": "± 49210",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 695296029,
            "range": "± 7406620",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 642351150,
            "range": "± 16119294",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5773829410,
            "range": "± 74748849",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5189247660,
            "range": "± 97454054",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 151580755004,
            "range": "± 2331207360",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 142705975729,
            "range": "± 3776289564",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792763835917,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8219133,
            "range": "± 388311",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25128593,
            "range": "± 803347",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39139245,
            "range": "± 1349863",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 115753697,
            "range": "± 5957575",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 412978328,
            "range": "± 8199198",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 151556914,
            "range": "± 1698806",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 710188,
            "range": "± 23753",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 219355459,
            "range": "± 4622164",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 58800,
            "range": "± 3488",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3244,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3651,
            "range": "± 584",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 44376,
            "range": "± 1289",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1551068,
            "range": "± 44581",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 3761644,
            "range": "± 69967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6906179596,
            "range": "± 651075070",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20784845,
            "range": "± 893255",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8400192,
            "range": "± 900901",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 92680,
            "range": "± 2622",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20183283,
            "range": "± 763156",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9744035,
            "range": "± 148296",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 92744,
            "range": "± 1890",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13236800,
            "range": "± 434972",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8225,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 209,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 211,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 618082,
            "range": "± 10503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 76257687,
            "range": "± 839532",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 164785,
            "range": "± 6874",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 78432,
            "range": "± 1371",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9527,
            "range": "± 404",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 158567,
            "range": "± 4952",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 90829,
            "range": "± 1556",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9513,
            "range": "± 180",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 120597,
            "range": "± 4836",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8567,
            "range": "± 348",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 204,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 211,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 105701,
            "range": "± 7881",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 520536,
            "range": "± 25763",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 588339,
            "range": "± 33898",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 605879634,
            "range": "± 12716399",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 572309995,
            "range": "± 10982434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5222429122,
            "range": "± 84427933",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5170869950,
            "range": "± 100278405",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 134631119011,
            "range": "± 3271941949",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 130604557126,
            "range": "± 5089866774",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792847994891,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8394808,
            "range": "± 450256",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26041277,
            "range": "± 896134",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 41234196,
            "range": "± 972770",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118990932,
            "range": "± 4655560",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 411182309,
            "range": "± 14620814",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 155967929,
            "range": "± 3095182",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1137398,
            "range": "± 47672",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 237436699,
            "range": "± 8283898",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 62784,
            "range": "± 2829",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3312,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3641,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 47536,
            "range": "± 1026",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1654505,
            "range": "± 58340",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4012447,
            "range": "± 34263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7145039927,
            "range": "± 647180162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22486332,
            "range": "± 179249",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8892668,
            "range": "± 234565",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 166258,
            "range": "± 23673",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22379235,
            "range": "± 538153",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9108494,
            "range": "± 117395",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 168459,
            "range": "± 26663",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14295804,
            "range": "± 261123",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 9024,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 219,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 225,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 612076,
            "range": "± 3091",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 79655747,
            "range": "± 997112",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 164022,
            "range": "± 4625",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 87001,
            "range": "± 1866",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10080,
            "range": "± 317",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 165267,
            "range": "± 7099",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 93055,
            "range": "± 1410",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9970,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 122274,
            "range": "± 6401",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 9062,
            "range": "± 316",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 222,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 225,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 115095,
            "range": "± 7060",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 561635,
            "range": "± 28797",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 660333,
            "range": "± 81075",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 640774621,
            "range": "± 14100937",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 615345442,
            "range": "± 12356480",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5353731271,
            "range": "± 85431159",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5389965646,
            "range": "± 69043167",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 126259171934,
            "range": "± 1951329234",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 125628680239,
            "range": "± 1100759963",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1792936219875,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8153595,
            "range": "± 125848",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25400360,
            "range": "± 756805",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40727803,
            "range": "± 1090176",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 116063289,
            "range": "± 5568091",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 386508835,
            "range": "± 2847037",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 146512109,
            "range": "± 2627158",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 865058,
            "range": "± 16144",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 217920837,
            "range": "± 5179321",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 59446,
            "range": "± 1005",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3109,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3387,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 43629,
            "range": "± 1665",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1550808,
            "range": "± 31239",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 3848777,
            "range": "± 82598",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6710211078,
            "range": "± 752522754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20109148,
            "range": "± 668942",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8416771,
            "range": "± 134045",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 89003,
            "range": "± 1647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20657981,
            "range": "± 689599",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8415581,
            "range": "± 156600",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 88543,
            "range": "± 1697",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15737265,
            "range": "± 1200530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8536,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 206,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 213,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 562413,
            "range": "± 9555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 75379801,
            "range": "± 2263803",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 156357,
            "range": "± 6051",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 78104,
            "range": "± 1728",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9408,
            "range": "± 379",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 154040,
            "range": "± 3240",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 85553,
            "range": "± 2104",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9115,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 110838,
            "range": "± 3539",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8322,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 202,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 205,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 104179,
            "range": "± 3971",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 513233,
            "range": "± 31602",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 595331,
            "range": "± 45555",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 589531551,
            "range": "± 13507008",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 559357715,
            "range": "± 11947859",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5152499859,
            "range": "± 74422216",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5174243045,
            "range": "± 48330241",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 127817730704,
            "range": "± 1880275909",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 129698818617,
            "range": "± 1882129567",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793033362349,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14011904,
            "range": "± 821383",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41240223,
            "range": "± 3617356",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66854287,
            "range": "± 1537886",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189813114,
            "range": "± 4072653",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 860407935,
            "range": "± 46655891",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 294106495,
            "range": "± 3271610",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1171135,
            "range": "± 98955",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 415401887,
            "range": "± 51045194",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 110210,
            "range": "± 704",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6915,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7588,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 90108,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2317472,
            "range": "± 18763",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7268637,
            "range": "± 767228",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12050254662,
            "range": "± 1017908104",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43646438,
            "range": "± 1746936",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15491638,
            "range": "± 202180",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 210296,
            "range": "± 15469",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 43686506,
            "range": "± 1439571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15780837,
            "range": "± 111385",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 215270,
            "range": "± 10252",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 29236781,
            "range": "± 51535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12788,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 435,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 493,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1047748,
            "range": "± 15256",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 134907506,
            "range": "± 1444327",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 288343,
            "range": "± 4894",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136943,
            "range": "± 1713",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14418,
            "range": "± 959",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 287494,
            "range": "± 5420",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 152558,
            "range": "± 3447",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14413,
            "range": "± 453",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 205363,
            "range": "± 4318",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12907,
            "range": "± 799",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 376,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181269,
            "range": "± 6266",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 945474,
            "range": "± 111606",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1020479,
            "range": "± 48768",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1150787421,
            "range": "± 42199173",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1050669627,
            "range": "± 38155784",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10034421965,
            "range": "± 165695468",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9420208749,
            "range": "± 183789725",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 272444517573,
            "range": "± 2556655878",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 280655102812,
            "range": "± 1898196707",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793116053016,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13910773,
            "range": "± 881203",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40744509,
            "range": "± 570648",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66360625,
            "range": "± 1387779",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 188759317,
            "range": "± 3595450",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 777437987,
            "range": "± 23886684",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 291202393,
            "range": "± 4834960",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1181607,
            "range": "± 46974",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 429354062,
            "range": "± 20330698",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 110686,
            "range": "± 854",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6897,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7583,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 88569,
            "range": "± 4641",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2313668,
            "range": "± 18755",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7257809,
            "range": "± 34920",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12138975621,
            "range": "± 2017650786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39802033,
            "range": "± 580622",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15269867,
            "range": "± 85641",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 188107,
            "range": "± 6628",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40124666,
            "range": "± 1148333",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15707265,
            "range": "± 127811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 186375,
            "range": "± 2822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24350999,
            "range": "± 372359",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12846,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 437,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 493,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1059415,
            "range": "± 6155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135043323,
            "range": "± 914773",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 289712,
            "range": "± 9010",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 137760,
            "range": "± 16628",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14486,
            "range": "± 1471",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 288585,
            "range": "± 7401",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 153122,
            "range": "± 1676",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14462,
            "range": "± 470",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 205570,
            "range": "± 4956",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12926,
            "range": "± 276",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 375,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 435,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181204,
            "range": "± 5759",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 941183,
            "range": "± 90181",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1011192,
            "range": "± 45161",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1145701957,
            "range": "± 38740690",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1035468754,
            "range": "± 38676248",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9948109740,
            "range": "± 140344439",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9306480271,
            "range": "± 164488057",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 267928440700,
            "range": "± 2140528267",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 266498695104,
            "range": "± 2051644229",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793213228750,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10742698,
            "range": "± 283787",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31466884,
            "range": "± 838924",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49957013,
            "range": "± 1604320",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142782711,
            "range": "± 6071084",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 630448450,
            "range": "± 9533933",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 211924672,
            "range": "± 5532356",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 539450,
            "range": "± 25361",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 361938573,
            "range": "± 2666032",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 91143,
            "range": "± 1283",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6192,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6682,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 71740,
            "range": "± 2129",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2644949,
            "range": "± 101070",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7214838,
            "range": "± 161863",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10249278311,
            "range": "± 212913468",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30506330,
            "range": "± 473806",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11332132,
            "range": "± 77852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 161150,
            "range": "± 2398",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30652046,
            "range": "± 260357",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11829708,
            "range": "± 52826",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 161370,
            "range": "± 1379",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19562216,
            "range": "± 345675",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 11359,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 345,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 368,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 912681,
            "range": "± 12894",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 126545322,
            "range": "± 2864533",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 230854,
            "range": "± 7625",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 123427,
            "range": "± 3676",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13694,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 235321,
            "range": "± 4635",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 147534,
            "range": "± 2615",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13928,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 166854,
            "range": "± 4374",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 11891,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 291,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 297,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 174420,
            "range": "± 7858",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 873085,
            "range": "± 49365",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 916373,
            "range": "± 89643",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 982418487,
            "range": "± 26346792",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 914134372,
            "range": "± 27916787",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 13471872612,
            "range": "± 254309188",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 13087983410,
            "range": "± 243146562",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 570379663233,
            "range": "± 6181797318",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 569293022367,
            "range": "± 6077088910",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793295879685,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15042951,
            "range": "± 894154",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43995971,
            "range": "± 789563",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73124789,
            "range": "± 2708128",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201360119,
            "range": "± 4225743",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 798025871,
            "range": "± 2551069",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 317275808,
            "range": "± 1634300",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1466985,
            "range": "± 87382",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 376659866,
            "range": "± 6662543",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 116551,
            "range": "± 2295",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7714,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8500,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 95317,
            "range": "± 2777",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2837710,
            "range": "± 77995",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 9624241,
            "range": "± 76912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12897163073,
            "range": "± 89352446",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38111116,
            "range": "± 76814",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15777955,
            "range": "± 24989",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 408757,
            "range": "± 9218",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38258195,
            "range": "± 598443",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16155159,
            "range": "± 37154",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 414832,
            "range": "± 5779",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21005974,
            "range": "± 307264",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13140,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 476,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 554,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1182301,
            "range": "± 3006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 171737437,
            "range": "± 1495514",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 276518,
            "range": "± 7837",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 155876,
            "range": "± 1500",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14964,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 276778,
            "range": "± 14547",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 178593,
            "range": "± 2017",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 15089,
            "range": "± 716",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 172274,
            "range": "± 7979",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13258,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 407,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 486,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 223911,
            "range": "± 13419",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 1163072,
            "range": "± 39624",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1247334,
            "range": "± 38506",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1574169712,
            "range": "± 19547087",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1548516408,
            "range": "± 19681094",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 13013794392,
            "range": "± 134503268",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12846461957,
            "range": "± 129021366",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 390351674704,
            "range": "± 5996904074",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 380560104901,
            "range": "± 4371705135",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793380924239,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 29945500,
            "range": "± 7618393",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 85740931,
            "range": "± 24364743",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 125038710,
            "range": "± 34484193",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 329636620,
            "range": "± 106791814",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 834915169,
            "range": "± 47990599",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 305374544,
            "range": "± 3291381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1480455,
            "range": "± 34875",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 522879994,
            "range": "± 44192669",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 113029,
            "range": "± 557",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6994,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7693,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93536,
            "range": "± 1859",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2466800,
            "range": "± 166457",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7518368,
            "range": "± 103172",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13453340962,
            "range": "± 777023422",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43905689,
            "range": "± 1450368",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15783081,
            "range": "± 192966",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195861,
            "range": "± 8027",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 42583035,
            "range": "± 568842",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16168264,
            "range": "± 142321",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 197159,
            "range": "± 11865",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 28490912,
            "range": "± 1399638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13222,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 440,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 502,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1105910,
            "range": "± 13058",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 138844372,
            "range": "± 2244733",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 300393,
            "range": "± 10121",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 141661,
            "range": "± 2505",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14964,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 299817,
            "range": "± 12237",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 158051,
            "range": "± 5254",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 15011,
            "range": "± 528",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 216022,
            "range": "± 8819",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13235,
            "range": "± 2012",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 460,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 915,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 206987,
            "range": "± 35130",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 1257789,
            "range": "± 342337",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1596964,
            "range": "± 662778",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1769069020,
            "range": "± 474438496",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1365189935,
            "range": "± 267702686",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12994934973,
            "range": "± 2998389522",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10944394205,
            "range": "± 2067295369",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 339653333841,
            "range": "± 21443358566",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 324785619599,
            "range": "± 23030590713",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793463072646,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13662169,
            "range": "± 815348",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40082429,
            "range": "± 479816",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65234087,
            "range": "± 1890975",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 185254485,
            "range": "± 4666398",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 760467594,
            "range": "± 29833339",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 273314996,
            "range": "± 20446030",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1206658,
            "range": "± 41370",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 425793226,
            "range": "± 26552583",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 105848,
            "range": "± 1219",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7832,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8540,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 92521,
            "range": "± 1432",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2326307,
            "range": "± 131106",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7741567,
            "range": "± 74151",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12117040247,
            "range": "± 224373137",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37215639,
            "range": "± 263449",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15099484,
            "range": "± 111972",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 176457,
            "range": "± 7155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37412381,
            "range": "± 448447",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15222696,
            "range": "± 109333",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 176233,
            "range": "± 4259",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22152393,
            "range": "± 188011",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12694,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 434,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1035705,
            "range": "± 8389",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 136137343,
            "range": "± 10403134",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 288002,
            "range": "± 5252",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 149396,
            "range": "± 1274",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14418,
            "range": "± 193",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 287880,
            "range": "± 5914",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 160866,
            "range": "± 1345",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14416,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 201832,
            "range": "± 4719",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12937,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 375,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 434,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181201,
            "range": "± 7447",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 941648,
            "range": "± 163424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1016316,
            "range": "± 43664",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1157671511,
            "range": "± 38403715",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1131035137,
            "range": "± 38203706",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10040569384,
            "range": "± 153189807",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9734887072,
            "range": "± 148017317",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 262956102432,
            "range": "± 2735502702",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 260110018916,
            "range": "± 1842249096",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793552064064,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13781397,
            "range": "± 817659",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40665441,
            "range": "± 525372",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65644101,
            "range": "± 1445545",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 187347540,
            "range": "± 10657461",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 732523415,
            "range": "± 13972672",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272495191,
            "range": "± 1374108",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1319604,
            "range": "± 12611",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 437734490,
            "range": "± 13223652",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 105650,
            "range": "± 781",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7880,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8526,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 92759,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2323066,
            "range": "± 19825",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7768918,
            "range": "± 53766",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12621167809,
            "range": "± 838278052",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37287228,
            "range": "± 2487804",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15200686,
            "range": "± 98008",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 197023,
            "range": "± 4574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37282560,
            "range": "± 376332",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15342852,
            "range": "± 81694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 194132,
            "range": "± 4269",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24574809,
            "range": "± 1795907",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12777,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 435,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 496,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1044648,
            "range": "± 12006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135731138,
            "range": "± 1025770",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 290984,
            "range": "± 13964",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136640,
            "range": "± 1667",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14443,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 288110,
            "range": "± 9557",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 152065,
            "range": "± 2113",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14449,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 203775,
            "range": "± 12178",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12948,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 435,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 180781,
            "range": "± 27404",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 936643,
            "range": "± 31186",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1021842,
            "range": "± 55428",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1175033109,
            "range": "± 36295728",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1168922940,
            "range": "± 37580326",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10106510607,
            "range": "± 168595510",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9877660451,
            "range": "± 158457438",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 264487068825,
            "range": "± 3626962084",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 268087884690,
            "range": "± 2018441382",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793648670632,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13327707,
            "range": "± 169067",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38713357,
            "range": "± 441602",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64441873,
            "range": "± 4036944",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 180558877,
            "range": "± 3867870",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 800046797,
            "range": "± 23545278",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 273491449,
            "range": "± 1553682",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1421630,
            "range": "± 24421",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 447622109,
            "range": "± 2065994",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 104063,
            "range": "± 1347",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7890,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8574,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 90739,
            "range": "± 1471",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2308559,
            "range": "± 17237",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7280104,
            "range": "± 112741",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12171590692,
            "range": "± 194459101",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 40689221,
            "range": "± 1214469",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15359445,
            "range": "± 104539",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 209787,
            "range": "± 18789",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40447694,
            "range": "± 1044430",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15583110,
            "range": "± 98693",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 185813,
            "range": "± 6230",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26360964,
            "range": "± 1417803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12896,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 434,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 496,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1049490,
            "range": "± 8938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135196969,
            "range": "± 807695",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 298161,
            "range": "± 15337",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136506,
            "range": "± 1296",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14263,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 311565,
            "range": "± 25119",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 151704,
            "range": "± 2897",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14238,
            "range": "± 195",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 215301,
            "range": "± 15028",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12507,
            "range": "± 577",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 487,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181723,
            "range": "± 8742",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 948490,
            "range": "± 27058",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1090920,
            "range": "± 41947",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1187567939,
            "range": "± 35995589",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1039819624,
            "range": "± 26535477",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10178957118,
            "range": "± 157976700",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9461029708,
            "range": "± 170728381",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 276240774662,
            "range": "± 4932073692",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 281782374538,
            "range": "± 2982137329",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793727695268,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12890276,
            "range": "± 150880",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38590223,
            "range": "± 481516",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 62032625,
            "range": "± 1101809",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 177914022,
            "range": "± 4079159",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 803248491,
            "range": "± 2865163",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 284547492,
            "range": "± 649087",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1054035,
            "range": "± 45964",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 420703037,
            "range": "± 277732",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 99752,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7874,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8575,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 81002,
            "range": "± 991",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2350292,
            "range": "± 22125",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6296491,
            "range": "± 87542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11999906185,
            "range": "± 673941655",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38109976,
            "range": "± 548404",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15527537,
            "range": "± 349914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 323407,
            "range": "± 28437",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38129608,
            "range": "± 454282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15878827,
            "range": "± 182105",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 340164,
            "range": "± 32210",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22565565,
            "range": "± 799879",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 13763,
            "range": "± 253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 461,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 514,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1062633,
            "range": "± 42367",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 129638870,
            "range": "± 493513",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 299848,
            "range": "± 19053",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 138296,
            "range": "± 3516",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14909,
            "range": "± 383",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 310429,
            "range": "± 15382",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 155434,
            "range": "± 1476",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 15362,
            "range": "± 1327",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202430,
            "range": "± 13535",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 13448,
            "range": "± 403",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 392,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 448,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181330,
            "range": "± 6717",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 921121,
            "range": "± 32395",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1057011,
            "range": "± 61465",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1123515541,
            "range": "± 9193514",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1111404009,
            "range": "± 8616536",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10037462193,
            "range": "± 39217867",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9891998912,
            "range": "± 42331541",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271374937720,
            "range": "± 1519389199",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271296015436,
            "range": "± 1151477432",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793813634896,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10066354,
            "range": "± 119983",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29952110,
            "range": "± 328123",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48497722,
            "range": "± 689229",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 137760448,
            "range": "± 2441751",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 627038490,
            "range": "± 272841",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224484614,
            "range": "± 533463",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 906738,
            "range": "± 26121",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328300523,
            "range": "± 288482",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 78339,
            "range": "± 485",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6117,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6673,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65898,
            "range": "± 1605",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817972,
            "range": "± 11131",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4884284,
            "range": "± 18385",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9209691201,
            "range": "± 421362469",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29759346,
            "range": "± 67883",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11199379,
            "range": "± 64221",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 161640,
            "range": "± 3895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29774932,
            "range": "± 27539",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11704742,
            "range": "± 74350",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 163407,
            "range": "± 3890",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17059421,
            "range": "± 231959",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10875,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 402,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795713,
            "range": "± 5202",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101394639,
            "range": "± 4107178",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 225146,
            "range": "± 7723",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106580,
            "range": "± 1517",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11784,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 224181,
            "range": "± 4377",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120261,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11849,
            "range": "± 290",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 155625,
            "range": "± 5701",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10645,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140979,
            "range": "± 7684",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 718307,
            "range": "± 30156",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 821693,
            "range": "± 26882",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 865096704,
            "range": "± 11021278",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 853109027,
            "range": "± 8596580",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8042457685,
            "range": "± 68610380",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7901157971,
            "range": "± 28420943",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 229143056275,
            "range": "± 2017857390",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 228037215049,
            "range": "± 1931144539",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793900136585,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10036972,
            "range": "± 128823",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29982816,
            "range": "± 460292",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48566432,
            "range": "± 622243",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138953068,
            "range": "± 3718373",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 627005491,
            "range": "± 1543544",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 221838539,
            "range": "± 730510",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1338949,
            "range": "± 51446",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 326507881,
            "range": "± 303420",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 78102,
            "range": "± 597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6119,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6676,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 64924,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1816958,
            "range": "± 20173",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4874081,
            "range": "± 31121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9140604086,
            "range": "± 363538841",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29622763,
            "range": "± 196027",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11457061,
            "range": "± 109441",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 138947,
            "range": "± 1753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29608672,
            "range": "± 188016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11797876,
            "range": "± 144861",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 139190,
            "range": "± 1590",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17081155,
            "range": "± 34132",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10631,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 792283,
            "range": "± 3783",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100860868,
            "range": "± 1398185",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 221141,
            "range": "± 4645",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 107589,
            "range": "± 699",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11725,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222015,
            "range": "± 2900",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 121123,
            "range": "± 2274",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11706,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 149379,
            "range": "± 4559",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10592,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 351,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 142053,
            "range": "± 4487",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 720585,
            "range": "± 55335",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 820945,
            "range": "± 37557",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 871900429,
            "range": "± 5673289",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 860546116,
            "range": "± 4661799",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8017577342,
            "range": "± 34297477",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7891901648,
            "range": "± 25878466",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 232709469800,
            "range": "± 2159665138",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 232594066779,
            "range": "± 3225652140",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1793985294024,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9946512,
            "range": "± 589539",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29696768,
            "range": "± 492914",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48561809,
            "range": "± 718180",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138174336,
            "range": "± 2556407",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 619312655,
            "range": "± 9813802",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 220886302,
            "range": "± 764660",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1188609,
            "range": "± 81831",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 312948799,
            "range": "± 651072",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 77634,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6129,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6689,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 61929,
            "range": "± 1640",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1820537,
            "range": "± 15313",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4883786,
            "range": "± 20503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8827596030,
            "range": "± 279091265",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30950181,
            "range": "± 568735",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11515837,
            "range": "± 40766",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 171920,
            "range": "± 3503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30945010,
            "range": "± 481655",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11780128,
            "range": "± 127100",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 162364,
            "range": "± 10204",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18493563,
            "range": "± 149814",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10370,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795933,
            "range": "± 5162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100338993,
            "range": "± 267975",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 221225,
            "range": "± 3904",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 107032,
            "range": "± 1297",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11725,
            "range": "± 363",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 221656,
            "range": "± 3457",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120444,
            "range": "± 1407",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11723,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154113,
            "range": "± 3794",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10526,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141608,
            "range": "± 10545",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 720446,
            "range": "± 29023",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 832462,
            "range": "± 57545",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 913948961,
            "range": "± 19609711",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 910275651,
            "range": "± 22716389",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8144739210,
            "range": "± 48760737",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7998897336,
            "range": "± 39369673",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 239471740811,
            "range": "± 1950815225",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 236221810650,
            "range": "± 1822264640",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794069152343,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13250842,
            "range": "± 192487",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38398217,
            "range": "± 502105",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63992013,
            "range": "± 5997658",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 178671337,
            "range": "± 3843554",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 798347087,
            "range": "± 34168330",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 270017152,
            "range": "± 2478359",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1228690,
            "range": "± 10386",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 451542033,
            "range": "± 4434447",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 107013,
            "range": "± 1122",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7855,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8531,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 89317,
            "range": "± 1276",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2328995,
            "range": "± 19925",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7247651,
            "range": "± 95895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12426547064,
            "range": "± 918093075",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37123928,
            "range": "± 116318",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13642881,
            "range": "± 126801",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 196907,
            "range": "± 2765",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37299584,
            "range": "± 204621",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13894136,
            "range": "± 20045",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 196062,
            "range": "± 4034",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21927138,
            "range": "± 183318",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12682,
            "range": "± 1085",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 434,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1035665,
            "range": "± 7045",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 130643311,
            "range": "± 537790",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 297963,
            "range": "± 15177",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136708,
            "range": "± 2330",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14244,
            "range": "± 1453",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 300618,
            "range": "± 17042",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 151417,
            "range": "± 3901",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14195,
            "range": "± 347",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 209085,
            "range": "± 14802",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12729,
            "range": "± 427",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 182034,
            "range": "± 9223",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 954275,
            "range": "± 31499",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1010936,
            "range": "± 149555",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1173715822,
            "range": "± 44961751",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1149340733,
            "range": "± 37703929",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10027973409,
            "range": "± 169413488",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9720263896,
            "range": "± 171132656",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 266187470998,
            "range": "± 1915956930",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 260997356324,
            "range": "± 3029792070",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794157132483,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13676133,
            "range": "± 716075",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40291435,
            "range": "± 508168",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65064706,
            "range": "± 1230616",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 185348648,
            "range": "± 4142981",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 761447234,
            "range": "± 26814740",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 294061707,
            "range": "± 1741214",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1366931,
            "range": "± 92887",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 447184317,
            "range": "± 27602260",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 105687,
            "range": "± 1034",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7846,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8525,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 88467,
            "range": "± 852",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2309797,
            "range": "± 15281",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7278088,
            "range": "± 890351",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12013506101,
            "range": "± 193508134",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38309865,
            "range": "± 540184",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14902463,
            "range": "± 122354",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211012,
            "range": "± 10228",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38821497,
            "range": "± 707162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15161889,
            "range": "± 81537",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 206005,
            "range": "± 24979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23212642,
            "range": "± 1375863",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12771,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 497,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1035410,
            "range": "± 7009",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135007870,
            "range": "± 817396",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 293315,
            "range": "± 12922",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 137064,
            "range": "± 2083",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14374,
            "range": "± 585",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 292537,
            "range": "± 13850",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 151746,
            "range": "± 1579",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14396,
            "range": "± 661",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 203515,
            "range": "± 11685",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12849,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 375,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 180856,
            "range": "± 6548",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 939785,
            "range": "± 97883",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1016664,
            "range": "± 42330",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1195513428,
            "range": "± 37656906",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1167726555,
            "range": "± 40078986",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10191921261,
            "range": "± 166846294",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9886407404,
            "range": "± 176682983",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 278149031493,
            "range": "± 1175464243",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 272743093397,
            "range": "± 1612968845",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794253071202,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10120129,
            "range": "± 559495",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30259845,
            "range": "± 576820",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48670868,
            "range": "± 1350677",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138197850,
            "range": "± 2775591",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 624348240,
            "range": "± 4008275",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222577938,
            "range": "± 783414",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 869808,
            "range": "± 4220",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 313562726,
            "range": "± 393313",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75056,
            "range": "± 440",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4965,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5522,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65657,
            "range": "± 633",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1814255,
            "range": "± 5894",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5027813,
            "range": "± 28104",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8697233001,
            "range": "± 338395699",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29139702,
            "range": "± 60660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10929638,
            "range": "± 59769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 140235,
            "range": "± 11615",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29214664,
            "range": "± 16261",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11214227,
            "range": "± 26176",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 138991,
            "range": "± 1578",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16142905,
            "range": "± 25648",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10456,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 297,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 345,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 794223,
            "range": "± 2465",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 102147420,
            "range": "± 958649",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 220634,
            "range": "± 8121",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106588,
            "range": "± 657",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11797,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 220176,
            "range": "± 3810",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 121198,
            "range": "± 1321",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11811,
            "range": "± 810",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 147692,
            "range": "± 3814",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10670,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141194,
            "range": "± 7432",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 722421,
            "range": "± 42680",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 819545,
            "range": "± 33215",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 880434815,
            "range": "± 6195822",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 866584178,
            "range": "± 4434012",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7933160108,
            "range": "± 22837869",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7967845655,
            "range": "± 18793111",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 235941748876,
            "range": "± 3407868170",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 238231359003,
            "range": "± 1220357626",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794332783338,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10181273,
            "range": "± 111362",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30387675,
            "range": "± 568020",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48847242,
            "range": "± 693084",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 139132340,
            "range": "± 4363880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 628093931,
            "range": "± 414845",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225814509,
            "range": "± 2624568",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1336223,
            "range": "± 29184",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 327308724,
            "range": "± 69316",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75519,
            "range": "± 1095",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6117,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6667,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 60969,
            "range": "± 631",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1821200,
            "range": "± 15741",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4876529,
            "range": "± 46371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8851083936,
            "range": "± 368992959",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29323885,
            "range": "± 87855",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10973178,
            "range": "± 105645",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 165532,
            "range": "± 9467",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29281049,
            "range": "± 35263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11237832,
            "range": "± 51196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 157296,
            "range": "± 12107",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15994019,
            "range": "± 346098",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10513,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 812579,
            "range": "± 6730",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100705023,
            "range": "± 1035467",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 247967,
            "range": "± 6876",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106633,
            "range": "± 10711",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11705,
            "range": "± 479",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222246,
            "range": "± 7754",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120340,
            "range": "± 1108",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11807,
            "range": "± 259",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 155023,
            "range": "± 5413",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10469,
            "range": "± 479",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 348,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141801,
            "range": "± 5586",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 706723,
            "range": "± 29141",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826067,
            "range": "± 33249",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 947460555,
            "range": "± 30726020",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 874183422,
            "range": "± 15800480",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8069588353,
            "range": "± 42372028",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7904355351,
            "range": "± 53217875",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 229278988394,
            "range": "± 1497700559",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 225274267005,
            "range": "± 2761467863",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794422273987,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14870622,
            "range": "± 249389",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43939771,
            "range": "± 922060",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73079054,
            "range": "± 1765319",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199858349,
            "range": "± 4023254",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 791364340,
            "range": "± 1374362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 318753077,
            "range": "± 3709704",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1170666,
            "range": "± 38711",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 369966922,
            "range": "± 1861131",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 99890,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7834,
            "range": "± 360",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8540,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 84743,
            "range": "± 1009",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2767908,
            "range": "± 15528",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 9031335,
            "range": "± 62048",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12782981193,
            "range": "± 471215893",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36566091,
            "range": "± 94713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15682387,
            "range": "± 40550",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 192698,
            "range": "± 6859",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36483184,
            "range": "± 23887",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16028436,
            "range": "± 55703",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 188968,
            "range": "± 6499",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19856758,
            "range": "± 55350",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 11556,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 477,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 555,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1143544,
            "range": "± 8358",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 160809009,
            "range": "± 717161",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 266010,
            "range": "± 5103",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 144522,
            "range": "± 11451",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13247,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 264265,
            "range": "± 4212",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 162001,
            "range": "± 3324",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13243,
            "range": "± 576",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 169580,
            "range": "± 5496",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 11597,
            "range": "± 1937",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 407,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 486,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 211026,
            "range": "± 14872",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 1114628,
            "range": "± 90472",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1189964,
            "range": "± 68110",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1512001408,
            "range": "± 14619511",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1488156587,
            "range": "± 10612471",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12900222271,
            "range": "± 106860577",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12701645388,
            "range": "± 137636694",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 375751110066,
            "range": "± 2066742300",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 369111705437,
            "range": "± 4144672581",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794506922186,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10546080,
            "range": "± 165063",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31613413,
            "range": "± 389169",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50853051,
            "range": "± 1109173",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 146455809,
            "range": "± 3746238",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616243966,
            "range": "± 1536665",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224628902,
            "range": "± 2465705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1242139,
            "range": "± 53233",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 323647583,
            "range": "± 1991871",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 80047,
            "range": "± 1569",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6125,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6672,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65184,
            "range": "± 1268",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817651,
            "range": "± 16081",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5074302,
            "range": "± 45104",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8836387985,
            "range": "± 919516882",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29494896,
            "range": "± 286758",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13035041,
            "range": "± 178897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 178917,
            "range": "± 13875",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29555602,
            "range": "± 156035",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13436339,
            "range": "± 146124",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 164177,
            "range": "± 7181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18430371,
            "range": "± 353130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10415,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 402,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 808838,
            "range": "± 10803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101141137,
            "range": "± 696412",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 226480,
            "range": "± 5568",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 107104,
            "range": "± 2074",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11514,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 223930,
            "range": "± 5099",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120646,
            "range": "± 1980",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11528,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 156510,
            "range": "± 3398",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10219,
            "range": "± 566",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140536,
            "range": "± 5733",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 710670,
            "range": "± 29848",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 827313,
            "range": "± 57544",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 893300267,
            "range": "± 15037827",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 880553670,
            "range": "± 19689526",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8114013565,
            "range": "± 46751604",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8016205828,
            "range": "± 35040890",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 222302770653,
            "range": "± 3579503083",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 223400573648,
            "range": "± 2788216514",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794592542483,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13004435,
            "range": "± 230640",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38034055,
            "range": "± 539148",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 61700632,
            "range": "± 1280222",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 173867080,
            "range": "± 10652141",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 868040955,
            "range": "± 42041528",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 305214674,
            "range": "± 3224349",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1280868,
            "range": "± 51850",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 522675353,
            "range": "± 27478509",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 103830,
            "range": "± 1458",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6924,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7591,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 91024,
            "range": "± 4579",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2332458,
            "range": "± 63061",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7541263,
            "range": "± 73227",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11325925940,
            "range": "± 108804666",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37788284,
            "range": "± 716255",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14831183,
            "range": "± 45578",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 184558,
            "range": "± 19051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38331157,
            "range": "± 1103011",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15132239,
            "range": "± 57008",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 226161,
            "range": "± 10197",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24878424,
            "range": "± 1067270",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12781,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 989029,
            "range": "± 10831",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 133235200,
            "range": "± 17841443",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 302932,
            "range": "± 10398",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 141686,
            "range": "± 1736",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14322,
            "range": "± 748",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 304782,
            "range": "± 10063",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 157289,
            "range": "± 14267",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14304,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 216272,
            "range": "± 9851",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12781,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 376,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 435,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 178122,
            "range": "± 51869",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 930401,
            "range": "± 38789",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1024243,
            "range": "± 59066",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1145800820,
            "range": "± 37118357",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1038224767,
            "range": "± 37726968",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9920671155,
            "range": "± 171261350",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9319704005,
            "range": "± 166989377",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 267305398330,
            "range": "± 1806541311",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 264327822421,
            "range": "± 1592209649",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794673127402,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9970891,
            "range": "± 143082",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29530482,
            "range": "± 425297",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47975732,
            "range": "± 670625",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 135058223,
            "range": "± 2334067",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 659105950,
            "range": "± 15070474",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 235149227,
            "range": "± 2205526",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1147284,
            "range": "± 56293",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359667200,
            "range": "± 7450502",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 76021,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4965,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5535,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 61206,
            "range": "± 816",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1822841,
            "range": "± 47164",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5035226,
            "range": "± 51662",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8771660971,
            "range": "± 56775787",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29089553,
            "range": "± 107253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11045825,
            "range": "± 72634",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 143491,
            "range": "± 2106",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29067014,
            "range": "± 557580",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11292426,
            "range": "± 59365",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 149572,
            "range": "± 6340",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17368029,
            "range": "± 267988",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10563,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 360,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 786542,
            "range": "± 6380",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100610823,
            "range": "± 1167359",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 227409,
            "range": "± 4435",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 109946,
            "range": "± 6351",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11751,
            "range": "± 304",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 227171,
            "range": "± 3030",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 123292,
            "range": "± 2322",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11755,
            "range": "± 368",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 159916,
            "range": "± 11253",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10683,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 348,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140577,
            "range": "± 4955",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 707911,
            "range": "± 36535",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 829174,
            "range": "± 67066",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 902958494,
            "range": "± 11541063",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 884618262,
            "range": "± 19071471",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8107241776,
            "range": "± 43507037",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7965981924,
            "range": "± 42577725",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226193889675,
            "range": "± 2734576845",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 229497266700,
            "range": "± 4302544604",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794765609037,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10196843,
            "range": "± 519189",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28947280,
            "range": "± 631449",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46061146,
            "range": "± 1078613",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 131759247,
            "range": "± 5054120",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 511253586,
            "range": "± 5076292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 186951348,
            "range": "± 725334",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 498385,
            "range": "± 17771",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 281875096,
            "range": "± 8380889",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 85481,
            "range": "± 1219",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6690,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6923,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 70430,
            "range": "± 1286",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2464345,
            "range": "± 95820",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6989945,
            "range": "± 108283",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8016483413,
            "range": "± 390458439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26101565,
            "range": "± 362157",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9546641,
            "range": "± 67699",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 149357,
            "range": "± 1280",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25877882,
            "range": "± 240007",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9947058,
            "range": "± 88647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 150269,
            "range": "± 4255",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15099995,
            "range": "± 199848",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10990,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 330,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 333,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 796830,
            "range": "± 4666",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 114933436,
            "range": "± 1518320",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 220821,
            "range": "± 3816",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 111604,
            "range": "± 6195",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 12078,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 218614,
            "range": "± 3709",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 131396,
            "range": "± 2707",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 12306,
            "range": "± 500",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 159468,
            "range": "± 4561",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10885,
            "range": "± 481",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 338,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 339,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 157583,
            "range": "± 7091",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 788802,
            "range": "± 40308",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 908804,
            "range": "± 51206",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 912997390,
            "range": "± 18136448",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 896809607,
            "range": "± 17486350",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10304853509,
            "range": "± 297299789",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10125534992,
            "range": "± 370085742",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 378268287345,
            "range": "± 4495988784",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 371324558944,
            "range": "± 5025616737",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794858365920,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13122900,
            "range": "± 198327",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38116768,
            "range": "± 591430",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 61937470,
            "range": "± 2088524",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 174935433,
            "range": "± 4722859",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 869451545,
            "range": "± 28143199",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301605096,
            "range": "± 2600000",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1325385,
            "range": "± 44317",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 416452850,
            "range": "± 37078636",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 106196,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7852,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8556,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 91324,
            "range": "± 3267",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2317843,
            "range": "± 18829",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7737111,
            "range": "± 88973",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11211777944,
            "range": "± 150552584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37554588,
            "range": "± 386952",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14768077,
            "range": "± 1817674",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 190646,
            "range": "± 2647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37551111,
            "range": "± 155540",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14978629,
            "range": "± 63485",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 190963,
            "range": "± 3074",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22588055,
            "range": "± 300119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12621,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 497,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1003398,
            "range": "± 9826",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 132663982,
            "range": "± 980031",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 276509,
            "range": "± 6068",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 130427,
            "range": "± 1422",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14204,
            "range": "± 426",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 274065,
            "range": "± 4661",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 145800,
            "range": "± 19815",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14170,
            "range": "± 341",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190666,
            "range": "± 5314",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12625,
            "range": "± 405",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 428,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 486,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 180469,
            "range": "± 44019",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 931063,
            "range": "± 45025",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1099697,
            "range": "± 84538",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1056249705,
            "range": "± 39352430",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1048328170,
            "range": "± 42081295",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9517339139,
            "range": "± 165744776",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9326549392,
            "range": "± 185590002",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 297196898782,
            "range": "± 1868082386",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 299769771734,
            "range": "± 3751632154",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1794943930235,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13345098,
            "range": "± 766564",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38998878,
            "range": "± 492242",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63808285,
            "range": "± 5824698",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 177650781,
            "range": "± 3629374",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 770726938,
            "range": "± 3560724",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 300615019,
            "range": "± 3258787",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1222518,
            "range": "± 113631",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 519725694,
            "range": "± 1798128",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 106220,
            "range": "± 1370",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6902,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7552,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93189,
            "range": "± 1820",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2390710,
            "range": "± 34076",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7694285,
            "range": "± 89699",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12192858640,
            "range": "± 241237964",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36620865,
            "range": "± 586864",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13685941,
            "range": "± 62139",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 200050,
            "range": "± 11364",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37066227,
            "range": "± 576375",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13872162,
            "range": "± 133878",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 220989,
            "range": "± 19211",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23868767,
            "range": "± 553226",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12667,
            "range": "± 330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 377,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 436,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1049108,
            "range": "± 16298",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135349326,
            "range": "± 791041",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 275796,
            "range": "± 7286",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 129798,
            "range": "± 1916",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14217,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 272993,
            "range": "± 5367",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 144777,
            "range": "± 2157",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14206,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189549,
            "range": "± 5611",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12797,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 180984,
            "range": "± 5534",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 956296,
            "range": "± 46732",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1137855,
            "range": "± 123341",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1051219971,
            "range": "± 37983700",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1129740513,
            "range": "± 38674411",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9577968708,
            "range": "± 184754615",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9925870287,
            "range": "± 182619568",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 273332808827,
            "range": "± 2717371975",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 267051191706,
            "range": "± 4748876602",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795026973296,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10060698,
            "range": "± 522250",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30131927,
            "range": "± 406351",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48662047,
            "range": "± 887162",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138579681,
            "range": "± 3285530",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 622656941,
            "range": "± 3480313",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223981228,
            "range": "± 1741577",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1183709,
            "range": "± 56681",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 358003940,
            "range": "± 10579484",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 76346,
            "range": "± 813",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6129,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6688,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65388,
            "range": "± 1768",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812088,
            "range": "± 24219",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5053603,
            "range": "± 54769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8772062975,
            "range": "± 286908117",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29589493,
            "range": "± 54572",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10716644,
            "range": "± 38599",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 149241,
            "range": "± 4345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29697650,
            "range": "± 108247",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11050385,
            "range": "± 41463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 141192,
            "range": "± 3334",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16172275,
            "range": "± 140290",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10421,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 801595,
            "range": "± 7955",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101345488,
            "range": "± 1785921",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 219809,
            "range": "± 3527",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106086,
            "range": "± 3750",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11579,
            "range": "± 1002",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 219645,
            "range": "± 4989",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 119564,
            "range": "± 2409",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11489,
            "range": "± 241",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 147206,
            "range": "± 5325",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10308,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 366,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140981,
            "range": "± 61787",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 707430,
            "range": "± 36182",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 832218,
            "range": "± 53674",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 876425082,
            "range": "± 4646474",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 865982912,
            "range": "± 6351721",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8057162652,
            "range": "± 36752610",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7916685903,
            "range": "± 34545108",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 232481429355,
            "range": "± 3112537914",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 226474994597,
            "range": "± 2916328234",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795111200071,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8438275,
            "range": "± 384968",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26090301,
            "range": "± 859424",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42178360,
            "range": "± 1207248",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118399445,
            "range": "± 4641030",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 411248967,
            "range": "± 23327427",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 161467569,
            "range": "± 5249377",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1084334,
            "range": "± 91525",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 289228663,
            "range": "± 13522880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 63915,
            "range": "± 1075",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3478,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3782,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 52951,
            "range": "± 1835",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1645690,
            "range": "± 57011",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4299682,
            "range": "± 82867",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6778805839,
            "range": "± 557805118",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19899520,
            "range": "± 389639",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7764095,
            "range": "± 82800",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 102964,
            "range": "± 3293",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21041627,
            "range": "± 294676",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7966122,
            "range": "± 148968",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 99084,
            "range": "± 3057",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13850298,
            "range": "± 563639",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8742,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 215,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 224,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 624000,
            "range": "± 8682",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 80395460,
            "range": "± 2186870",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 170580,
            "range": "± 22843",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 82590,
            "range": "± 4252",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9642,
            "range": "± 259",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 166514,
            "range": "± 4559",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 91452,
            "range": "± 1959",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9741,
            "range": "± 310",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 130104,
            "range": "± 8671",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8859,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 220,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 222,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 112118,
            "range": "± 5968",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 559693,
            "range": "± 32648",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 676182,
            "range": "± 46871",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 580068798,
            "range": "± 19614830",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 584293217,
            "range": "± 22382055",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5300317853,
            "range": "± 135326378",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5324326315,
            "range": "± 131594627",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 147799047592,
            "range": "± 2814874362",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 145520016618,
            "range": "± 3610618647",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795201984643,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9423634,
            "range": "± 152768",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25961283,
            "range": "± 578224",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44554105,
            "range": "± 1935179",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 117607793,
            "range": "± 4698552",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 598932510,
            "range": "± 1096808",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 195473509,
            "range": "± 8732182",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 451806,
            "range": "± 3390",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 299255485,
            "range": "± 3087949",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75690,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7026,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7333,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 59850,
            "range": "± 1316",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2144584,
            "range": "± 14810",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6536648,
            "range": "± 93406",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7405061583,
            "range": "± 306339528",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26368267,
            "range": "± 387788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8914058,
            "range": "± 20478",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 140871,
            "range": "± 2977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28986871,
            "range": "± 525148",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9268252,
            "range": "± 65469",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 138335,
            "range": "± 3051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15985784,
            "range": "± 338439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 9780,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 323,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 329,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 691518,
            "range": "± 2179",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 98632409,
            "range": "± 1146014",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 186173,
            "range": "± 5518",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 94973,
            "range": "± 1610",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10699,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 186537,
            "range": "± 6141",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 109426,
            "range": "± 2041",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 10760,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 121769,
            "range": "± 5776",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 9851,
            "range": "± 372",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 319,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 323,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 135266,
            "range": "± 7380",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 679485,
            "range": "± 63958",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 796987,
            "range": "± 44337",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 795638064,
            "range": "± 13056504",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 776656713,
            "range": "± 9656745",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9790589493,
            "range": "± 277773309",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8940104784,
            "range": "± 1048908124",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 357798694196,
            "range": "± 9354060581",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 360263015904,
            "range": "± 14016720309",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795282086883,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9904896,
            "range": "± 508967",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29823569,
            "range": "± 423017",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48085389,
            "range": "± 1262423",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 137641208,
            "range": "± 2851937",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617046558,
            "range": "± 334671",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227479819,
            "range": "± 2324259",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1008621,
            "range": "± 17472",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 313483043,
            "range": "± 1834108",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 77529,
            "range": "± 876",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6136,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6676,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 64741,
            "range": "± 630",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1816580,
            "range": "± 6056",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4887254,
            "range": "± 54247",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8643131376,
            "range": "± 95703463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29193245,
            "range": "± 79774",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11183484,
            "range": "± 82536",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 140450,
            "range": "± 1655",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29238572,
            "range": "± 339162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11436072,
            "range": "± 97795",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 154859,
            "range": "± 5963",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16754203,
            "range": "± 633375",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10549,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 403,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 798115,
            "range": "± 5885",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 102283896,
            "range": "± 1468022",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 222616,
            "range": "± 6509",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 107783,
            "range": "± 7905",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11605,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222524,
            "range": "± 4045",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 122684,
            "range": "± 2589",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11577,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 147477,
            "range": "± 4096",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10599,
            "range": "± 412",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140122,
            "range": "± 4247",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 709207,
            "range": "± 34313",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831142,
            "range": "± 80710",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 877490645,
            "range": "± 5797956",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 865863292,
            "range": "± 10020216",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7968519848,
            "range": "± 39096515",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7883176206,
            "range": "± 28531560",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230631970875,
            "range": "± 2970603735",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 224414975577,
            "range": "± 2194481151",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795371296361,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9478197,
            "range": "± 493898",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26237830,
            "range": "± 622256",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44190587,
            "range": "± 1401379",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118816913,
            "range": "± 4845716",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 602115056,
            "range": "± 1031855",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222093633,
            "range": "± 2488453",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 447798,
            "range": "± 2994",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 363149099,
            "range": "± 7354338",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75729,
            "range": "± 717",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7018,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7307,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 55558,
            "range": "± 1078",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2157055,
            "range": "± 34130",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6298462,
            "range": "± 50605",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7277006524,
            "range": "± 820791415",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26206976,
            "range": "± 784224",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8870533,
            "range": "± 14239",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 139317,
            "range": "± 2851",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25794919,
            "range": "± 116346",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9269363,
            "range": "± 30042",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 140983,
            "range": "± 3102",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14964431,
            "range": "± 334403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 9509,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 320,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 324,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 687093,
            "range": "± 3307",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 96959027,
            "range": "± 739253",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 179758,
            "range": "± 6038",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 93426,
            "range": "± 2604",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10516,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 179821,
            "range": "± 6692",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 107126,
            "range": "± 1941",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 10578,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 110868,
            "range": "± 6973",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 9597,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 268,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 271,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 134411,
            "range": "± 7567",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 679841,
            "range": "± 36535",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 724896,
            "range": "± 62795",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 790359213,
            "range": "± 10709785",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 777006678,
            "range": "± 9718574",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7376211447,
            "range": "± 635417121",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8462981975,
            "range": "± 1067527883",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 354918492810,
            "range": "± 2830389103",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 352090968778,
            "range": "± 6550413255",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795470770517,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12959131,
            "range": "± 804310",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 37854050,
            "range": "± 609663",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 61519436,
            "range": "± 1245315",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 175732816,
            "range": "± 11008248",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 781536676,
            "range": "± 38150582",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 304124859,
            "range": "± 2784903",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1327279,
            "range": "± 174326",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 517866812,
            "range": "± 34209353",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 104930,
            "range": "± 1428",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7879,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8563,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93507,
            "range": "± 1853",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2342814,
            "range": "± 29644",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7737981,
            "range": "± 680722",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11116084285,
            "range": "± 421351128",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 41317607,
            "range": "± 558267",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14753396,
            "range": "± 151012",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 236566,
            "range": "± 45806",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40130336,
            "range": "± 1629801",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15407260,
            "range": "± 174517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 189801,
            "range": "± 8974",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22516946,
            "range": "± 1736059",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12685,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 445,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 506,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 963257,
            "range": "± 20953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 137727072,
            "range": "± 2254451",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 276015,
            "range": "± 3868",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 129350,
            "range": "± 18115",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14152,
            "range": "± 707",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 276458,
            "range": "± 6170",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 144606,
            "range": "± 2186",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14154,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 188990,
            "range": "± 4019",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12641,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 181451,
            "range": "± 7686",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 948819,
            "range": "± 34279",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1040505,
            "range": "± 61292",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1059869159,
            "range": "± 43349866",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1130609380,
            "range": "± 43587306",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9744990910,
            "range": "± 209295766",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10058622376,
            "range": "± 182807453",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280652938847,
            "range": "± 1389409970",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 273270693594,
            "range": "± 1565992585",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795554181477,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9909509,
            "range": "± 150496",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29876109,
            "range": "± 513123",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48567687,
            "range": "± 952092",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138160383,
            "range": "± 3581363",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 659169464,
            "range": "± 1477792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 233759255,
            "range": "± 1445482",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1201989,
            "range": "± 24600",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359643534,
            "range": "± 2794764",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 78473,
            "range": "± 712",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6133,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6698,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65671,
            "range": "± 1388",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1849777,
            "range": "± 39190",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5049158,
            "range": "± 46631",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8630526511,
            "range": "± 341329561",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29242134,
            "range": "± 137531",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10774120,
            "range": "± 71076",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 150834,
            "range": "± 8996",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29163225,
            "range": "± 38163",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11088169,
            "range": "± 58922",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 138936,
            "range": "± 1471",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16324223,
            "range": "± 29473",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10549,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 360,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 402,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 798969,
            "range": "± 10510",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101826268,
            "range": "± 1263388",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 229456,
            "range": "± 8827",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 109586,
            "range": "± 1821",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11561,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 227655,
            "range": "± 4659",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 122984,
            "range": "± 2474",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11743,
            "range": "± 610",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 159196,
            "range": "± 6764",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10623,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 400,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 144452,
            "range": "± 23474",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 705979,
            "range": "± 37643",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 829138,
            "range": "± 44197",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 879085297,
            "range": "± 6755659",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 900411928,
            "range": "± 24641275",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8122987045,
            "range": "± 106611550",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7918482355,
            "range": "± 79372401",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 233479427872,
            "range": "± 2659209376",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 224484641897,
            "range": "± 4229927230",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795641520413,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11164847,
            "range": "± 588853",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32412167,
            "range": "± 1033057",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50565590,
            "range": "± 2113344",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 148443145,
            "range": "± 7502507",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 600398098,
            "range": "± 3875655",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 204664756,
            "range": "± 1716253",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 479346,
            "range": "± 6493",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 357754807,
            "range": "± 3703001",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 84814,
            "range": "± 967",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6204,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6511,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 71189,
            "range": "± 2337",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2525380,
            "range": "± 74002",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6966723,
            "range": "± 224490",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8405942003,
            "range": "± 97686564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31058940,
            "range": "± 359724",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10826474,
            "range": "± 155967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 155864,
            "range": "± 2807",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31806312,
            "range": "± 621644",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11363162,
            "range": "± 121464",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 155099,
            "range": "± 3100",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18013031,
            "range": "± 477976",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10961,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 382,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 343,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 828668,
            "range": "± 10776",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 118869345,
            "range": "± 1883317",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 202677,
            "range": "± 12074",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 116122,
            "range": "± 5013",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 12761,
            "range": "± 692",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 209043,
            "range": "± 7524",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 134830,
            "range": "± 5589",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 12794,
            "range": "± 413",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 142025,
            "range": "± 7504",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 11422,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 350,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 364,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 164677,
            "range": "± 8737",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 876793,
            "range": "± 67218",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 973957,
            "range": "± 97925",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 968994586,
            "range": "± 21704403",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 959443772,
            "range": "± 17689331",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9570098417,
            "range": "± 537652399",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9797528028,
            "range": "± 655699178",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 386344500981,
            "range": "± 7516730436",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 379547122580,
            "range": "± 5986522268",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795722791828,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10067033,
            "range": "± 608918",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30254727,
            "range": "± 408729",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48737602,
            "range": "± 737529",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 139365547,
            "range": "± 2945955",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617095261,
            "range": "± 4176951",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222382054,
            "range": "± 1936930",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1159269,
            "range": "± 36594",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 313347317,
            "range": "± 818708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75882,
            "range": "± 943",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4990,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5543,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65083,
            "range": "± 2097",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1815693,
            "range": "± 29845",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5044481,
            "range": "± 54296",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8846700150,
            "range": "± 457932464",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30207381,
            "range": "± 34856",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10795050,
            "range": "± 73331",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 176252,
            "range": "± 18810",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30147762,
            "range": "± 32909",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11081617,
            "range": "± 31542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 172042,
            "range": "± 7351",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16419525,
            "range": "± 51862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10666,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 299,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 344,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 802259,
            "range": "± 6645",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101599323,
            "range": "± 747108",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218710,
            "range": "± 4672",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 107316,
            "range": "± 2406",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11685,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 220300,
            "range": "± 12335",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120653,
            "range": "± 1848",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11677,
            "range": "± 315",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 148592,
            "range": "± 5821",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10667,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 352,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140449,
            "range": "± 5132",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 708967,
            "range": "± 31054",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831222,
            "range": "± 35347",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 862670242,
            "range": "± 11831001",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 856539789,
            "range": "± 6939678",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7868789774,
            "range": "± 39385914",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7897693772,
            "range": "± 31679524",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 221981864106,
            "range": "± 5073029986",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 223584068610,
            "range": "± 3136123415",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795813847002,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11860051,
            "range": "± 726795",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 34277211,
            "range": "± 1653174",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 53674220,
            "range": "± 985333",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 151699683,
            "range": "± 6093674",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 600480199,
            "range": "± 5736185",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 221313215,
            "range": "± 1781920",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 970208,
            "range": "± 53184",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 330416372,
            "range": "± 5112973",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 98840,
            "range": "± 584",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7638,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7986,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 81493,
            "range": "± 2186",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2888112,
            "range": "± 25428",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7890769,
            "range": "± 102128",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9539873212,
            "range": "± 1614519700",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28201023,
            "range": "± 210400",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11999588,
            "range": "± 548304",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 176075,
            "range": "± 4634",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28153268,
            "range": "± 94754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11991241,
            "range": "± 615348",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 174780,
            "range": "± 2966",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17733759,
            "range": "± 86542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12196,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 437,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 381,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 943010,
            "range": "± 7072",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135976465,
            "range": "± 1109808",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 216919,
            "range": "± 9061",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 118686,
            "range": "± 2921",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13671,
            "range": "± 453",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 215002,
            "range": "± 6730",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 142966,
            "range": "± 3909",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13724,
            "range": "± 1073",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 156699,
            "range": "± 5239",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12312,
            "range": "± 313",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 437,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 445,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 187982,
            "range": "± 7127",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 949173,
            "range": "± 41194",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 994165,
            "range": "± 60938",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1030263301,
            "range": "± 20313492",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1022350977,
            "range": "± 16299240",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11903309918,
            "range": "± 187445964",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11721330983,
            "range": "± 102565740",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 426102597709,
            "range": "± 3355088687",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 421734708576,
            "range": "± 3917766738",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795894810203,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10731770,
            "range": "± 645269",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30442183,
            "range": "± 1223415",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48186709,
            "range": "± 1601222",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 135986645,
            "range": "± 7453774",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 604351867,
            "range": "± 4804355",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 210217524,
            "range": "± 6527631",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 489844,
            "range": "± 10162",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359032671,
            "range": "± 1668934",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 87148,
            "range": "± 435",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5857,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6150,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 74582,
            "range": "± 3232",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2542039,
            "range": "± 63611",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6901545,
            "range": "± 249199",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8387138830,
            "range": "± 1045624305",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 27018909,
            "range": "± 252377",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9748776,
            "range": "± 110991",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 155427,
            "range": "± 2897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26976228,
            "range": "± 347977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10112666,
            "range": "± 131989",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 154534,
            "range": "± 2188",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15281623,
            "range": "± 182482",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 11168,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 281,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 286,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 823985,
            "range": "± 9340",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 119415104,
            "range": "± 1427619",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 198229,
            "range": "± 5903",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 108353,
            "range": "± 3336",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 12361,
            "range": "± 708",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 198801,
            "range": "± 4427",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 129259,
            "range": "± 5270",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 12661,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 133583,
            "range": "± 5958",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 11019,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 354,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 359,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 164363,
            "range": "± 24591",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 821972,
            "range": "± 52274",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 867253,
            "range": "± 84603",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 921907002,
            "range": "± 21168722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 929449970,
            "range": "± 38750115",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9509252174,
            "range": "± 871073753",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11110399379,
            "range": "± 681978814",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 407885833382,
            "range": "± 7830059696",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 409076045421,
            "range": "± 8350503870",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1795976662807,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9917821,
            "range": "± 456131",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29314181,
            "range": "± 500775",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47942162,
            "range": "± 742468",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 134896919,
            "range": "± 2790287",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 630444820,
            "range": "± 3587320",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223319909,
            "range": "± 1608351",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1311200,
            "range": "± 11467",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 327241505,
            "range": "± 1704882",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75848,
            "range": "± 1226",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4981,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5549,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 64901,
            "range": "± 915",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1814781,
            "range": "± 21659",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5068336,
            "range": "± 40888",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8817216001,
            "range": "± 286678462",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29513644,
            "range": "± 138660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10716739,
            "range": "± 168550",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 241157,
            "range": "± 41256",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29423774,
            "range": "± 42997",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11070749,
            "range": "± 42727",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 179613,
            "range": "± 3711",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16193747,
            "range": "± 63368",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10521,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 298,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 344,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 788408,
            "range": "± 7061",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101628519,
            "range": "± 733375",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 217413,
            "range": "± 2906",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 105692,
            "range": "± 3090",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11533,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 217319,
            "range": "± 2780",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 118982,
            "range": "± 2439",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11578,
            "range": "± 369",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 144618,
            "range": "± 4104",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10495,
            "range": "± 688",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 139847,
            "range": "± 4945",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 709614,
            "range": "± 30507",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 823497,
            "range": "± 50334",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 885440603,
            "range": "± 18268754",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 882811776,
            "range": "± 20851481",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8082029173,
            "range": "± 35868382",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7982666647,
            "range": "± 34368454",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230087960364,
            "range": "± 4097922696",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227094214035,
            "range": "± 2024536141",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796074556329,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7897694,
            "range": "± 385327",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 24367037,
            "range": "± 616548",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39688505,
            "range": "± 1295115",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 113493982,
            "range": "± 4906391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 409323358,
            "range": "± 4334129",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 155030843,
            "range": "± 2666409",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 675164,
            "range": "± 13408",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 232307299,
            "range": "± 2350024",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 58633,
            "range": "± 2564",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3261,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3550,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 58403,
            "range": "± 2048",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1628272,
            "range": "± 40281",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4671247,
            "range": "± 75073",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6832405181,
            "range": "± 71644062",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21525423,
            "range": "± 420686",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7978494,
            "range": "± 139170",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 100838,
            "range": "± 4015",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21501522,
            "range": "± 395693",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8230644,
            "range": "± 72160",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 113169,
            "range": "± 4953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13541781,
            "range": "± 185135",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8731,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 218,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 224,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 597737,
            "range": "± 12742",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 81689609,
            "range": "± 861814",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 161037,
            "range": "± 5964",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 80288,
            "range": "± 1911",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9683,
            "range": "± 442",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 164905,
            "range": "± 7395",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 90534,
            "range": "± 1998",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9641,
            "range": "± 522",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 117693,
            "range": "± 10870",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8827,
            "range": "± 233",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 220,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 224,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 113294,
            "range": "± 11628",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 555201,
            "range": "± 31013",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 642793,
            "range": "± 37580",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 623183635,
            "range": "± 8962558",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 597812545,
            "range": "± 12540074",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5249533741,
            "range": "± 88077058",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5216644192,
            "range": "± 153820487",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 150529637153,
            "range": "± 3561699075",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 142560198294,
            "range": "± 2595797055",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796189676562,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7314832,
            "range": "± 330996",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 22709057,
            "range": "± 510718",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 36723293,
            "range": "± 928380",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 102904394,
            "range": "± 3706962",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 373767823,
            "range": "± 9341548",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 139571420,
            "range": "± 1233760",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 739613,
            "range": "± 7596",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 195109443,
            "range": "± 4309318",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 56904,
            "range": "± 993",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3181,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3465,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 54010,
            "range": "± 594",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1524853,
            "range": "± 9588",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4364712,
            "range": "± 85911",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6705889856,
            "range": "± 400623373",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 18851297,
            "range": "± 271702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7305030,
            "range": "± 73766",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 87646,
            "range": "± 1565",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18874671,
            "range": "± 434592",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7353329,
            "range": "± 27850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 86479,
            "range": "± 1933",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12178260,
            "range": "± 744594",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8073,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 205,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 206,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 586881,
            "range": "± 9901",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 73233031,
            "range": "± 841734",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 148207,
            "range": "± 11806",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 72128,
            "range": "± 2082",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 8841,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 147410,
            "range": "± 23501",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 82000,
            "range": "± 1586",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 8872,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 107828,
            "range": "± 3859",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8114,
            "range": "± 296",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 203,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 212,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 102941,
            "range": "± 6053",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 506760,
            "range": "± 23846",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 654038,
            "range": "± 121667",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 602655351,
            "range": "± 10924368",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 553626160,
            "range": "± 10174427",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5032632854,
            "range": "± 134602181",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4804274818,
            "range": "± 75633685",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 137823813055,
            "range": "± 2366424915",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 129669093030,
            "range": "± 2010271345",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796297990741,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13461541,
            "range": "± 743508",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39456502,
            "range": "± 643418",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64059251,
            "range": "± 2102793",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 181023258,
            "range": "± 3488281",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 769209202,
            "range": "± 24393394",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274659333,
            "range": "± 2230655",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1473209,
            "range": "± 66611",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 439220322,
            "range": "± 20679922",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 105809,
            "range": "± 1273",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6904,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7649,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 91648,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2396923,
            "range": "± 37692",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7440075,
            "range": "± 71547",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11091973952,
            "range": "± 494345792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 41694570,
            "range": "± 1020599",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14849617,
            "range": "± 145236",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 186579,
            "range": "± 7536",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 42300541,
            "range": "± 945598",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15115359,
            "range": "± 147403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 197015,
            "range": "± 14206",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26531365,
            "range": "± 1274465",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12612,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 437,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 499,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 974872,
            "range": "± 15677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135802496,
            "range": "± 1010157",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 289436,
            "range": "± 5026",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136841,
            "range": "± 1784",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14378,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 293795,
            "range": "± 5001",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 151700,
            "range": "± 4832",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14281,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 199516,
            "range": "± 6303",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12845,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 176293,
            "range": "± 6331",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 942638,
            "range": "± 35237",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1196078,
            "range": "± 106742",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1154966902,
            "range": "± 40732337",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1146587473,
            "range": "± 36915831",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10184296492,
            "range": "± 177588615",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10045227009,
            "range": "± 160834980",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 284634274858,
            "range": "± 1812527391",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 279059210364,
            "range": "± 3212781098",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796407432186,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10050206,
            "range": "± 632344",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30430871,
            "range": "± 505091",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48764785,
            "range": "± 809331",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 140046295,
            "range": "± 3352447",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 659163521,
            "range": "± 2333174",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 233484524,
            "range": "± 1975157",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1274186,
            "range": "± 90794",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359781708,
            "range": "± 2641700",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75444,
            "range": "± 796",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4987,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5542,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 62352,
            "range": "± 2200",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1820646,
            "range": "± 18608",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5005181,
            "range": "± 58947",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8762014272,
            "range": "± 86971020",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29552238,
            "range": "± 36704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11887972,
            "range": "± 319051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 156292,
            "range": "± 27060",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29678157,
            "range": "± 100422",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12128402,
            "range": "± 557761",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 150762,
            "range": "± 7290",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17078284,
            "range": "± 151979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10431,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 398,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 793866,
            "range": "± 5765",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 103600255,
            "range": "± 604723",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218710,
            "range": "± 3707",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 105559,
            "range": "± 7437",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11590,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 218562,
            "range": "± 9004",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 119117,
            "range": "± 1883",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11597,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 147412,
            "range": "± 3989",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10467,
            "range": "± 292",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 350,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141403,
            "range": "± 4648",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 706681,
            "range": "± 34372",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 827773,
            "range": "± 44969",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 899103342,
            "range": "± 25076550",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 892846522,
            "range": "± 24494378",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8158977321,
            "range": "± 55395536",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7971772576,
            "range": "± 54894104",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230342245571,
            "range": "± 3342108395",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 229579396011,
            "range": "± 4828541584",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796495376180,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10063200,
            "range": "± 137362",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30130888,
            "range": "± 974965",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48549245,
            "range": "± 630504",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138214816,
            "range": "± 2647918",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 659458688,
            "range": "± 6900997",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 234005045,
            "range": "± 1503383",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1321401,
            "range": "± 40290",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359868606,
            "range": "± 5005272",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 75835,
            "range": "± 904",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4987,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5531,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 61233,
            "range": "± 1744",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1824672,
            "range": "± 19107",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5008767,
            "range": "± 84821",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8761513426,
            "range": "± 130086918",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29675621,
            "range": "± 231150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11045298,
            "range": "± 385840",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 233421,
            "range": "± 24429",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29653148,
            "range": "± 93909",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11403769,
            "range": "± 61189",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 195052,
            "range": "± 14893",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17492643,
            "range": "± 70682",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10566,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 359,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 797353,
            "range": "± 7917",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 102391358,
            "range": "± 778997",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 216444,
            "range": "± 5511",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106127,
            "range": "± 1262",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11764,
            "range": "± 583",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 220150,
            "range": "± 2881",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 119534,
            "range": "± 5427",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11803,
            "range": "± 389",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 144907,
            "range": "± 3894",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10784,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 350,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141859,
            "range": "± 12788",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 712070,
            "range": "± 42511",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 821216,
            "range": "± 38605",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 909845758,
            "range": "± 17856950",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 882641864,
            "range": "± 19280193",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8037107698,
            "range": "± 47202294",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7932913567,
            "range": "± 43969580",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226649220972,
            "range": "± 4178800461",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 224595392662,
            "range": "± 3334892374",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796581851167,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10081011,
            "range": "± 124719",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30167388,
            "range": "± 409034",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48872731,
            "range": "± 1556405",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 138752066,
            "range": "± 2780773",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 628042568,
            "range": "± 1747097",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222688950,
            "range": "± 1585931",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 881324,
            "range": "± 20792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 327043849,
            "range": "± 1729710",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 78358,
            "range": "± 1126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6132,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6698,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 63760,
            "range": "± 1687",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1825445,
            "range": "± 70407",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5438459,
            "range": "± 69765",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8684179518,
            "range": "± 400637817",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29397950,
            "range": "± 60528",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11014837,
            "range": "± 77903",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 141762,
            "range": "± 1065",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29395457,
            "range": "± 67473",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11230118,
            "range": "± 42009",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 141853,
            "range": "± 1198",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16921811,
            "range": "± 64475",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10452,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 400,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 790249,
            "range": "± 5997",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 103211783,
            "range": "± 1845869",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 219488,
            "range": "± 3124",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 108201,
            "range": "± 1860",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11512,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 218941,
            "range": "± 4284",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 122436,
            "range": "± 2231",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11462,
            "range": "± 669",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 146173,
            "range": "± 5130",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10533,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140409,
            "range": "± 6410",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 706495,
            "range": "± 38479",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 830484,
            "range": "± 52450",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 880212216,
            "range": "± 4347973",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 867757883,
            "range": "± 8066594",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8029192178,
            "range": "± 24270126",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7905864502,
            "range": "± 21668830",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 227451980784,
            "range": "± 1089939909",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227555224818,
            "range": "± 1245593840",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "1dbcf0ec3bd55bcd4ed17c03942463117417273c",
          "message": "bench(v031): gate benches for append (#196) and multi-weight search (#198)\n\nManual-dispatch v031 job in bench.yml follows the twonn ref-swap pattern:\npath dep with the arrowspace append feature, pinned to a caller-chosen\narrowspace-rs ref. Bench targets are required-features-gated so crates.io\nmatrix legs and the portable bench --no-run gate stay unaffected until\n0.31 is published. Parity and determinism are asserted in-process before\nany timing cell runs.",
          "timestamp": "2026-12-07T09:49:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/1dbcf0ec3bd55bcd4ed17c03942463117417273c"
        },
        "date": 1796651943728,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12089890,
            "range": "± 633560",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 35094492,
            "range": "± 1019017",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 55541942,
            "range": "± 3585669",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 158586220,
            "range": "± 7482639",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 585898526,
            "range": "± 2472464",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 219648741,
            "range": "± 2050509",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 685587,
            "range": "± 42250",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316980172,
            "range": "± 7932051",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 95159,
            "range": "± 762",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6829,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7262,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 80608,
            "range": "± 1132",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2846714,
            "range": "± 22735",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7829400,
            "range": "± 394306",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10414580974,
            "range": "± 858234895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29290166,
            "range": "± 190038",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10736119,
            "range": "± 56282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 167852,
            "range": "± 3773",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29394101,
            "range": "± 180804",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11215513,
            "range": "± 78936",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 167087,
            "range": "± 2407",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18022400,
            "range": "± 187872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12140,
            "range": "± 350",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 324,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 330,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1008486,
            "range": "± 4965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 137932976,
            "range": "± 1825660",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214020,
            "range": "± 7151",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 117492,
            "range": "± 1562",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13532,
            "range": "± 805",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 214422,
            "range": "± 5643",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 141386,
            "range": "± 3934",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13529,
            "range": "± 371",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 157716,
            "range": "± 4583",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12118,
            "range": "± 315",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 326,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 329,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 185658,
            "range": "± 24901",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 951137,
            "range": "± 26708",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1006887,
            "range": "± 98042",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1090621824,
            "range": "± 16282229",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1072399824,
            "range": "± 19731350",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12024686576,
            "range": "± 124647600",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11810076028,
            "range": "± 144954205",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 425201779888,
            "range": "± 3988051427",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 418362453152,
            "range": "± 3667324548",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "7fd4df318de3cc46cde00069fb84aad6098a5a20",
          "message": "fix(ci): follow arrowspace smartcore 0.7 in the twonn ref-swap leg\n\narrowspace-rs #208 moved the lib to smartcore 0.7 (main since a3fac17);\nthe twonn bench passes its own DenseMatrix into estimate_intrinsic_dimension,\nso the leg must pin the matching smartcore or hit E0308 across the crate\nboundary. Found by the v031 gate dispatch, which shares arrowspace_ref.",
          "timestamp": "2026-12-07T14:58:56Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/7fd4df318de3cc46cde00069fb84aad6098a5a20"
        },
        "date": 1796667540703,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13392857,
            "range": "± 716721",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39313469,
            "range": "± 662871",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64032418,
            "range": "± 1343700",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 180390221,
            "range": "± 10530569",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 727517023,
            "range": "± 13351219",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271237245,
            "range": "± 3765181",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1395801,
            "range": "± 92529",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 411190497,
            "range": "± 4900274",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 103073,
            "range": "± 793",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6862,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7566,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93310,
            "range": "± 2614",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2322342,
            "range": "± 32406",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7787178,
            "range": "± 71591",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11924869876,
            "range": "± 124899694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 35970031,
            "range": "± 219121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14592077,
            "range": "± 2793759",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 225990,
            "range": "± 22156",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36560977,
            "range": "± 862669",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14030927,
            "range": "± 67974",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 195247,
            "range": "± 7811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20999088,
            "range": "± 208183",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12769,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 375,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 435,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1043752,
            "range": "± 7800",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 132921913,
            "range": "± 1955130",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 289060,
            "range": "± 8502",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 130345,
            "range": "± 3935",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14113,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 282346,
            "range": "± 9596",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 145208,
            "range": "± 1581",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14097,
            "range": "± 553",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 197619,
            "range": "± 9919",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12633,
            "range": "± 1133",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 185871,
            "range": "± 21424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 943151,
            "range": "± 37608",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1082551,
            "range": "± 68414",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1156462329,
            "range": "± 37899712",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1141468682,
            "range": "± 32253359",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10036645673,
            "range": "± 201744657",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9884763486,
            "range": "± 167807071",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 277610516275,
            "range": "± 1527756805",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 274776430924,
            "range": "± 1399530096",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "Lorenzo (Mec-iS)",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "id": "c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61",
          "message": "ci(compare): publish with gaps when a leg's artifact is missing\n\nA criterion leg that panics or slow-times-out uploads no criterion.json,\nand the old !failure() guard plus parse_bencher's hard exit made the\ncompare job fail on the missing file — so a partial leg took the\ncomparison page down with it. compare now runs on always() && !cancelled()\nand make_compare_page.py drops missing/unreadable inputs with a\n::warning:: per leg, rendering the surviving columns with gap markers\n(the render already drew those for benches missing from one column).\nExit 1 only when no input is usable at all.\n\nDrive-by: CHART_LINKS pointed at dead dev-v0.26.x chart dirs; now lists\nthe four live ones.",
          "timestamp": "2026-10-19T06:47:58Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/c0e69f5f7c51bfa699d3c52cd7d038ff9ccfaf61"
        },
        "date": 1796687885595,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10240764,
            "range": "± 580686",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29868982,
            "range": "± 781707",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47463558,
            "range": "± 1305251",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 134699044,
            "range": "± 7098776",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 508221284,
            "range": "± 1723022",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 187908236,
            "range": "± 6773459",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 462617,
            "range": "± 3648",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 274230424,
            "range": "± 868000",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 84415,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5922,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6251,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 68362,
            "range": "± 2947",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2456814,
            "range": "± 40522",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6567890,
            "range": "± 87631",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8934520110,
            "range": "± 1007863715",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26854071,
            "range": "± 73874",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9357642,
            "range": "± 24878",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 146473,
            "range": "± 2622",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26696740,
            "range": "± 72023",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9746220,
            "range": "± 125533",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 148043,
            "range": "± 1952",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16325727,
            "range": "± 60747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 11064,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 273,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 276,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 849881,
            "range": "± 3096",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 114945855,
            "range": "± 1561405",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 193405,
            "range": "± 3810",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 103910,
            "range": "± 1346",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11989,
            "range": "± 656",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 192601,
            "range": "± 3982",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 124621,
            "range": "± 1669",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 12225,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 133255,
            "range": "± 3566",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10853,
            "range": "± 273",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 276,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 277,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 156500,
            "range": "± 6151",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 804281,
            "range": "± 44192",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 860121,
            "range": "± 46084",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 906475925,
            "range": "± 17987057",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 893401185,
            "range": "± 18335021",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8896949053,
            "range": "± 207777307",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8717975965,
            "range": "± 205078795",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 379336746368,
            "range": "± 8494664177",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 375958716038,
            "range": "± 9970264996",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tunedconsulting@gmail.com",
            "name": "Lorenzo",
            "username": "Mec-iS"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T23:59:25+08:00",
          "tree_id": "2d9ba9f70582c330ad5a6c09f6eab1b71ac9e0f0",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1796753874778,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10090435,
            "range": "± 553821",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30156528,
            "range": "± 401315",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48588088,
            "range": "± 747571",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 137623054,
            "range": "± 2333295",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 614926565,
            "range": "± 3305483",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222340413,
            "range": "± 1390051",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1012364,
            "range": "± 43597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 426818384,
            "range": "± 21238082",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 74275,
            "range": "± 1385",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4986,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5546,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 65789,
            "range": "± 2476",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812124,
            "range": "± 9010",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5089950,
            "range": "± 64202",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8863253659,
            "range": "± 126098478",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29780106,
            "range": "± 104282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10809838,
            "range": "± 54391",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 157171,
            "range": "± 6607",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29471465,
            "range": "± 333790",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11115125,
            "range": "± 68763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 139125,
            "range": "± 5895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16425033,
            "range": "± 430869",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10380,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 298,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 344,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 799765,
            "range": "± 5948",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100955251,
            "range": "± 1640781",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218801,
            "range": "± 2857",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 105543,
            "range": "± 2243",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11584,
            "range": "± 385",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 218750,
            "range": "± 12918",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 118868,
            "range": "± 1072",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11546,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 146985,
            "range": "± 5274",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10459,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 140855,
            "range": "± 9595",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 706956,
            "range": "± 57638",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826977,
            "range": "± 40446",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 880658207,
            "range": "± 8146231",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 861968930,
            "range": "± 4759783",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8153939820,
            "range": "± 46878836",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7922102028,
            "range": "± 30353009",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 229651086557,
            "range": "± 2078919711",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 222763371277,
            "range": "± 4953514125",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1796755874153,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13407298,
            "range": "± 854441",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39195594,
            "range": "± 589681",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63839017,
            "range": "± 3130490",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 180525122,
            "range": "± 3803672",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 750769268,
            "range": "± 14887425",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271269377,
            "range": "± 4249528",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1490568,
            "range": "± 29278",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 398707096,
            "range": "± 7727663",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 103339,
            "range": "± 2038",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6861,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7506,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 92281,
            "range": "± 1866",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2325604,
            "range": "± 22104",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7771775,
            "range": "± 112100",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11985533075,
            "range": "± 160099270",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36068798,
            "range": "± 365352",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13785991,
            "range": "± 80509",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 203003,
            "range": "± 22873",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37182725,
            "range": "± 585862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14089958,
            "range": "± 77920",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 196451,
            "range": "± 7600",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20733985,
            "range": "± 742732",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12782,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 376,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 435,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1062580,
            "range": "± 8576",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 133896427,
            "range": "± 14516382",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 288506,
            "range": "± 13249",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 130927,
            "range": "± 2701",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14350,
            "range": "± 384",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 288574,
            "range": "± 7428",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 145852,
            "range": "± 3958",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14386,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194414,
            "range": "± 8225",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12788,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 183506,
            "range": "± 5882",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 939859,
            "range": "± 43495",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1088924,
            "range": "± 33471",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1185252263,
            "range": "± 38912077",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1195956717,
            "range": "± 41134204",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10068789534,
            "range": "± 173792576",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9843236056,
            "range": "± 172808084",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 279135639393,
            "range": "± 794530396",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 277457737767,
            "range": "± 1407028699",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1796763449154,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11673084,
            "range": "± 1314989",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31062025,
            "range": "± 2800960",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48367880,
            "range": "± 3393476",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126502883,
            "range": "± 8648190",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 392826974,
            "range": "± 11428926",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 150888429,
            "range": "± 5072324",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1705852,
            "range": "± 129224",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 233406312,
            "range": "± 2804113",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 129460,
            "range": "± 15598",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3345,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3582,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 124691,
            "range": "± 33837",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2004718,
            "range": "± 292658",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5442904,
            "range": "± 517699",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7215064828,
            "range": "± 816605832",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22931983,
            "range": "± 1127072",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10059238,
            "range": "± 696960",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 272312,
            "range": "± 61279",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 23175799,
            "range": "± 1871827",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10181633,
            "range": "± 313551",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 291469,
            "range": "± 41756",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12613333,
            "range": "± 1858613",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12757,
            "range": "± 1944",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 216,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 218,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1091208,
            "range": "± 68878",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 80191821,
            "range": "± 1563533",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 219181,
            "range": "± 34018",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 103189,
            "range": "± 38327",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 12325,
            "range": "± 3817",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 229987,
            "range": "± 56481",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 139158,
            "range": "± 43241",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9928,
            "range": "± 4500",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 157098,
            "range": "± 135003",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8956,
            "range": "± 2943",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 222,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 224,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 250271,
            "range": "± 279618",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 740578,
            "range": "± 769029",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 924952,
            "range": "± 930298",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 617378994,
            "range": "± 14409663",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 581661481,
            "range": "± 14362276",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5287634271,
            "range": "± 119315368",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5106862749,
            "range": "± 122216330",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 149831076512,
            "range": "± 2324656890",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 146394105067,
            "range": "± 2270079284",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1796859762062,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8039391,
            "range": "± 141905",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 24854854,
            "range": "± 604506",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40298734,
            "range": "± 840934",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 114348676,
            "range": "± 4222475",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 424323920,
            "range": "± 4547241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 176823131,
            "range": "± 6257749",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 787346,
            "range": "± 55433",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 250159823,
            "range": "± 3646200",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 59701,
            "range": "± 856",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3414,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3571,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 44427,
            "range": "± 3117",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1644709,
            "range": "± 113742",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4048688,
            "range": "± 58579",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6598437630,
            "range": "± 357509533",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20900539,
            "range": "± 353371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8496224,
            "range": "± 164810",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 105774,
            "range": "± 9762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21141854,
            "range": "± 1465713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8512401,
            "range": "± 72524",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 90418,
            "range": "± 1935",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13016920,
            "range": "± 338167",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8441,
            "range": "± 433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 210,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 222,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 589267,
            "range": "± 7762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 74924009,
            "range": "± 916880",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 175692,
            "range": "± 8210",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 78656,
            "range": "± 1929",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9304,
            "range": "± 286",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 180022,
            "range": "± 9063",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 88125,
            "range": "± 2309",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9226,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 132053,
            "range": "± 4426",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8382,
            "range": "± 426",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 210,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 215,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 105098,
            "range": "± 3822",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 526783,
            "range": "± 51483",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 704887,
            "range": "± 52174",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 619441968,
            "range": "± 10903269",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 580599113,
            "range": "± 12135674",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5255489628,
            "range": "± 126828224",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4865866189,
            "range": "± 102856257",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 143941561557,
            "range": "± 2395146294",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 143853200993,
            "range": "± 3338065118",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1796954783538,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9863096,
            "range": "± 438249",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29431134,
            "range": "± 740940",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47867170,
            "range": "± 762724",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 135659170,
            "range": "± 2792706",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 628240367,
            "range": "± 5713539",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225648123,
            "range": "± 1560697",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1163035,
            "range": "± 61470",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 333961009,
            "range": "± 4393132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 74121,
            "range": "± 1054",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4986,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5548,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 61239,
            "range": "± 2991",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1821182,
            "range": "± 12599",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5019671,
            "range": "± 40933",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8760655117,
            "range": "± 371516560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 32105278,
            "range": "± 228871",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10842829,
            "range": "± 54979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 151780,
            "range": "± 4422",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29564985,
            "range": "± 237684",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11122144,
            "range": "± 71776",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 150757,
            "range": "± 6014",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16643678,
            "range": "± 46224",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10564,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 402,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 790621,
            "range": "± 3710",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 102286947,
            "range": "± 2954219",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 220895,
            "range": "± 6471",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106831,
            "range": "± 2721",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11526,
            "range": "± 495",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 220334,
            "range": "± 4178",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120285,
            "range": "± 3814",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11642,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 149106,
            "range": "± 3770",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10509,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 350,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 139233,
            "range": "± 4931",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 709037,
            "range": "± 42114",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 821861,
            "range": "± 30420",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 875690894,
            "range": "± 11010970",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 866382659,
            "range": "± 8033597",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8011028485,
            "range": "± 47931609",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7835268316,
            "range": "± 53922656",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 227237772822,
            "range": "± 2438919955",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 213702203217,
            "range": "± 5664835649",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1797046261831,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9578170,
            "range": "± 479988",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26248351,
            "range": "± 672588",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44248324,
            "range": "± 1788001",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118226686,
            "range": "± 4555963",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 631237269,
            "range": "± 1632454",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 218379806,
            "range": "± 2386219",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 470721,
            "range": "± 30480",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 401944596,
            "range": "± 9352863",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 78387,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7006,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7371,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 57853,
            "range": "± 2513",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2174353,
            "range": "± 44918",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6395813,
            "range": "± 47390",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7348605721,
            "range": "± 364294982",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29439688,
            "range": "± 656392",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8859743,
            "range": "± 19168",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 147044,
            "range": "± 2572",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26577938,
            "range": "± 1010888",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9319975,
            "range": "± 73868",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 146241,
            "range": "± 1083",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13639620,
            "range": "± 183234",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10357,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 266,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 270,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 704423,
            "range": "± 5035",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 96388327,
            "range": "± 1493944",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 190962,
            "range": "± 6299",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 97176,
            "range": "± 1113",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10998,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 188655,
            "range": "± 6327",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 111113,
            "range": "± 2185",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11025,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 129812,
            "range": "± 6926",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10216,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 253,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 258,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 139950,
            "range": "± 7355",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 692180,
            "range": "± 34414",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 744361,
            "range": "± 49144",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 813353148,
            "range": "± 14141407",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 805097501,
            "range": "± 10744209",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9305028921,
            "range": "± 941562571",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9490220985,
            "range": "± 404755186",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 361571981850,
            "range": "± 9646503344",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 355832804447,
            "range": "± 2246638016",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1797066758594,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9873581,
            "range": "± 138992",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29372496,
            "range": "± 412910",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47950967,
            "range": "± 1417744",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 134579868,
            "range": "± 2566285",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 652379193,
            "range": "± 12725857",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 239229866,
            "range": "± 3195894",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1042670,
            "range": "± 22327",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 357126889,
            "range": "± 9260453",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 77400,
            "range": "± 1391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6136,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6699,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 61702,
            "range": "± 862",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1823000,
            "range": "± 9215",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5020679,
            "range": "± 65182",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8784797509,
            "range": "± 214804175",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29354355,
            "range": "± 50312",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10640411,
            "range": "± 38514",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 142882,
            "range": "± 1953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29342685,
            "range": "± 27425",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11007346,
            "range": "± 512652",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 144097,
            "range": "± 3048",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16154109,
            "range": "± 65115",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10411,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 300,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 346,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 799710,
            "range": "± 3960",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100653748,
            "range": "± 721046",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 224640,
            "range": "± 3958",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106723,
            "range": "± 661",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11547,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 225599,
            "range": "± 3211",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120310,
            "range": "± 1857",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11673,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154854,
            "range": "± 3594",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10688,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 142238,
            "range": "± 5184",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 721173,
            "range": "± 45094",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 821231,
            "range": "± 29124",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 874884602,
            "range": "± 7349576",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 870006104,
            "range": "± 3712146",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8054505321,
            "range": "± 34933303",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7980386708,
            "range": "± 33359072",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 228241856921,
            "range": "± 1582590362",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231402516550,
            "range": "± 1861439882",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Lorenzo",
            "username": "Mec-iS",
            "email": "tunedconsulting@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "53a672458a407f958cf4d2b357a15188a325c6b1",
          "message": "Merge pull request #4 from tuned-org-uk/bench/v031-gates\n\nbench(v031): append (#196) and multi-weight (#198) release gates for arrowspace-rs 0.31",
          "timestamp": "2026-12-08T15:59:25Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/53a672458a407f958cf4d2b357a15188a325c6b1"
        },
        "date": 1797128288854,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9584331,
            "range": "± 191337",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26267758,
            "range": "± 712091",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44398439,
            "range": "± 1134230",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118197815,
            "range": "± 4068986",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 602657647,
            "range": "± 2363551",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 211979671,
            "range": "± 6110746",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 563475,
            "range": "± 27859",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 395390339,
            "range": "± 1274766",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 79189,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7080,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7399,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 57883,
            "range": "± 859",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2168170,
            "range": "± 19809",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6418503,
            "range": "± 43107",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7376239336,
            "range": "± 741070276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29841571,
            "range": "± 215069",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9194831,
            "range": "± 28713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 145567,
            "range": "± 3368",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29972606,
            "range": "± 201273",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9705078,
            "range": "± 79262",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 145691,
            "range": "± 1944",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15659477,
            "range": "± 264684",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10496,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 266,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 270,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 729590,
            "range": "± 3264",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 97450669,
            "range": "± 1340945",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 193081,
            "range": "± 5072",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 99833,
            "range": "± 2113",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11123,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 191489,
            "range": "± 6094",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 111723,
            "range": "± 1614",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 10925,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 129607,
            "range": "± 5749",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 9994,
            "range": "± 92",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 254,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 259,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 137347,
            "range": "± 7491",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 696036,
            "range": "± 35741",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 733726,
            "range": "± 41244",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 802964385,
            "range": "± 12013018",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 792501316,
            "range": "± 10074094",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9885498454,
            "range": "± 163831861",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9709377959,
            "range": "± 502793796",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 386492201279,
            "range": "± 4679745212",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 365342685700,
            "range": "± 11137960333",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tunedconsulting@gmail.com",
            "name": "Lorenzo",
            "username": "Mec-iS"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9610978fc0a08ede13ba34fe8c18fc5b615959ca",
          "message": "fix(bench): match Two-NN SmartCore to the selected ArrowSpace release (#5)",
          "timestamp": "2026-12-13T13:35:54+08:00",
          "tree_id": "6aa67981d5d2950e57b08dea4dd404ad2cdd45a8",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/9610978fc0a08ede13ba34fe8c18fc5b615959ca"
        },
        "date": 1797152056936,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10108442,
            "range": "± 296380",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28954502,
            "range": "± 673418",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46245754,
            "range": "± 1387125",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 130218519,
            "range": "± 5781342",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 597451518,
            "range": "± 1722530",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 211119499,
            "range": "± 2070430",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 463520,
            "range": "± 4223",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 357873848,
            "range": "± 1275944",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 83667,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6514,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6813,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 68376,
            "range": "± 4338",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2422003,
            "range": "± 37886",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6782689,
            "range": "± 120540",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8067428119,
            "range": "± 439928115",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 25859146,
            "range": "± 51681",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9358544,
            "range": "± 50939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 151197,
            "range": "± 1702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25922115,
            "range": "± 458240",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9785673,
            "range": "± 44945",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 150963,
            "range": "± 1595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15037215,
            "range": "± 402378",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10746,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 275,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 278,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 800639,
            "range": "± 8120",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 117152164,
            "range": "± 795606",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214816,
            "range": "± 23060",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 108237,
            "range": "± 2175",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 12032,
            "range": "± 327",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 214210,
            "range": "± 2984",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 129590,
            "range": "± 4419",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 12314,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 152353,
            "range": "± 4543",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10932,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 274,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 277,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 159385,
            "range": "± 6541",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 796190,
            "range": "± 52560",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 817080,
            "range": "± 144738",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 915195532,
            "range": "± 17150108",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 899209177,
            "range": "± 16639277",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8489283598,
            "range": "± 287020230",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8529038849,
            "range": "± 544595517",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 375824614180,
            "range": "± 7878306840",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 373725189163,
            "range": "± 3927365148",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797215432830,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11952888,
            "range": "± 594416",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 35229963,
            "range": "± 1106281",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 54504834,
            "range": "± 2083988",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 153775402,
            "range": "± 5622790",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 705868794,
            "range": "± 2294006",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 248540512,
            "range": "± 4117013",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 637222,
            "range": "± 17721",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 422391135,
            "range": "± 2979651",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 99787,
            "range": "± 810",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7719,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8247,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 81277,
            "range": "± 1846",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2919748,
            "range": "± 84437",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 8117739,
            "range": "± 100659",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9643975221,
            "range": "± 1987124456",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28495755,
            "range": "± 144744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11013750,
            "range": "± 68524",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 168274,
            "range": "± 4622",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28301961,
            "range": "± 223198",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11397626,
            "range": "± 50998",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 169028,
            "range": "± 3589",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18219242,
            "range": "± 123654",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12149,
            "range": "± 542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 329,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 331,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 944775,
            "range": "± 8226",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 138580301,
            "range": "± 965764",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 233545,
            "range": "± 15030",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 124363,
            "range": "± 2627",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13579,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 233558,
            "range": "± 4902",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 148153,
            "range": "± 3704",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13556,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 177804,
            "range": "± 3898",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12385,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 324,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 331,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 186424,
            "range": "± 6999",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 952226,
            "range": "± 61001",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 942985,
            "range": "± 120589",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1083380609,
            "range": "± 19771495",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1054699058,
            "range": "± 18681862",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11917159475,
            "range": "± 73803576",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11749545994,
            "range": "± 100368172",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 422003606314,
            "range": "± 3970801254",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 415686101734,
            "range": "± 4194787943",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797314582830,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13115957,
            "range": "± 799788",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38659248,
            "range": "± 822327",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 62561374,
            "range": "± 1513325",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 178769436,
            "range": "± 10545566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 774830629,
            "range": "± 41645048",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 313783255,
            "range": "± 3442694",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1210835,
            "range": "± 23825",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 519737962,
            "range": "± 15597934",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 108806,
            "range": "± 1243",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7944,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8677,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 89655,
            "range": "± 2385",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2329269,
            "range": "± 25988",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7512316,
            "range": "± 69092",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12134145262,
            "range": "± 372840275",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37353243,
            "range": "± 1083162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13851849,
            "range": "± 1418093",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 186020,
            "range": "± 3698",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38150777,
            "range": "± 551521",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13908840,
            "range": "± 66540",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 187286,
            "range": "± 11078",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23538030,
            "range": "± 964900",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12817,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 440,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 499,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1056403,
            "range": "± 106499",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 134870343,
            "range": "± 1110190",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 291852,
            "range": "± 4258",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 138115,
            "range": "± 3430",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14361,
            "range": "± 905",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 292113,
            "range": "± 5015",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 153002,
            "range": "± 2815",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14378,
            "range": "± 513",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 201595,
            "range": "± 6151",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12834,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 184153,
            "range": "± 35545",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 929221,
            "range": "± 58706",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1021788,
            "range": "± 45840",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1050008374,
            "range": "± 34421310",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1133412889,
            "range": "± 38753049",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9441985932,
            "range": "± 172917730",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9771072947,
            "range": "± 154683181",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 266577649282,
            "range": "± 763198840",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 266171513436,
            "range": "± 2669976149",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797401494847,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9278052,
            "range": "± 673023",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25533419,
            "range": "± 496912",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44226218,
            "range": "± 3120087",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 116740320,
            "range": "± 6162593",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 596346127,
            "range": "± 34120818",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 214648271,
            "range": "± 6367995",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 506179,
            "range": "± 26955",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328580359,
            "range": "± 26117682",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 88153,
            "range": "± 607",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7633,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6998,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 67056,
            "range": "± 2427",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2146098,
            "range": "± 33633",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6906541,
            "range": "± 285036",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8065207802,
            "range": "± 273848939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26728344,
            "range": "± 165008",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8940371,
            "range": "± 446652",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 151554,
            "range": "± 3362",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26559804,
            "range": "± 207018",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9332291,
            "range": "± 130488",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 159643,
            "range": "± 3879",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14788830,
            "range": "± 859001",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10237,
            "range": "± 415",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 300,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 306,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 713526,
            "range": "± 15938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 92046638,
            "range": "± 1226472",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 181119,
            "range": "± 8938",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 94530,
            "range": "± 7526",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11767,
            "range": "± 376",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 182882,
            "range": "± 7711",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 116595,
            "range": "± 3591",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11020,
            "range": "± 561",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 142295,
            "range": "± 6435",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10136,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 299,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 303,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 135217,
            "range": "± 9193",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 652005,
            "range": "± 29997",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 737664,
            "range": "± 52039",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 804582663,
            "range": "± 25184670",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 783035685,
            "range": "± 32244880",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9776035946,
            "range": "± 805024932",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9567237367,
            "range": "± 1123837930",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 379125465977,
            "range": "± 7045264981",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 376824790246,
            "range": "± 14160122655",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797453558282,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13121800,
            "range": "± 903082",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38691295,
            "range": "± 659021",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 62546118,
            "range": "± 1594951",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 178470751,
            "range": "± 3394191",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 762667419,
            "range": "± 43509746",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 310008500,
            "range": "± 32008476",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1423578,
            "range": "± 30304",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 518816504,
            "range": "± 36100320",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 109017,
            "range": "± 1382",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7891,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8566,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 88875,
            "range": "± 1485",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2337415,
            "range": "± 98378",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7523587,
            "range": "± 66903",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12301885249,
            "range": "± 754855503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37157529,
            "range": "± 1033728",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14105984,
            "range": "± 1225263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 204296,
            "range": "± 13044",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37108276,
            "range": "± 952410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14616385,
            "range": "± 330429",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 223665,
            "range": "± 13757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23333055,
            "range": "± 127475",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12569,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 443,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1197719,
            "range": "± 160751",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 135124774,
            "range": "± 2736684",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 289549,
            "range": "± 11360",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 137243,
            "range": "± 10403",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14145,
            "range": "± 439",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 290293,
            "range": "± 4625",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 152574,
            "range": "± 9673",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14175,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 199003,
            "range": "± 7804",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12668,
            "range": "± 325",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 428,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 487,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 180649,
            "range": "± 42632",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 931252,
            "range": "± 31756",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1036707,
            "range": "± 70768",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1057151583,
            "range": "± 47552976",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1138570093,
            "range": "± 45157778",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9581404887,
            "range": "± 197620192",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9807161258,
            "range": "± 181425143",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 283257916197,
            "range": "± 2796853922",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 279805812177,
            "range": "± 1601610555",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797529911593,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12388244,
            "range": "± 799535",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 36155596,
            "range": "± 858277",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 57123007,
            "range": "± 1538679",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 164891051,
            "range": "± 5070698",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 689514570,
            "range": "± 2092083",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 250012381,
            "range": "± 4646321",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 763644,
            "range": "± 58479",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 395355953,
            "range": "± 6215275",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 100794,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7769,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8242,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 81753,
            "range": "± 847",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2938404,
            "range": "± 32518",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 8210202,
            "range": "± 82792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11618608169,
            "range": "± 1245312029",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30174292,
            "range": "± 1133197",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11619250,
            "range": "± 107688",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 169264,
            "range": "± 2136",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30854027,
            "range": "± 569111",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12371979,
            "range": "± 260851",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 169577,
            "range": "± 3040",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19552312,
            "range": "± 434161",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12323,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 399,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 408,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 993002,
            "range": "± 8757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 145166884,
            "range": "± 4160592",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 226026,
            "range": "± 5314",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 122393,
            "range": "± 1945",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13585,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 226592,
            "range": "± 5215",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 146326,
            "range": "± 4056",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 13741,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 171219,
            "range": "± 4296",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12301,
            "range": "± 486",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 404,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 410,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 188492,
            "range": "± 7236",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 968218,
            "range": "± 34050",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1016363,
            "range": "± 85510",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1090286080,
            "range": "± 17252865",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1108553298,
            "range": "± 18131933",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11995603762,
            "range": "± 114737653",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11894035988,
            "range": "± 113619229",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 418977468585,
            "range": "± 4851173727",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 413865364918,
            "range": "± 4893755942",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797609692014,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10756903,
            "range": "± 562067",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32430475,
            "range": "± 716943",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52827432,
            "range": "± 1454109",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 151001830,
            "range": "± 3630720",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629713659,
            "range": "± 1172621",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225865862,
            "range": "± 2225537",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1275311,
            "range": "± 31880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328619272,
            "range": "± 1161074",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 80094,
            "range": "± 2140",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6134,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6684,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 64001,
            "range": "± 763",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817724,
            "range": "± 33130",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4883768,
            "range": "± 66377",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9150625766,
            "range": "± 111264157",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29154449,
            "range": "± 75921",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11455606,
            "range": "± 71634",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 169517,
            "range": "± 10249",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29116813,
            "range": "± 217940",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11701032,
            "range": "± 219824",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 162885,
            "range": "± 2943",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16382660,
            "range": "± 53837",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10357,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 360,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 806612,
            "range": "± 7886",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 101396981,
            "range": "± 988225",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 223170,
            "range": "± 3229",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106881,
            "range": "± 2514",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11535,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222602,
            "range": "± 5292",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 120350,
            "range": "± 2706",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11609,
            "range": "± 662",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 151824,
            "range": "± 5085",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10520,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 348,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 144202,
            "range": "± 5714",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 721066,
            "range": "± 39097",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 834242,
            "range": "± 47473",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 890618117,
            "range": "± 14619837",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 878247716,
            "range": "± 14666252",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8094127739,
            "range": "± 65617516",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7963493700,
            "range": "± 39182288",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 231524024140,
            "range": "± 2763758062",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231366676873,
            "range": "± 2169850596",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797695253384,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13367349,
            "range": "± 810656",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39127893,
            "range": "± 1005297",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 62459513,
            "range": "± 1350569",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 179796136,
            "range": "± 8125604",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 809928835,
            "range": "± 36822153",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 332684689,
            "range": "± 31290372",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1153801,
            "range": "± 84376",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 554764289,
            "range": "± 4337705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 105272,
            "range": "± 1328",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7884,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8586,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93690,
            "range": "± 1585",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2352140,
            "range": "± 24804",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7671468,
            "range": "± 59848",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12139701512,
            "range": "± 408192853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42041601,
            "range": "± 215270",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14846933,
            "range": "± 171213",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 192874,
            "range": "± 5570",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40923961,
            "range": "± 1627791",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15021760,
            "range": "± 134051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 185786,
            "range": "± 2811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26563644,
            "range": "± 1660263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12706,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 377,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 435,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1049314,
            "range": "± 7771",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 133561608,
            "range": "± 11295482",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 292951,
            "range": "± 11283",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 139035,
            "range": "± 4160",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14142,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 292788,
            "range": "± 4604",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 154344,
            "range": "± 5662",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14135,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 200460,
            "range": "± 5452",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12722,
            "range": "± 570",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 385,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 179189,
            "range": "± 5884",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 941428,
            "range": "± 86953",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1080509,
            "range": "± 66665",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1056939705,
            "range": "± 42416182",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1134373118,
            "range": "± 45303709",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9475043010,
            "range": "± 186309491",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9825779892,
            "range": "± 184498304",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 278197035578,
            "range": "± 1247368528",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 273177836007,
            "range": "± 1179344640",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797783077652,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9734905,
            "range": "± 199543",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27245213,
            "range": "± 495405",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46395414,
            "range": "± 1036990",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126438939,
            "range": "± 3800055",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 619283951,
            "range": "± 1666281",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 178293754,
            "range": "± 7571794",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 447725,
            "range": "± 1048",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 357759847,
            "range": "± 2693664",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 74436,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7097,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7419,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 59588,
            "range": "± 1049",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2137160,
            "range": "± 15651",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 6452665,
            "range": "± 31579",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7742920884,
            "range": "± 293471317",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24670569,
            "range": "± 47490",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8662573,
            "range": "± 27259",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 140883,
            "range": "± 1965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 24730721,
            "range": "± 29530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9029037,
            "range": "± 39536",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 140011,
            "range": "± 2853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13623486,
            "range": "± 44944",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 9764,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 269,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 271,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 747888,
            "range": "± 3755",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 95196954,
            "range": "± 1204184",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 172021,
            "range": "± 6807",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 93530,
            "range": "± 1107",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10683,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 178808,
            "range": "± 6913",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 106402,
            "range": "± 1417",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 10738,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 114519,
            "range": "± 5888",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 9846,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 249,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 259,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 135444,
            "range": "± 6211",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 688563,
            "range": "± 42206",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 728353,
            "range": "± 55497",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 796463337,
            "range": "± 12832340",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 783094962,
            "range": "± 10152340",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7153957187,
            "range": "± 42254419",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7000458539,
            "range": "± 201146778",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 358402605645,
            "range": "± 1658770550",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 352610829428,
            "range": "± 1667194081",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797879637389,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10867292,
            "range": "± 238274",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32751425,
            "range": "± 451074",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52558581,
            "range": "± 1028462",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 151019316,
            "range": "± 3992363",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 658347408,
            "range": "± 5414405",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 235637982,
            "range": "± 2340180",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1158641,
            "range": "± 55970",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 347525640,
            "range": "± 11208621",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 76613,
            "range": "± 1442",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6134,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6680,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 68510,
            "range": "± 6030",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1826665,
            "range": "± 22004",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5124780,
            "range": "± 44433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8994083875,
            "range": "± 194488584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29732643,
            "range": "± 46677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10666041,
            "range": "± 45665",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 171209,
            "range": "± 5237",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29823245,
            "range": "± 416825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11093566,
            "range": "± 242218",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 169756,
            "range": "± 8491",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16811597,
            "range": "± 145691",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10483,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 298,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 349,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 802547,
            "range": "± 7441",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 99951566,
            "range": "± 744212",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 219566,
            "range": "± 5650",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 106295,
            "range": "± 2288",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11562,
            "range": "± 657",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 218255,
            "range": "± 9092",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 119953,
            "range": "± 4440",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11766,
            "range": "± 347",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 148189,
            "range": "± 4243",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10662,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 306,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 348,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 142031,
            "range": "± 5115",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 718404,
            "range": "± 47208",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 833299,
            "range": "± 30850",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 898589633,
            "range": "± 11648489",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 885527828,
            "range": "± 16977767",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7977525265,
            "range": "± 47813446",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7967017361,
            "range": "± 54809198",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 224813932969,
            "range": "± 3252809319",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 225764423538,
            "range": "± 2757030097",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1797956802296,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8670357,
            "range": "± 207611",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27065731,
            "range": "± 684685",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44593084,
            "range": "± 1411121",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 128112634,
            "range": "± 4629314",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 441408463,
            "range": "± 12652477",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 184388340,
            "range": "± 4376578",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 833226,
            "range": "± 69959",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 253541815,
            "range": "± 13067089",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 62160,
            "range": "± 1277",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3639,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3972,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 51673,
            "range": "± 1887",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1640554,
            "range": "± 41002",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 4156751,
            "range": "± 61175",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7297427856,
            "range": "± 175197276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21591479,
            "range": "± 299170",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8188936,
            "range": "± 211025",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 125484,
            "range": "± 6609",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20870196,
            "range": "± 360810",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8405196,
            "range": "± 149468",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 154101,
            "range": "± 16566",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12842737,
            "range": "± 632590",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8917,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 221,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 228,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 656274,
            "range": "± 8969",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 77838191,
            "range": "± 1014658",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 162588,
            "range": "± 4890",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 79198,
            "range": "± 2260",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9531,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 164164,
            "range": "± 7276",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 89921,
            "range": "± 1302",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9542,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 116879,
            "range": "± 6500",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8820,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 215,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 219,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 114553,
            "range": "± 5207",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 557988,
            "range": "± 29677",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 660108,
            "range": "± 58815",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 624157463,
            "range": "± 17877005",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 611617583,
            "range": "± 13817865",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5330472281,
            "range": "± 146823847",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5276467756,
            "range": "± 125203819",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 152102796564,
            "range": "± 4304357706",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 150026286832,
            "range": "± 3629448859",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798042392604,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8494314,
            "range": "± 397145",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27256077,
            "range": "± 809675",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42845928,
            "range": "± 1052996",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126103600,
            "range": "± 7381281",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 419240420,
            "range": "± 26059102",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 164953328,
            "range": "± 4107151",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 689593,
            "range": "± 45204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 267807197,
            "range": "± 14516064",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 58722,
            "range": "± 1340",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3301,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3755,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 49107,
            "range": "± 1902",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1545910,
            "range": "± 36917",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 3773951,
            "range": "± 85763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6899069903,
            "range": "± 639920809",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20454055,
            "range": "± 831800",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7402224,
            "range": "± 253432",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 94240,
            "range": "± 4591",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 19718709,
            "range": "± 423897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7835631,
            "range": "± 249577",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 86073,
            "range": "± 2661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 11775679,
            "range": "± 360686",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8160,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 200,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 211,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 611897,
            "range": "± 11086",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 74354778,
            "range": "± 931907",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 155336,
            "range": "± 7345",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 77481,
            "range": "± 2210",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 8829,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 153552,
            "range": "± 14166",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 86116,
            "range": "± 1908",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 8890,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 116209,
            "range": "± 5481",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8171,
            "range": "± 206",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 206,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 204,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 105704,
            "range": "± 4152",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 508230,
            "range": "± 20522",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 594230,
            "range": "± 32177",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 559492102,
            "range": "± 11888467",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 565796336,
            "range": "± 10838757",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5033309488,
            "range": "± 107441422",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4967632043,
            "range": "± 157064215",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 144466605680,
            "range": "± 1333786846",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 141469359569,
            "range": "± 2068337558",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798133604616,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13935326,
            "range": "± 826394",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41225106,
            "range": "± 540948",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65800919,
            "range": "± 1368044",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190574770,
            "range": "± 12238645",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 817439782,
            "range": "± 24160842",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 297144392,
            "range": "± 2715414",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1577836,
            "range": "± 49036",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 467135260,
            "range": "± 12666253",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 106671,
            "range": "± 1303",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7923,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8673,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 94400,
            "range": "± 2346",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2382522,
            "range": "± 42334",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7466452,
            "range": "± 134413",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11201182408,
            "range": "± 246474630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38451848,
            "range": "± 493127",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13602507,
            "range": "± 110691",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 220416,
            "range": "± 13978",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38478978,
            "range": "± 505953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13809531,
            "range": "± 62651",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 212853,
            "range": "± 28798",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23322002,
            "range": "± 898393",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12994,
            "range": "± 504",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 442,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 496,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1019820,
            "range": "± 13290",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 131383615,
            "range": "± 4584033",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 309329,
            "range": "± 12332",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 138004,
            "range": "± 2732",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14332,
            "range": "± 929",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 300786,
            "range": "± 13397",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 153151,
            "range": "± 1710",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14340,
            "range": "± 341",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 228429,
            "range": "± 15465",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12777,
            "range": "± 964",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 442,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 178452,
            "range": "± 6788",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 958600,
            "range": "± 35138",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1146249,
            "range": "± 147459",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1167880611,
            "range": "± 46245810",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1084102887,
            "range": "± 51203319",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10082491631,
            "range": "± 193173731",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9515192096,
            "range": "± 196858605",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 282453234481,
            "range": "± 753894322",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 283945922167,
            "range": "± 1282302333",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798219876678,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13322010,
            "range": "± 232544",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38923900,
            "range": "± 595737",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64233669,
            "range": "± 3223565",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 178909209,
            "range": "± 3979818",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 794139425,
            "range": "± 12985686",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274489972,
            "range": "± 3518828",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1504186,
            "range": "± 55120",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 432308426,
            "range": "± 12070181",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 103124,
            "range": "± 4478",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7881,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8558,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 89317,
            "range": "± 1274",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2323524,
            "range": "± 23406",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7227971,
            "range": "± 60553",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12089851306,
            "range": "± 308169835",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39869829,
            "range": "± 2212920",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15517295,
            "range": "± 177852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 245319,
            "range": "± 15939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 43249936,
            "range": "± 1684049",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15983369,
            "range": "± 235513",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 208481,
            "range": "± 6899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 29026941,
            "range": "± 1711933",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12657,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 377,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 437,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1040198,
            "range": "± 10010",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 133923240,
            "range": "± 1757712",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 314008,
            "range": "± 14129",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 144021,
            "range": "± 26107",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14273,
            "range": "± 301",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 312205,
            "range": "± 12600",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 155029,
            "range": "± 2885",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14264,
            "range": "± 567",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 216513,
            "range": "± 14547",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12758,
            "range": "± 972",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 174441,
            "range": "± 5015",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 910518,
            "range": "± 174166",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1021275,
            "range": "± 37544",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1052677564,
            "range": "± 43123248",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1045593601,
            "range": "± 43276610",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9425159741,
            "range": "± 191312595",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9956805463,
            "range": "± 158231279",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 285269876848,
            "range": "± 4429897992",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 304489194043,
            "range": "± 2374296812",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798304839258,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8991816,
            "range": "± 133725",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 24498207,
            "range": "± 407016",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42001634,
            "range": "± 3196051",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 110485717,
            "range": "± 9723066",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 568275879,
            "range": "± 2956852",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 187397233,
            "range": "± 5569637",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 499396,
            "range": "± 9643",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316947209,
            "range": "± 4867514",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 81496,
            "range": "± 440",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6506,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6850,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 60801,
            "range": "± 1802",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2081112,
            "range": "± 44621",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5907790,
            "range": "± 62076",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7561318883,
            "range": "± 656917852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24322446,
            "range": "± 1418436",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8544891,
            "range": "± 21103",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 157553,
            "range": "± 2429",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 24088270,
            "range": "± 118192",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8908845,
            "range": "± 604480",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 156836,
            "range": "± 767",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14880973,
            "range": "± 24788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10270,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 249,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 250,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 681623,
            "range": "± 2415",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 90324948,
            "range": "± 4735011",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 173647,
            "range": "± 7555",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 93392,
            "range": "± 1506",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 10990,
            "range": "± 649",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 192996,
            "range": "± 14591",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 113132,
            "range": "± 2547",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11120,
            "range": "± 781",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 122662,
            "range": "± 5068",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10120,
            "range": "± 1314",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 336,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 295,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 131809,
            "range": "± 6629",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 631794,
            "range": "± 64622",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 731948,
            "range": "± 58556",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 785365342,
            "range": "± 27181254",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 772703176,
            "range": "± 31982030",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 6976516881,
            "range": "± 517345524",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 6842333895,
            "range": "± 277995234",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 365015536727,
            "range": "± 3741767142",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 361981693092,
            "range": "± 1197940145",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798391843382,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14128796,
            "range": "± 760202",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40517036,
            "range": "± 721966",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67681114,
            "range": "± 1632228",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 188244061,
            "range": "± 4743181",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 731487730,
            "range": "± 11857186",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 273135706,
            "range": "± 3095720",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1279535,
            "range": "± 95913",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 406824356,
            "range": "± 10921304",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 109760,
            "range": "± 5391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7858,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8491,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 94514,
            "range": "± 1640",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2356354,
            "range": "± 25375",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7935523,
            "range": "± 133248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11244352304,
            "range": "± 316391942",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38968628,
            "range": "± 376065",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15003349,
            "range": "± 83353",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 197847,
            "range": "± 4017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38993074,
            "range": "± 266155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15362738,
            "range": "± 76753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 199806,
            "range": "± 4667",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27918100,
            "range": "± 1348781",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12562,
            "range": "± 574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 440,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 993409,
            "range": "± 6016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 130422250,
            "range": "± 724837",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 315167,
            "range": "± 8789",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 138456,
            "range": "± 2738",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14251,
            "range": "± 468",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 309831,
            "range": "± 11422",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 152933,
            "range": "± 2414",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14256,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 220490,
            "range": "± 13021",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12655,
            "range": "± 322",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 375,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 178608,
            "range": "± 5566",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 958170,
            "range": "± 31005",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1105905,
            "range": "± 219106",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1051312747,
            "range": "± 44601341",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143919191,
            "range": "± 42145753",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9513663200,
            "range": "± 193320172",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9886314670,
            "range": "± 196226016",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 310202542842,
            "range": "± 1121402719",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 300634806934,
            "range": "± 1901374927",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798489559858,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13307190,
            "range": "± 2276084",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38546278,
            "range": "± 523609",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63635421,
            "range": "± 1473663",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 179334746,
            "range": "± 6091270",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 833108971,
            "range": "± 66599852",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 312231381,
            "range": "± 2972001",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1292903,
            "range": "± 76578",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 526510136,
            "range": "± 15435948",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 107718,
            "range": "± 2953",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6866,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7557,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 89394,
            "range": "± 1357",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2318355,
            "range": "± 23044",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7259374,
            "range": "± 79734",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11092522396,
            "range": "± 554767571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36550576,
            "range": "± 713470",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13785595,
            "range": "± 102421",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 220211,
            "range": "± 8897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36471872,
            "range": "± 203281",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14133972,
            "range": "± 71553",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 201519,
            "range": "± 3264",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21199034,
            "range": "± 771619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12450,
            "range": "± 439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 434,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1005218,
            "range": "± 6988",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 129815472,
            "range": "± 724072",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 282346,
            "range": "± 4894",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 128966,
            "range": "± 1703",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14263,
            "range": "± 1027",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 281173,
            "range": "± 5205",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 143912,
            "range": "± 3068",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14216,
            "range": "± 331",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189722,
            "range": "± 5806",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12799,
            "range": "± 739",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 490,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 177766,
            "range": "± 7227",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 916255,
            "range": "± 88336",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1050771,
            "range": "± 192438",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1199036307,
            "range": "± 40628785",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1038793725,
            "range": "± 42169397",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10314472585,
            "range": "± 191145616",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9322009197,
            "range": "± 188587085",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 283037557036,
            "range": "± 2119315882",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 282129227591,
            "range": "± 1538729973",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798572198334,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15061859,
            "range": "± 916606",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44160648,
            "range": "± 1092951",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73028401,
            "range": "± 1818132",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 204835579,
            "range": "± 7001452",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 826509216,
            "range": "± 9040401",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 341288146,
            "range": "± 6242467",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1510948,
            "range": "± 20666",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 439310327,
            "range": "± 2868805",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 104834,
            "range": "± 1099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 8316,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 9308,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 92753,
            "range": "± 1965",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2885367,
            "range": "± 90102",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 9482341,
            "range": "± 163046",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13241708334,
            "range": "± 1736525309",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37426348,
            "range": "± 301495",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15458350,
            "range": "± 317919",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 390948,
            "range": "± 31619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37727045,
            "range": "± 65720",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15840538,
            "range": "± 157419",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 359816,
            "range": "± 32166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20564325,
            "range": "± 1102445",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12590,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 476,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 556,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1167715,
            "range": "± 4477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 165230495,
            "range": "± 3237240",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 277691,
            "range": "± 5734",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 169633,
            "range": "± 7831",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 13994,
            "range": "± 639",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 274483,
            "range": "± 5502",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 195164,
            "range": "± 4312",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14047,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 175296,
            "range": "± 4916",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12356,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 476,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 552,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 223878,
            "range": "± 18786",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 1138224,
            "range": "± 73402",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1221193,
            "range": "± 72710",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1579796774,
            "range": "± 39299049",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1569712208,
            "range": "± 40672691",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12971770124,
            "range": "± 189369203",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12689996667,
            "range": "± 292719668",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 379695980149,
            "range": "± 4095686150",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 377429066037,
            "range": "± 4631925094",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798648169462,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8220476,
            "range": "± 237662",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 24967032,
            "range": "± 745362",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39901802,
            "range": "± 841208",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 113123738,
            "range": "± 3980664",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 420757396,
            "range": "± 11031683",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 166102996,
            "range": "± 2910397",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1289553,
            "range": "± 69745",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 243672560,
            "range": "± 3219570",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 61102,
            "range": "± 1432",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3201,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3484,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 45785,
            "range": "± 993",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1608203,
            "range": "± 84267",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 3963552,
            "range": "± 54864",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 6769651275,
            "range": "± 149376931",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20728645,
            "range": "± 720079",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7564937,
            "range": "± 95671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 130889,
            "range": "± 3416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22869844,
            "range": "± 955913",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7775427,
            "range": "± 63865",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 146679,
            "range": "± 14051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13751676,
            "range": "± 672827",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 8502,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 209,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 212,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 586831,
            "range": "± 5559",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 76282421,
            "range": "± 747171",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 157736,
            "range": "± 5840",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 78194,
            "range": "± 1375",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 9664,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 157327,
            "range": "± 6931",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 87238,
            "range": "± 1894",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 9442,
            "range": "± 320",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 118960,
            "range": "± 5357",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 8648,
            "range": "± 262",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 212,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 219,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 109488,
            "range": "± 3829",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 539518,
            "range": "± 25671",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 632981,
            "range": "± 46681",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 679339747,
            "range": "± 6977989",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 594641076,
            "range": "± 15000784",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5592625235,
            "range": "± 101826009",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5080010452,
            "range": "± 64669319",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 154175894521,
            "range": "± 3788692718",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 135666869415,
            "range": "± 2096390323",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798739826570,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13941536,
            "range": "± 230703",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41340007,
            "range": "± 894850",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66915976,
            "range": "± 2004414",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190532623,
            "range": "± 4120395",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 839092331,
            "range": "± 2592515",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 279510175,
            "range": "± 3552594",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1465262,
            "range": "± 34886",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 488466983,
            "range": "± 6264772",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 103734,
            "range": "± 1667",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7884,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8568,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 91007,
            "range": "± 579",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2321303,
            "range": "± 21099",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7483590,
            "range": "± 111004",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12490001217,
            "range": "± 248764953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42978140,
            "range": "± 983108",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15668767,
            "range": "± 144845",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 231922,
            "range": "± 8639",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39238248,
            "range": "± 1819604",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16275455,
            "range": "± 1780803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 231329,
            "range": "± 8995",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27200733,
            "range": "± 1775617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12830,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 382,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 440,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1053290,
            "range": "± 7901",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 139216468,
            "range": "± 1902237",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 284471,
            "range": "± 22245",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 129528,
            "range": "± 3762",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14326,
            "range": "± 779",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 279258,
            "range": "± 6696",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 144132,
            "range": "± 5375",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14320,
            "range": "± 699",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194955,
            "range": "± 19419",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12705,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 384,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 178065,
            "range": "± 7032",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 932087,
            "range": "± 100034",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1013379,
            "range": "± 57236",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1172057858,
            "range": "± 43377180",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1156365733,
            "range": "± 45838235",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10070678914,
            "range": "± 191530532",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9971113066,
            "range": "± 157993186",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 276919396058,
            "range": "± 925580105",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 273402305621,
            "range": "± 628552564",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798826856179,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10276929,
            "range": "± 431512",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31107457,
            "range": "± 564475",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49446940,
            "range": "± 647896",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142698751,
            "range": "± 2940929",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 660210251,
            "range": "± 2528323",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 235811549,
            "range": "± 1956786",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1301654,
            "range": "± 30229",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 357937148,
            "range": "± 2316594",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 74901,
            "range": "± 1082",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6136,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6700,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 68305,
            "range": "± 1559",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1828000,
            "range": "± 23713",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 5325420,
            "range": "± 155278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8784910242,
            "range": "± 133439729",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30176962,
            "range": "± 109205",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11088151,
            "range": "± 84541",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 159348,
            "range": "± 9747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29950818,
            "range": "± 221808",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11465410,
            "range": "± 45988",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 160672,
            "range": "± 12126",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17347569,
            "range": "± 161400",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 10341,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 802728,
            "range": "± 6786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 100075294,
            "range": "± 731869",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 221788,
            "range": "± 2958",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 105500,
            "range": "± 2101",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 11783,
            "range": "± 339",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 221232,
            "range": "± 3663",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 118816,
            "range": "± 7645",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 11833,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 150603,
            "range": "± 3386",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 10592,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 351,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 141178,
            "range": "± 4742",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 705785,
            "range": "± 29619",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 830314,
            "range": "± 34347",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 878809693,
            "range": "± 9880278",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 876573138,
            "range": "± 8962016",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7884686104,
            "range": "± 39642065",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8346160294,
            "range": "± 249451498",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 245732090385,
            "range": "± 3976997001",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 256067998296,
            "range": "± 3267988180",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "41898282+github-actions[bot]@users.noreply.github.com"
          },
          "id": "6b4e4baaf40655247960fb6588c164d1c137ac98",
          "message": "bench(criterion): record v0.31.0 results [skip ci]",
          "timestamp": "2026-12-13T09:59:10Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/6b4e4baaf40655247960fb6588c164d1c137ac98"
        },
        "date": 1798909641779,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13881296,
            "range": "± 525670",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41201617,
            "range": "± 612808",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65979875,
            "range": "± 1512985",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192161468,
            "range": "± 4468806",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 910525390,
            "range": "± 15781932",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 323531005,
            "range": "± 3240135",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1754131,
            "range": "± 36061",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 556631005,
            "range": "± 28727489",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 101662,
            "range": "± 1690",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7875,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8555,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 93255,
            "range": "± 1523",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2356584,
            "range": "± 122401",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 7983799,
            "range": "± 115875",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11510010149,
            "range": "± 798814123",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43526673,
            "range": "± 773760",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15142878,
            "range": "± 180744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 248327,
            "range": "± 12705",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 41242437,
            "range": "± 5822997",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15449035,
            "range": "± 85612",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 246969,
            "range": "± 6346",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26122489,
            "range": "± 2101671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 12367,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 449,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 500,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1000143,
            "range": "± 11605",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 131625454,
            "range": "± 8638266",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 279294,
            "range": "± 5246",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 129998,
            "range": "± 4086",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 14281,
            "range": "± 438",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 277593,
            "range": "± 9461",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 146045,
            "range": "± 3819",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 14299,
            "range": "± 422",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190260,
            "range": "± 4823",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 12717,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 381,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 177818,
            "range": "± 6646",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 933755,
            "range": "± 140814",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1010778,
            "range": "± 52216",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1227694574,
            "range": "± 40474743",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1139593632,
            "range": "± 37959463",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10344222405,
            "range": "± 165597535",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9887017658,
            "range": "± 163959234",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 278342326339,
            "range": "± 1056950076",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 272489709192,
            "range": "± 1595240232",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}