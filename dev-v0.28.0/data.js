window.BENCHMARK_DATA = {
  "lastUpdate": 1798047151938,
  "repoUrl": "https://github.com/tuned-org-uk/arrowspace-benches",
  "entries": {
    "Benchmark": [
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
          "id": "63641baeae247938667babf41b919172574139ab",
          "message": "ci: matrix adds v0.28.0 pin, drops v0.26.12; arrowspace req floored to >=0.26.14",
          "timestamp": "2026-09-04T15:45:47+01:00",
          "tree_id": "5fbb98c49dd698574dcac21dd716761d223d6718",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/63641baeae247938667babf41b919172574139ab"
        },
        "date": 1788545454405,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14981785,
            "range": "± 801146",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43082132,
            "range": "± 561048",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73033592,
            "range": "± 2774418",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194305391,
            "range": "± 3214922",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 781713369301,
            "range": "± 14657561451",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 792416559,
            "range": "± 596011",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 280802605,
            "range": "± 751427",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2523318,
            "range": "± 64774",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 413801911,
            "range": "± 828344",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1706340,
            "range": "± 15253",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4618,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5327,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 146747230,
            "range": "± 234654",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 202727438810,
            "range": "± 82932566",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13216683600,
            "range": "± 122605267",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39134716,
            "range": "± 25226",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15038241,
            "range": "± 79998",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 193605,
            "range": "± 1494",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39199119,
            "range": "± 26107",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15380595,
            "range": "± 33556",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 193827,
            "range": "± 2398",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22049457,
            "range": "± 21807",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 84562,
            "range": "± 655",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 398,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 470,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1081908,
            "range": "± 22026",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1238362783,
            "range": "± 3258841",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 351663,
            "range": "± 13554",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 231905,
            "range": "± 4133",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89742,
            "range": "± 2747",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352530,
            "range": "± 14068",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 252009,
            "range": "± 13852",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 91076,
            "range": "± 4530",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 263323,
            "range": "± 14585",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91754,
            "range": "± 4756",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 402,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 469,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 325782,
            "range": "± 9069",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7986751,
            "range": "± 302121",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1215311,
            "range": "± 102391",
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
          "id": "0dd514dfd9bb14003f4c27f26b0b0cc98d00562c",
          "message": "bench(criterion): record v0.28.0 results [skip ci]",
          "timestamp": "2026-09-04T18:04:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/0dd514dfd9bb14003f4c27f26b0b0cc98d00562c"
        },
        "date": 1788618871407,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14925162,
            "range": "± 154631",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43094810,
            "range": "± 389952",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72922670,
            "range": "± 1031101",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193781201,
            "range": "± 3656838",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 780587073916,
            "range": "± 1536647080",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 798834374,
            "range": "± 5484204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 290021419,
            "range": "± 5196132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2869737,
            "range": "± 124627",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 414662177,
            "range": "± 2833296",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1692683,
            "range": "± 6061",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4560,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5271,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 147329317,
            "range": "± 791447",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 201557018661,
            "range": "± 79097324",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13146820692,
            "range": "± 57687095",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39269843,
            "range": "± 149391",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14559053,
            "range": "± 32584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 254851,
            "range": "± 15736",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39318934,
            "range": "± 44282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14903142,
            "range": "± 142540",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 235272,
            "range": "± 3806",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22174048,
            "range": "± 135832",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88259,
            "range": "± 800",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 455,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 530,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 993462,
            "range": "± 5052",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1245679603,
            "range": "± 6447091",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 343887,
            "range": "± 10440",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 229892,
            "range": "± 3332",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90881,
            "range": "± 465",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 343662,
            "range": "± 9890",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 249292,
            "range": "± 2362",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 90969,
            "range": "± 3246",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 257342,
            "range": "± 9513",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 89146,
            "range": "± 1223",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 463,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 533,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 323311,
            "range": "± 8121",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8010120,
            "range": "± 115148",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1045341,
            "range": "± 43859",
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
          "id": "0dd514dfd9bb14003f4c27f26b0b0cc98d00562c",
          "message": "bench(criterion): record v0.28.0 results [skip ci]",
          "timestamp": "2026-09-04T18:04:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/0dd514dfd9bb14003f4c27f26b0b0cc98d00562c"
        },
        "date": 1788706464809,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15315763,
            "range": "± 798412",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44487960,
            "range": "± 611502",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 75339252,
            "range": "± 1363596",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 202519246,
            "range": "± 4810405",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 763324880688,
            "range": "± 2299653757",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 740061893,
            "range": "± 1554950",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272151642,
            "range": "± 1024940",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2924515,
            "range": "± 67316",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 390556767,
            "range": "± 17966532",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1680588,
            "range": "± 8090",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3576,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4245,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 173144549,
            "range": "± 2225307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 201764604051,
            "range": "± 222095744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14906550444,
            "range": "± 286856944",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38195105,
            "range": "± 559762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14280959,
            "range": "± 33935",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 280835,
            "range": "± 6503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37981815,
            "range": "± 231468",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14361820,
            "range": "± 101140",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 284145,
            "range": "± 7819",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22837662,
            "range": "± 456457",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 92385,
            "range": "± 553",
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
            "value": 430,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1120788,
            "range": "± 21260",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1448936914,
            "range": "± 6817377",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 339067,
            "range": "± 14930",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 237873,
            "range": "± 7470",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97025,
            "range": "± 1945",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 339194,
            "range": "± 13213",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 253360,
            "range": "± 3930",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97787,
            "range": "± 2474",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 252051,
            "range": "± 17503",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91984,
            "range": "± 2631",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 467,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 506,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 340537,
            "range": "± 9653",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8870106,
            "range": "± 203536",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1083098,
            "range": "± 35863",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1788799499520,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14997119,
            "range": "± 799562",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43288499,
            "range": "± 748969",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73258802,
            "range": "± 1271928",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 195615690,
            "range": "± 3063829",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 771474389064,
            "range": "± 1035865687",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 797520844,
            "range": "± 979695",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 284981286,
            "range": "± 1109403",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2640995,
            "range": "± 59653",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 421389586,
            "range": "± 862496",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1705901,
            "range": "± 6748",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3732,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4437,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 168343917,
            "range": "± 323408",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 209007563833,
            "range": "± 1405499677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13705994246,
            "range": "± 38610594",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39233536,
            "range": "± 123270",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14722776,
            "range": "± 17690",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 189515,
            "range": "± 1846",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39184220,
            "range": "± 141811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15004238,
            "range": "± 22392",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 187767,
            "range": "± 3404",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22022562,
            "range": "± 113133",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88486,
            "range": "± 841",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 383,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 458,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1102764,
            "range": "± 19862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1246050547,
            "range": "± 8837917",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 351399,
            "range": "± 10212",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 226492,
            "range": "± 1800",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89614,
            "range": "± 1492",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352176,
            "range": "± 10324",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245233,
            "range": "± 2648",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88101,
            "range": "± 1473",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 256977,
            "range": "± 10081",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88230,
            "range": "± 1384",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 463,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 534,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 328658,
            "range": "± 10248",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7973646,
            "range": "± 77173",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1041234,
            "range": "± 42304",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1788881193318,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14506625,
            "range": "± 861583",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41786915,
            "range": "± 551565",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 69599473,
            "range": "± 1722195",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189063776,
            "range": "± 3666188",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 750459771974,
            "range": "± 1661737578",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 605977098,
            "range": "± 2727807",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 231899620,
            "range": "± 2430907",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3049965,
            "range": "± 13352",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 324036710,
            "range": "± 8560176",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1950079,
            "range": "± 7045",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3057,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3781,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 160793045,
            "range": "± 1695337",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 240573863190,
            "range": "± 805080051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13318957668,
            "range": "± 72250506",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29641938,
            "range": "± 553960",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11956290,
            "range": "± 142899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 205076,
            "range": "± 8547",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29846867,
            "range": "± 185900",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12105604,
            "range": "± 67354",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 209191,
            "range": "± 9331",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18038502,
            "range": "± 1305209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86658,
            "range": "± 1306",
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
            "value": 352,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1050245,
            "range": "± 8772",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1522832273,
            "range": "± 14823455",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 290642,
            "range": "± 7591",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 217131,
            "range": "± 4416",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88928,
            "range": "± 1121",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 293704,
            "range": "± 5653",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 232654,
            "range": "± 3143",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88808,
            "range": "± 2109",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 239607,
            "range": "± 7179",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87731,
            "range": "± 2993",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 452,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 483,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 384666,
            "range": "± 12679",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9798760,
            "range": "± 157728",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1083869,
            "range": "± 51261",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1788967501918,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15246729,
            "range": "± 915739",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44035468,
            "range": "± 795863",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74536524,
            "range": "± 1501467",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199004771,
            "range": "± 3316855",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 724282820806,
            "range": "± 2395380740",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 740882126,
            "range": "± 8189042",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272196078,
            "range": "± 2043704",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2983613,
            "range": "± 79563",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 383044932,
            "range": "± 7837829",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1697996,
            "range": "± 14391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4355,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5029,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141355595,
            "range": "± 316123",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 200424433361,
            "range": "± 176609159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14946047234,
            "range": "± 555256620",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37926790,
            "range": "± 157571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14593589,
            "range": "± 62759",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 447515,
            "range": "± 44039",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37923352,
            "range": "± 157527",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14841167,
            "range": "± 65936",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 461172,
            "range": "± 58982",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21871033,
            "range": "± 166260",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94881,
            "range": "± 1501",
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
            "value": 447,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1133380,
            "range": "± 22733",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1458758909,
            "range": "± 5028739",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 374665,
            "range": "± 14744",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 238814,
            "range": "± 8470",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97474,
            "range": "± 3952",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 377530,
            "range": "± 20797",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 255915,
            "range": "± 12548",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 99111,
            "range": "± 3904",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 276900,
            "range": "± 15820",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 94598,
            "range": "± 5381",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 506,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 344547,
            "range": "± 17607",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8936249,
            "range": "± 321458",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1137848,
            "range": "± 101463",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789053549280,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15205611,
            "range": "± 932800",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44010732,
            "range": "± 683221",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74823527,
            "range": "± 1500189",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198824879,
            "range": "± 3530692",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 724310364016,
            "range": "± 3937666703",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 742388364,
            "range": "± 6219073",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268312793,
            "range": "± 880538",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3220762,
            "range": "± 180708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 384897482,
            "range": "± 9567843",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1695155,
            "range": "± 5292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4252,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4937,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 145602373,
            "range": "± 7644152",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 199899794065,
            "range": "± 73202955",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14915762768,
            "range": "± 328723466",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42309534,
            "range": "± 1999068",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15158562,
            "range": "± 274223",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 256448,
            "range": "± 20584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38237889,
            "range": "± 1972780",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15708313,
            "range": "± 206417",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 201725,
            "range": "± 16539",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24910836,
            "range": "± 2153305",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94293,
            "range": "± 921",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 364,
            "range": "± 0",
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
            "value": 1124510,
            "range": "± 19074",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1454505739,
            "range": "± 3782080",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 360895,
            "range": "± 35230",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 237571,
            "range": "± 3377",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97973,
            "range": "± 2411",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352084,
            "range": "± 13332",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 253796,
            "range": "± 3383",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 98224,
            "range": "± 2463",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248557,
            "range": "± 10283",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 93653,
            "range": "± 2334",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 437,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 503,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 340796,
            "range": "± 9570",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8888624,
            "range": "± 201763",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1076509,
            "range": "± 51055",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789139876318,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15313903,
            "range": "± 944622",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44147878,
            "range": "± 830161",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74655368,
            "range": "± 1458191",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201451379,
            "range": "± 4597031",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 727438603529,
            "range": "± 2291421534",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 751392282,
            "range": "± 21370969",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271737053,
            "range": "± 1587241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2879338,
            "range": "± 93993",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 388004241,
            "range": "± 7089862",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1693187,
            "range": "± 3150",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4286,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4972,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141541269,
            "range": "± 1291862",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 201465895291,
            "range": "± 61756515",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14912887322,
            "range": "± 453744690",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37432000,
            "range": "± 441535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14510023,
            "range": "± 176013",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211455,
            "range": "± 4950",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37417137,
            "range": "± 22911",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14783466,
            "range": "± 274987",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 215839,
            "range": "± 5981",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21703472,
            "range": "± 52245",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94135,
            "range": "± 850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 361,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 433,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1113444,
            "range": "± 21545",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1458342612,
            "range": "± 11651839",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 348634,
            "range": "± 21453",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 233113,
            "range": "± 3329",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 98287,
            "range": "± 2092",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 348193,
            "range": "± 11179",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 253375,
            "range": "± 4093",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97637,
            "range": "± 2223",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248807,
            "range": "± 15096",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91573,
            "range": "± 1948",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 523,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 335963,
            "range": "± 9091",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8985675,
            "range": "± 200407",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1076707,
            "range": "± 81671",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789223351834,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12325192,
            "range": "± 144218",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 35491166,
            "range": "± 399989",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 58683737,
            "range": "± 1163518",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 160131201,
            "range": "± 3229148",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 650038062907,
            "range": "± 2998794768",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 515493679,
            "range": "± 2589977",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 187649138,
            "range": "± 1452023",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2057557,
            "range": "± 54506",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 273478128,
            "range": "± 7355789",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1673874,
            "range": "± 23261",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3167,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3178,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 139807800,
            "range": "± 961867",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 208420523084,
            "range": "± 2080406793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11605158050,
            "range": "± 268829814",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 25963617,
            "range": "± 135009",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9853242,
            "range": "± 97146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 174342,
            "range": "± 3119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25793911,
            "range": "± 135402",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10193634,
            "range": "± 34738",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 173925,
            "range": "± 4348",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15077557,
            "range": "± 58564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 74258,
            "range": "± 614",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 287,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 313,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 905797,
            "range": "± 8319",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1293445349,
            "range": "± 8972664",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 245928,
            "range": "± 6706",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 186172,
            "range": "± 2401",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 75263,
            "range": "± 2024",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 245641,
            "range": "± 5522",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 198876,
            "range": "± 2894",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 75432,
            "range": "± 1949",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 184092,
            "range": "± 5501",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 74238,
            "range": "± 1227",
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
            "value": 405,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 325755,
            "range": "± 11060",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8220043,
            "range": "± 140152",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 928521,
            "range": "± 54768",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789314490749,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15134630,
            "range": "± 138910",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43484032,
            "range": "± 1232605",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73554371,
            "range": "± 1605785",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 196823846,
            "range": "± 3042472",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 730566711112,
            "range": "± 1300331038",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 819603893,
            "range": "± 42737936",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 338227727,
            "range": "± 3290408",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2837020,
            "range": "± 142109",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 530256623,
            "range": "± 49407859",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1708207,
            "range": "± 10545",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3735,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4380,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152354559,
            "range": "± 219359",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191287063609,
            "range": "± 117829824",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13935976655,
            "range": "± 108424067",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37680469,
            "range": "± 199232",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14254668,
            "range": "± 13904",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 224534,
            "range": "± 4381",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37734657,
            "range": "± 423760",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14347255,
            "range": "± 28185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 228500,
            "range": "± 5273",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21708168,
            "range": "± 581219",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 90616,
            "range": "± 594",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 368,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 441,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1034997,
            "range": "± 20427",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1374911375,
            "range": "± 6898218",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 351239,
            "range": "± 9685",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 229432,
            "range": "± 2858",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97615,
            "range": "± 1834",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 343883,
            "range": "± 9367",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 241828,
            "range": "± 3932",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 96963,
            "range": "± 1930",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 245910,
            "range": "± 9212",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92243,
            "range": "± 1815",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 501,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 341780,
            "range": "± 17873",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8863845,
            "range": "± 81815",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1063421,
            "range": "± 70140",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789405011991,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15113616,
            "range": "± 126603",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43592203,
            "range": "± 482306",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73942553,
            "range": "± 1412734",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 196967194,
            "range": "± 3636608",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 730402937271,
            "range": "± 1226887381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 811771653,
            "range": "± 290564",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 322427159,
            "range": "± 4602705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2523971,
            "range": "± 53028",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 463444343,
            "range": "± 154645",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1707514,
            "range": "± 9245",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3626,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4310,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 169027930,
            "range": "± 304825",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 190796938541,
            "range": "± 365828488",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13887673511,
            "range": "± 121754958",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37970858,
            "range": "± 124244",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14183376,
            "range": "± 54140",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 225473,
            "range": "± 6344",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37862502,
            "range": "± 157571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14313026,
            "range": "± 74427",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 219878,
            "range": "± 2876",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21799483,
            "range": "± 323181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91690,
            "range": "± 594",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 387,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 445,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1025249,
            "range": "± 20142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1404179845,
            "range": "± 2533806",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 348342,
            "range": "± 14745",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 225921,
            "range": "± 3232",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 98223,
            "range": "± 2973",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 348900,
            "range": "± 9314",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 247445,
            "range": "± 2631",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97777,
            "range": "± 2823",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 242740,
            "range": "± 8868",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92300,
            "range": "± 2190",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 438,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 502,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343503,
            "range": "± 11216",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8859784,
            "range": "± 134811",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1057641,
            "range": "± 45083",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789487108817,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14430595,
            "range": "± 246596",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41880774,
            "range": "± 574066",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66838199,
            "range": "± 1036302",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 184540932,
            "range": "± 3425351",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 705349022925,
            "range": "± 1502736612",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 575193518,
            "range": "± 854930",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 214340546,
            "range": "± 1236761",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2262934,
            "range": "± 28683",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 302556469,
            "range": "± 719731",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1795804,
            "range": "± 2209",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3406,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3655,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141924820,
            "range": "± 1337919",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 230301508912,
            "range": "± 201721070",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12197177787,
            "range": "± 44886461",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 27282755,
            "range": "± 46673",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10947802,
            "range": "± 20629",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 183172,
            "range": "± 1655",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 27327446,
            "range": "± 31949",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11232547,
            "range": "± 34072",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 182976,
            "range": "± 4423",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16976829,
            "range": "± 75186",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 81649,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 310,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 341,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 943029,
            "range": "± 7506",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1440692286,
            "range": "± 4746481",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 289307,
            "range": "± 8367",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 213139,
            "range": "± 1564",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 85957,
            "range": "± 1029",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 286158,
            "range": "± 6743",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 230761,
            "range": "± 3685",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85558,
            "range": "± 448",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 236859,
            "range": "± 6693",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83598,
            "range": "± 1004",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 467,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 355470,
            "range": "± 12206",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9354569,
            "range": "± 123585",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1028691,
            "range": "± 38746",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789573204936,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15359038,
            "range": "± 895114",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44424686,
            "range": "± 556475",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74834764,
            "range": "± 1458912",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198391693,
            "range": "± 3562904",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 728408788606,
            "range": "± 1432794368",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 790654463,
            "range": "± 16159022",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 275167362,
            "range": "± 1813747",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2915664,
            "range": "± 73132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 406848944,
            "range": "± 20474033",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1700236,
            "range": "± 8978",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3558,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4252,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152572299,
            "range": "± 415748",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 189514391804,
            "range": "± 78386025",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13968560748,
            "range": "± 119921241",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38375072,
            "range": "± 77434",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14247706,
            "range": "± 32356",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 214788,
            "range": "± 6279",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39132471,
            "range": "± 91900",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14384838,
            "range": "± 27232",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 221619,
            "range": "± 4675",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21946905,
            "range": "± 139144",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 92793,
            "range": "± 885",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 385,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 444,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1025388,
            "range": "± 7448",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1378188047,
            "range": "± 8338190",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 352637,
            "range": "± 10015",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 244900,
            "range": "± 3348",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97775,
            "range": "± 2386",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 354864,
            "range": "± 10131",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 261773,
            "range": "± 3430",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 98035,
            "range": "± 2281",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 265119,
            "range": "± 10909",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 94675,
            "range": "± 2593",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 506,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343981,
            "range": "± 11081",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8909375,
            "range": "± 230480",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1083258,
            "range": "± 54050",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789659694125,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15008445,
            "range": "± 437760",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42718268,
            "range": "± 1298491",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72901015,
            "range": "± 1343194",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190103544,
            "range": "± 3559024",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 736420197124,
            "range": "± 1042502581",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 782814909,
            "range": "± 19908145",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271933450,
            "range": "± 2183842",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3091698,
            "range": "± 94417",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 427768511,
            "range": "± 17853221",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1701189,
            "range": "± 16133",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3677,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4357,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 154016740,
            "range": "± 994884",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191910171097,
            "range": "± 95815672",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14080533002,
            "range": "± 503529717",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37770777,
            "range": "± 83952",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14614329,
            "range": "± 110940",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 337879,
            "range": "± 31273",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37784700,
            "range": "± 64345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14851092,
            "range": "± 41877",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 310130,
            "range": "± 21334",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21775073,
            "range": "± 42573",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 92410,
            "range": "± 1497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 392,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 462,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1033406,
            "range": "± 10977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1381461266,
            "range": "± 3152670",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 344707,
            "range": "± 20890",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 239024,
            "range": "± 5083",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97623,
            "range": "± 1924",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 346316,
            "range": "± 17951",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 258818,
            "range": "± 6220",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97634,
            "range": "± 2120",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 246495,
            "range": "± 10124",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92542,
            "range": "± 2310",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 388,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 344379,
            "range": "± 11305",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9321465,
            "range": "± 139838",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1039743,
            "range": "± 83463",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789744844691,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15057143,
            "range": "± 948497",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42940320,
            "range": "± 588866",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72155323,
            "range": "± 1363388",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190525846,
            "range": "± 3691286",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 737953860591,
            "range": "± 1019251546",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 736765400,
            "range": "± 14467778",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 276083943,
            "range": "± 754562",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2875203,
            "range": "± 59309",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 384748032,
            "range": "± 12306983",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1705599,
            "range": "± 7914",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3719,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4363,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152640518,
            "range": "± 3461206",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 192195757993,
            "range": "± 90005865",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13619564934,
            "range": "± 57215250",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38564591,
            "range": "± 1938528",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14806978,
            "range": "± 98438",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 285052,
            "range": "± 6020",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37678699,
            "range": "± 398502",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14982272,
            "range": "± 73836",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 285161,
            "range": "± 7428",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21634388,
            "range": "± 1275343",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91463,
            "range": "± 775",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 397,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 467,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1022140,
            "range": "± 16592",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1389372921,
            "range": "± 23811355",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 338020,
            "range": "± 13222",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228238,
            "range": "± 4016",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95720,
            "range": "± 2517",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 338656,
            "range": "± 17135",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 249097,
            "range": "± 10968",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97015,
            "range": "± 2400",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 247939,
            "range": "± 13993",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92134,
            "range": "± 2161",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 389,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 450,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 338709,
            "range": "± 13182",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9220381,
            "range": "± 187501",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1006574,
            "range": "± 39191",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789830350077,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14957117,
            "range": "± 933395",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42702390,
            "range": "± 528273",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72394848,
            "range": "± 1379856",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189670418,
            "range": "± 4619617",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 752777097072,
            "range": "± 2379902735",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 819280425,
            "range": "± 634759",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 312375370,
            "range": "± 2642154",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2494439,
            "range": "± 23428",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 460262933,
            "range": "± 1470391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1685574,
            "range": "± 10803",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4301,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4940,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 133239956,
            "range": "± 288739",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 189215737387,
            "range": "± 64196421",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13949023177,
            "range": "± 33732721",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37564033,
            "range": "± 302530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14253945,
            "range": "± 13716",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 183240,
            "range": "± 3251",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37452889,
            "range": "± 614198",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14359180,
            "range": "± 22553",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 187024,
            "range": "± 3826",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22701122,
            "range": "± 644006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 90885,
            "range": "± 605",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 370,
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
            "value": 1024838,
            "range": "± 14912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1377203464,
            "range": "± 2165364",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 330286,
            "range": "± 18301",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 225677,
            "range": "± 3768",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 96699,
            "range": "± 1958",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 328419,
            "range": "± 8942",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 243517,
            "range": "± 5222",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 96619,
            "range": "± 2080",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 238476,
            "range": "± 14911",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92274,
            "range": "± 1958",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 385,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 449,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343002,
            "range": "± 15040",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9196352,
            "range": "± 109814",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1016377,
            "range": "± 41235",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1789914443715,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10791518,
            "range": "± 218008",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27962517,
            "range": "± 792384",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48656539,
            "range": "± 3287872",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 120117737,
            "range": "± 5086220",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 506542399771,
            "range": "± 2832078218",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 537251506,
            "range": "± 11403126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 177979535,
            "range": "± 2819515",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1763441,
            "range": "± 36362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 288679209,
            "range": "± 4252824",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1314236,
            "range": "± 40362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3541,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3819,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 99797165,
            "range": "± 1077333",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 167364431255,
            "range": "± 1297942718",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8672533441,
            "range": "± 255520923",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24805452,
            "range": "± 527158",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9321066,
            "range": "± 283625",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 179177,
            "range": "± 4578",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 24428069,
            "range": "± 734729",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9317315,
            "range": "± 110748",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 177474,
            "range": "± 3584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13832707,
            "range": "± 873439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62006,
            "range": "± 1516",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 247,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 263,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 702650,
            "range": "± 29319",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1033339888,
            "range": "± 3137243",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 227615,
            "range": "± 12024",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 173571,
            "range": "± 4435",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65546,
            "range": "± 4239",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 221410,
            "range": "± 10950",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 186443,
            "range": "± 6671",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65616,
            "range": "± 2424",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 177447,
            "range": "± 10587",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 69642,
            "range": "± 4077",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 244,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 264,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 263774,
            "range": "± 12813",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6700730,
            "range": "± 78731",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 711221,
            "range": "± 51893",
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
          "id": "ee1fc16fef25c6acf2ce93fe714e09d9192033be",
          "message": "bench(criterion): record v0.28.1 results [skip ci]",
          "timestamp": "2026-09-07T16:39:55Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee1fc16fef25c6acf2ce93fe714e09d9192033be"
        },
        "date": 1790009518232,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13590303,
            "range": "± 381806",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38183362,
            "range": "± 1183534",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60980742,
            "range": "± 2186142",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 163275942,
            "range": "± 7163494",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 682860255324,
            "range": "± 10881219386",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 604993301,
            "range": "± 6754102",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 219647273,
            "range": "± 2706711",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2616335,
            "range": "± 109375",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 308912907,
            "range": "± 10422711",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1849972,
            "range": "± 26037",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3276,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3545,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 144091660,
            "range": "± 2410772",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 217643541784,
            "range": "± 6890067021",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11968558298,
            "range": "± 253467825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28709751,
            "range": "± 473423",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10495603,
            "range": "± 293897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 189403,
            "range": "± 3492",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29068618,
            "range": "± 640375",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10885791,
            "range": "± 219249",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 191791,
            "range": "± 3226",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16527565,
            "range": "± 163448",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78813,
            "range": "± 1080",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 297,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 316,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 929375,
            "range": "± 14914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1392414438,
            "range": "± 59357244",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 281073,
            "range": "± 7767",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 204894,
            "range": "± 4354",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82472,
            "range": "± 2838",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 274713,
            "range": "± 9465",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 219222,
            "range": "± 5202",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 81068,
            "range": "± 2845",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 205874,
            "range": "± 6721",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79312,
            "range": "± 2154",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 308,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 333,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 346033,
            "range": "± 25977",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8692477,
            "range": "± 404757",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 842828,
            "range": "± 74279",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790087660297,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8811222,
            "range": "± 138676",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26887145,
            "range": "± 810421",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 43216300,
            "range": "± 1252590",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 121034851,
            "range": "± 3246621",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 468666641387,
            "range": "± 4935901380",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 388334582,
            "range": "± 14172986",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 146793821,
            "range": "± 2637486",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2033559,
            "range": "± 198050",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 211144554,
            "range": "± 1915481",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1069245,
            "range": "± 27894",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1888,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2189,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 85417946,
            "range": "± 1180454",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 133107903718,
            "range": "± 3067576798",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8310495058,
            "range": "± 204587923",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21357831,
            "range": "± 535362",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7746562,
            "range": "± 168253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 96379,
            "range": "± 1184",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22304768,
            "range": "± 752028",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8008914,
            "range": "± 86521",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 97240,
            "range": "± 1962",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12971679,
            "range": "± 548870",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 50071,
            "range": "± 2584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 229,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 245,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 585424,
            "range": "± 8560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 805331618,
            "range": "± 11487428",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 192047,
            "range": "± 4745",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 119765,
            "range": "± 2043",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50875,
            "range": "± 855",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 189090,
            "range": "± 4379",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 134486,
            "range": "± 8086",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50246,
            "range": "± 1239",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 141886,
            "range": "± 4828",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50077,
            "range": "± 1155",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 214,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 237,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 196334,
            "range": "± 7475",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5242807,
            "range": "± 131478",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 579657,
            "range": "± 26178",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790178663964,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14976098,
            "range": "± 818323",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42861092,
            "range": "± 929689",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72635222,
            "range": "± 1292284",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190136921,
            "range": "± 3576018",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 733490207393,
            "range": "± 1305884155",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 781175068,
            "range": "± 17856743",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271392240,
            "range": "± 4447693",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3001164,
            "range": "± 140187",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 421886778,
            "range": "± 20458545",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1701157,
            "range": "± 10292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3716,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4437,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152370758,
            "range": "± 1012435",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191807442790,
            "range": "± 95656125",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14500492563,
            "range": "± 38360545",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38213240,
            "range": "± 92169",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14432521,
            "range": "± 121636",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 243632,
            "range": "± 6802",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38127788,
            "range": "± 64825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14481373,
            "range": "± 24357",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 239285,
            "range": "± 5669",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22814770,
            "range": "± 820439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91078,
            "range": "± 997",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 362,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 433,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1020002,
            "range": "± 17039",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1388331829,
            "range": "± 14912098",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 340716,
            "range": "± 14160",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 222812,
            "range": "± 3826",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95372,
            "range": "± 1900",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 342152,
            "range": "± 9128",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 241008,
            "range": "± 6233",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 95439,
            "range": "± 1735",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 243445,
            "range": "± 10945",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 90628,
            "range": "± 1643",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 384,
            "range": "± 2",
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
            "value": 335606,
            "range": "± 9596",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9169599,
            "range": "± 103291",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1010610,
            "range": "± 78141",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790265046443,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14988792,
            "range": "± 327624",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42907105,
            "range": "± 606043",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72627764,
            "range": "± 1497717",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190552311,
            "range": "± 6668510",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 742732259567,
            "range": "± 1126154248",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 783996743,
            "range": "± 16836348",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268118588,
            "range": "± 671821",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3343500,
            "range": "± 149866",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 386731486,
            "range": "± 17838244",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1724344,
            "range": "± 12865",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3689,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4443,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 153325722,
            "range": "± 1627029",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191982583214,
            "range": "± 113525404",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12667068734,
            "range": "± 143708291",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38902054,
            "range": "± 429976",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14256415,
            "range": "± 65449",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 203107,
            "range": "± 10188",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38384458,
            "range": "± 91403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14419862,
            "range": "± 22904",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 205155,
            "range": "± 8607",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21985386,
            "range": "± 555203",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 90223,
            "range": "± 922",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 466,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 533,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 948917,
            "range": "± 9896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1339409587,
            "range": "± 4702226",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335073,
            "range": "± 15699",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 222179,
            "range": "± 3472",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95181,
            "range": "± 2196",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 347880,
            "range": "± 14706",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 246250,
            "range": "± 4580",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 95580,
            "range": "± 1984",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 262637,
            "range": "± 11951",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91751,
            "range": "± 2042",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 448,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 341566,
            "range": "± 19935",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9370454,
            "range": "± 90095",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1095778,
            "range": "± 69594",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790347545616,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9150014,
            "range": "± 139310",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27684900,
            "range": "± 894133",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44583590,
            "range": "± 1169652",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125112949,
            "range": "± 6446111",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 469528152896,
            "range": "± 7165989806",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 418359135,
            "range": "± 6451168",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 143958602,
            "range": "± 1932760",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1892000,
            "range": "± 82873",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 228127921,
            "range": "± 12641769",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1096289,
            "range": "± 8503",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1950,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2229,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 79736547,
            "range": "± 1464275",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 133465357674,
            "range": "± 3350947332",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8502905229,
            "range": "± 164278783",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21963023,
            "range": "± 369362",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8311356,
            "range": "± 61176",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 137229,
            "range": "± 9102",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22174650,
            "range": "± 304832",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8863342,
            "range": "± 29737",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 133802,
            "range": "± 19807",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13140372,
            "range": "± 878690",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 55743,
            "range": "± 1525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 231,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 250,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 597726,
            "range": "± 9432",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 867340964,
            "range": "± 9048821",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 190595,
            "range": "± 8524",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 130618,
            "range": "± 1991",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 53294,
            "range": "± 1648",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 199192,
            "range": "± 5073",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 143556,
            "range": "± 3063",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 55599,
            "range": "± 814",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 150330,
            "range": "± 5017",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 52867,
            "range": "± 5759",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 233,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 277,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 210909,
            "range": "± 6478",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5537552,
            "range": "± 106177",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 681858,
            "range": "± 48515",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790436173916,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15003084,
            "range": "± 883391",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42990293,
            "range": "± 403435",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72846348,
            "range": "± 1232772",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189934321,
            "range": "± 3937293",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 754190255028,
            "range": "± 1642963168",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 733657602,
            "range": "± 25669540",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 266735945,
            "range": "± 1033456",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2920830,
            "range": "± 97141",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 391404554,
            "range": "± 15820107",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1689389,
            "range": "± 9877",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4348,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5036,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 133434627,
            "range": "± 206399",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191576254365,
            "range": "± 229148308",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14076870200,
            "range": "± 32657732",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37573333,
            "range": "± 51308",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14360471,
            "range": "± 48120",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 286714,
            "range": "± 16557",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37609463,
            "range": "± 68374",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14450829,
            "range": "± 33930",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 300445,
            "range": "± 16131",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21607658,
            "range": "± 120249",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 92074,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 396,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 465,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1024727,
            "range": "± 17590",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1397713340,
            "range": "± 6472218",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 340313,
            "range": "± 11023",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 233213,
            "range": "± 2134",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 93256,
            "range": "± 1289",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 336675,
            "range": "± 13136",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 254975,
            "range": "± 2644",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 93156,
            "range": "± 1127",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 247111,
            "range": "± 12399",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 90495,
            "range": "± 1736",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 386,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 449,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 337802,
            "range": "± 8745",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9173233,
            "range": "± 110585",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1018238,
            "range": "± 56825",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790524250608,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11764561,
            "range": "± 874038",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33314441,
            "range": "± 563311",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 54271172,
            "range": "± 1147347",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 145546801,
            "range": "± 5207475",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 657436896252,
            "range": "± 6701891628",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 507950851,
            "range": "± 9866109",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 185844506,
            "range": "± 3279983",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2291920,
            "range": "± 67420",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 273056350,
            "range": "± 7929132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1621218,
            "range": "± 21863",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3527,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3942,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 97306917,
            "range": "± 1182264",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 205141783723,
            "range": "± 1318022253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10963971079,
            "range": "± 471749685",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26495256,
            "range": "± 3126535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9912916,
            "range": "± 66841",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 242573,
            "range": "± 3907",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26406024,
            "range": "± 294786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10254067,
            "range": "± 107996",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 242107,
            "range": "± 2827",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15248167,
            "range": "± 142428",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 75154,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 279,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 327,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 865682,
            "range": "± 9441",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1296605372,
            "range": "± 9679091",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 261936,
            "range": "± 9175",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 190073,
            "range": "± 4240",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 75363,
            "range": "± 2050",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 263669,
            "range": "± 7000",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 204650,
            "range": "± 4233",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 76606,
            "range": "± 2061",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 205319,
            "range": "± 5782",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 74805,
            "range": "± 1465",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 292,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 321,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 337179,
            "range": "± 13863",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8283017,
            "range": "± 205221",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 784803,
            "range": "± 46932",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790619998360,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14998661,
            "range": "± 827515",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43393169,
            "range": "± 657280",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73487136,
            "range": "± 1204834",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 196285504,
            "range": "± 5856670",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 760005608730,
            "range": "± 1424997112",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 793025748,
            "range": "± 3038927",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 279871481,
            "range": "± 3248969",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3019713,
            "range": "± 72519",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 413670265,
            "range": "± 1754812",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1689229,
            "range": "± 2042",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3689,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4428,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 161232290,
            "range": "± 5270204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 202435576768,
            "range": "± 124936682",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13326980665,
            "range": "± 168480013",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39293150,
            "range": "± 50035",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14922751,
            "range": "± 67502",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 215762,
            "range": "± 3130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39258588,
            "range": "± 49524",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15253269,
            "range": "± 175632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 212582,
            "range": "± 5067",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22041582,
            "range": "± 43192",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 81430,
            "range": "± 1377",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 385,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 459,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1056332,
            "range": "± 22867",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1235318350,
            "range": "± 1565530",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 343789,
            "range": "± 8207",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 220673,
            "range": "± 4630",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84083,
            "range": "± 1464",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 344012,
            "range": "± 6851",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 239270,
            "range": "± 5437",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85453,
            "range": "± 1263",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 246495,
            "range": "± 5906",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83965,
            "range": "± 2606",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 402,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 472,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 330350,
            "range": "± 10405",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7982467,
            "range": "± 78972",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1015806,
            "range": "± 32229",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790701632880,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15018330,
            "range": "± 819989",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42952173,
            "range": "± 453394",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73983213,
            "range": "± 1639052",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192935377,
            "range": "± 2537159",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 749455996114,
            "range": "± 1017768305",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 739898106,
            "range": "± 4855204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 269022951,
            "range": "± 3719058",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2473077,
            "range": "± 41333",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 382851275,
            "range": "± 14398366",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1699459,
            "range": "± 12307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3684,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4411,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152129907,
            "range": "± 547558",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 190084259810,
            "range": "± 81812232",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14162653556,
            "range": "± 76325215",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38963064,
            "range": "± 147500",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14634312,
            "range": "± 84730",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 205598,
            "range": "± 4434",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38991284,
            "range": "± 92006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14841061,
            "range": "± 25056",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 206024,
            "range": "± 3726",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21960783,
            "range": "± 365802",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91211,
            "range": "± 875",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 381,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 441,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1024579,
            "range": "± 7927",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1378987565,
            "range": "± 21918579",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 325609,
            "range": "± 12435",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 224485,
            "range": "± 3216",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95018,
            "range": "± 1912",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 327163,
            "range": "± 7982",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 242716,
            "range": "± 2443",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 95231,
            "range": "± 3252",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 234933,
            "range": "± 8990",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 89096,
            "range": "± 2342",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 386,
            "range": "± 4",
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
            "value": 343091,
            "range": "± 10556",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9161161,
            "range": "± 71557",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1014285,
            "range": "± 41955",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790786845567,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13979776,
            "range": "± 749013",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39902854,
            "range": "± 729417",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66187330,
            "range": "± 1245970",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 178423330,
            "range": "± 3004222",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 739424242535,
            "range": "± 3217167083",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 569953935,
            "range": "± 3856137",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 211254807,
            "range": "± 2351012",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2424167,
            "range": "± 41381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 303851081,
            "range": "± 770063",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1801625,
            "range": "± 5965",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3035,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3613,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 138651788,
            "range": "± 1865643",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 232883989194,
            "range": "± 1327850965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12858321102,
            "range": "± 155079643",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30375064,
            "range": "± 317337",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11481753,
            "range": "± 44505",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 213117,
            "range": "± 2036",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30579047,
            "range": "± 202872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11676576,
            "range": "± 68076",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 211073,
            "range": "± 3494",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20176029,
            "range": "± 134984",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 82382,
            "range": "± 607",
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
            "value": 365,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 979507,
            "range": "± 4353",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1485127687,
            "range": "± 4324068",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 278217,
            "range": "± 7787",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 207754,
            "range": "± 3513",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86027,
            "range": "± 1625",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 277659,
            "range": "± 5584",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 224796,
            "range": "± 3563",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86339,
            "range": "± 1326",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 223731,
            "range": "± 5124",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83292,
            "range": "± 2576",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 338,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 371,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 372651,
            "range": "± 12663",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9389664,
            "range": "± 144483",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 897600,
            "range": "± 59245",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790872985310,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11259464,
            "range": "± 558569",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29351555,
            "range": "± 1348623",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51713496,
            "range": "± 1085434",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126745529,
            "range": "± 6018113",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 524057619479,
            "range": "± 2362535680",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 583938698,
            "range": "± 6661689",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 203190118,
            "range": "± 1187942",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1810850,
            "range": "± 63799",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 372911142,
            "range": "± 5675425",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1321270,
            "range": "± 51856",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3025,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3336,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 110323648,
            "range": "± 5907146",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 167229007207,
            "range": "± 882673584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9199983521,
            "range": "± 306275298",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22659448,
            "range": "± 138922",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9186130,
            "range": "± 29833",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 168727,
            "range": "± 3414",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26018094,
            "range": "± 1558081",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9464749,
            "range": "± 24306",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 169404,
            "range": "± 3209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13978568,
            "range": "± 474288",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 61571,
            "range": "± 3117",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 274,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 299,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 727995,
            "range": "± 6576",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1026786520,
            "range": "± 2578293",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 231831,
            "range": "± 13599",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 174148,
            "range": "± 3147",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 61175,
            "range": "± 1624",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 240362,
            "range": "± 16902",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 190074,
            "range": "± 4051",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 61891,
            "range": "± 4250",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 163499,
            "range": "± 5875",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66212,
            "range": "± 4950",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 289,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 314,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 267791,
            "range": "± 17805",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6730577,
            "range": "± 296658",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 700592,
            "range": "± 39102",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1790958016183,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12394321,
            "range": "± 204005",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 35134404,
            "range": "± 373503",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 59574106,
            "range": "± 1055293",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 157155532,
            "range": "± 2430184",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 606181507589,
            "range": "± 995279707",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 630550341,
            "range": "± 1247447",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222790040,
            "range": "± 578362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2187500,
            "range": "± 85640",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 333038380,
            "range": "± 890333",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1318657,
            "range": "± 2183",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3628,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4185,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 130146758,
            "range": "± 306869",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 156973381228,
            "range": "± 58318626",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10439213736,
            "range": "± 54187911",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30655008,
            "range": "± 32279",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11500554,
            "range": "± 18038",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 172887,
            "range": "± 7105",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30655009,
            "range": "± 560125",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11789059,
            "range": "± 27902",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 199054,
            "range": "± 16580",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17245731,
            "range": "± 132616",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 66142,
            "range": "± 1393",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 360,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 419,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 850519,
            "range": "± 12095",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 964169809,
            "range": "± 6156880",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 270445,
            "range": "± 6605",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 177084,
            "range": "± 5542",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 68458,
            "range": "± 558",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 272772,
            "range": "± 19807",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 191991,
            "range": "± 2236",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67248,
            "range": "± 491",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 196410,
            "range": "± 7759",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66949,
            "range": "± 889",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 359,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 413,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 253001,
            "range": "± 7449",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6197801,
            "range": "± 68256",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 820925,
            "range": "± 26859",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791042188268,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15983429,
            "range": "± 768527",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44580957,
            "range": "± 426034",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76071444,
            "range": "± 2305084",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 197580994,
            "range": "± 3620947",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 785478934746,
            "range": "± 1551924493",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 785083325,
            "range": "± 3893007",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 296517454,
            "range": "± 4435082",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2636824,
            "range": "± 44875",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 425908748,
            "range": "± 622765",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1696620,
            "range": "± 10309",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4299,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4969,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 171139935,
            "range": "± 1308241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191662902067,
            "range": "± 1011324259",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13319337859,
            "range": "± 46178983",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38636331,
            "range": "± 231589",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14867080,
            "range": "± 216174",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195398,
            "range": "± 5825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38576397,
            "range": "± 378126",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14958309,
            "range": "± 32741",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 192351,
            "range": "± 1983",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22333718,
            "range": "± 331642",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93018,
            "range": "± 865",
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
            "value": 528,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997857,
            "range": "± 5760",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1436541391,
            "range": "± 23922686",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 336595,
            "range": "± 11655",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 236120,
            "range": "± 3169",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 96487,
            "range": "± 2171",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 335260,
            "range": "± 11439",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 257058,
            "range": "± 6650",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 96098,
            "range": "± 2082",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 239681,
            "range": "± 14179",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91163,
            "range": "± 1514",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 437,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 504,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343502,
            "range": "± 9979",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9417655,
            "range": "± 122327",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1153645,
            "range": "± 114447",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791131305497,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16078264,
            "range": "± 954265",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44717370,
            "range": "± 459536",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77168542,
            "range": "± 1386738",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199321422,
            "range": "± 3120193",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 789047796359,
            "range": "± 841980127",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 781545727,
            "range": "± 10028427",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 300027389,
            "range": "± 3623568",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2702121,
            "range": "± 96496",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 424373045,
            "range": "± 12139595",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1695311,
            "range": "± 7505",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4274,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4967,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 171098160,
            "range": "± 459622",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 191291067294,
            "range": "± 64860883",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13363550356,
            "range": "± 107779181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37800722,
            "range": "± 232271",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14645717,
            "range": "± 81724",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 418234,
            "range": "± 33904",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38609695,
            "range": "± 236632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14923740,
            "range": "± 53933",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 316092,
            "range": "± 56313",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22804978,
            "range": "± 349180",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93724,
            "range": "± 658",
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
            "value": 507,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997624,
            "range": "± 15329",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1446153210,
            "range": "± 1521164",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 345314,
            "range": "± 11804",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 232554,
            "range": "± 3435",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97363,
            "range": "± 2325",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 353159,
            "range": "± 17180",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 247981,
            "range": "± 3073",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97931,
            "range": "± 2026",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 253416,
            "range": "± 12472",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92252,
            "range": "± 1997",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 507,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 349286,
            "range": "± 9207",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9425094,
            "range": "± 211519",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1159142,
            "range": "± 54020",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791227098233,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16130820,
            "range": "± 946059",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44946527,
            "range": "± 823071",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76811324,
            "range": "± 2150522",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198335027,
            "range": "± 4452396",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 788788225799,
            "range": "± 1246103864",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 785962023,
            "range": "± 1331894",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 296645462,
            "range": "± 4751795",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2832274,
            "range": "± 420192",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 430645645,
            "range": "± 10872866",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1707728,
            "range": "± 7792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4310,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5027,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 171069783,
            "range": "± 312673",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 192602325230,
            "range": "± 127197360",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13277202535,
            "range": "± 33227594",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38201712,
            "range": "± 77670",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14750344,
            "range": "± 170751",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 216959,
            "range": "± 4556",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40490184,
            "range": "± 584254",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14850279,
            "range": "± 92518",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 219315,
            "range": "± 4006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22402969,
            "range": "± 336375",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94951,
            "range": "± 1252",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 454,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 524,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997932,
            "range": "± 9506",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1440239276,
            "range": "± 4587478",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 350864,
            "range": "± 18562",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 231592,
            "range": "± 4357",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97407,
            "range": "± 2428",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 338181,
            "range": "± 14581",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 255310,
            "range": "± 2484",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97843,
            "range": "± 2523",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 252226,
            "range": "± 13307",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 93344,
            "range": "± 2251",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 435,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 503,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 347880,
            "range": "± 7381",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9357174,
            "range": "± 102239",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1173907,
            "range": "± 50257",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791307167578,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16408241,
            "range": "± 864924",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45892708,
            "range": "± 608583",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 78447638,
            "range": "± 1604657",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 204104003,
            "range": "± 4085469",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 762787501241,
            "range": "± 1751701818",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 892903983,
            "range": "± 35413316",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 304848928,
            "range": "± 2363924",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3170785,
            "range": "± 51423",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 534385751,
            "range": "± 16398059",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1702078,
            "range": "± 10351",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3686,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4965,
            "range": "± 560",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 168273518,
            "range": "± 334381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 190882210573,
            "range": "± 91763119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13433268574,
            "range": "± 176705522",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37892319,
            "range": "± 179135",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14939976,
            "range": "± 27185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 250547,
            "range": "± 24862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37830278,
            "range": "± 292415",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14946171,
            "range": "± 62386",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 335187,
            "range": "± 31078",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22172458,
            "range": "± 278212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93583,
            "range": "± 325",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 445,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 517,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1000323,
            "range": "± 9440",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1428378586,
            "range": "± 18035985",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 363250,
            "range": "± 17828",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 242190,
            "range": "± 4285",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97406,
            "range": "± 1835",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 366133,
            "range": "± 16520",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 257457,
            "range": "± 5290",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97508,
            "range": "± 3415",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 270944,
            "range": "± 13505",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91889,
            "range": "± 1733",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 438,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 501,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 351929,
            "range": "± 7937",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9450168,
            "range": "± 291259",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1161856,
            "range": "± 48654",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791481770625,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15955299,
            "range": "± 855183",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45082209,
            "range": "± 490493",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77062488,
            "range": "± 2332501",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201765956,
            "range": "± 3550239",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 764981962744,
            "range": "± 795499867",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 794514638,
            "range": "± 3648357",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 289176985,
            "range": "± 1268114",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2708060,
            "range": "± 138324",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 421965266,
            "range": "± 322633",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1701746,
            "range": "± 2018",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4587,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5299,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 152859554,
            "range": "± 220906",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 208930359583,
            "range": "± 183076632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13304727603,
            "range": "± 55959391",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39199620,
            "range": "± 320542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14824082,
            "range": "± 47619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 253654,
            "range": "± 4209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39230094,
            "range": "± 32601",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15129543,
            "range": "± 56416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 291686,
            "range": "± 15115",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22275115,
            "range": "± 23372",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85323,
            "range": "± 2037",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 416,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 492,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1029419,
            "range": "± 17638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1232267565,
            "range": "± 3772867",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 344162,
            "range": "± 7511",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 230077,
            "range": "± 4617",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84852,
            "range": "± 1207",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 346641,
            "range": "± 8497",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245466,
            "range": "± 4618",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86421,
            "range": "± 1399",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 255301,
            "range": "± 10420",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84335,
            "range": "± 1572",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 462,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 531,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 329172,
            "range": "± 9189",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8007790,
            "range": "± 81700",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1058466,
            "range": "± 28153",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791567115462,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16408037,
            "range": "± 636335",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45879179,
            "range": "± 495344",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 78709602,
            "range": "± 2777055",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 206814590,
            "range": "± 3804762",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 751540922719,
            "range": "± 1338690683",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 752613931,
            "range": "± 31872344",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 283309938,
            "range": "± 2884887",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2699988,
            "range": "± 99449",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 460493144,
            "range": "± 18803328",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1683766,
            "range": "± 9708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4305,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4997,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 142215327,
            "range": "± 707072",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 202021593308,
            "range": "± 149577319",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13320293512,
            "range": "± 29265819",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38085105,
            "range": "± 135583",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14756609,
            "range": "± 47756",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 316240,
            "range": "± 6948",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38203244,
            "range": "± 103345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14948083,
            "range": "± 28993",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 665996,
            "range": "± 130650",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23269870,
            "range": "± 257189",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91888,
            "range": "± 967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 392,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 462,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 973222,
            "range": "± 10953",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1438543429,
            "range": "± 3182782",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 341610,
            "range": "± 16974",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 235267,
            "range": "± 2114",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95391,
            "range": "± 2246",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 335751,
            "range": "± 11748",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 252477,
            "range": "± 5014",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 94935,
            "range": "± 2100",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 244703,
            "range": "± 12643",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 89356,
            "range": "± 1628",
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
            "value": 504,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 340008,
            "range": "± 9407",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9298319,
            "range": "± 159019",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1058522,
            "range": "± 54034",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791646286406,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9440171,
            "range": "± 432268",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27742414,
            "range": "± 520192",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 45558228,
            "range": "± 795192",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 123168115,
            "range": "± 3336698",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 471714301405,
            "range": "± 6089566211",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 375810752,
            "range": "± 8646833",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 140848968,
            "range": "± 381066",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1955785,
            "range": "± 38144",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 268820948,
            "range": "± 12197111",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1024416,
            "range": "± 8094",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1894,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2160,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 87243898,
            "range": "± 751448",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 130878991286,
            "range": "± 2350072924",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8268540371,
            "range": "± 683392008",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20187933,
            "range": "± 262256",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8331683,
            "range": "± 106173",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 116367,
            "range": "± 2772",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20406207,
            "range": "± 387917",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8417088,
            "range": "± 127560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 115155,
            "range": "± 1977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12467535,
            "range": "± 299649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 54369,
            "range": "± 355",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 214,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 237,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 575405,
            "range": "± 13330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 819797596,
            "range": "± 9103052",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 184200,
            "range": "± 5616",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 126681,
            "range": "± 7163",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 54938,
            "range": "± 2124",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 182498,
            "range": "± 4023",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 140112,
            "range": "± 1427",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 55466,
            "range": "± 21742",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 151526,
            "range": "± 4575",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 55045,
            "range": "± 738",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 224,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 239,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 200590,
            "range": "± 5482",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5388076,
            "range": "± 113943",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 680047,
            "range": "± 53062",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791735206940,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11288342,
            "range": "± 124981",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29297062,
            "range": "± 668500",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52202529,
            "range": "± 3127265",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126343023,
            "range": "± 2177588",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 512181645487,
            "range": "± 3646847664",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 570228161,
            "range": "± 21117606",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 184690659,
            "range": "± 6202515",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2058876,
            "range": "± 86722",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 273778442,
            "range": "± 9662736",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1360141,
            "range": "± 48421",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3723,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3980,
            "range": "± 198",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 94312238,
            "range": "± 3641857",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 169087912652,
            "range": "± 1283348122",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9498254268,
            "range": "± 681957924",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24373623,
            "range": "± 813444",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9614189,
            "range": "± 169958",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 185574,
            "range": "± 4553",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 27107132,
            "range": "± 772433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9875473,
            "range": "± 151453",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 182582,
            "range": "± 5046",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15177519,
            "range": "± 297139",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62269,
            "range": "± 1220",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 307,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 322,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 755888,
            "range": "± 8243",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1047951083,
            "range": "± 11870123",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218995,
            "range": "± 13252",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 168959,
            "range": "± 6687",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 60618,
            "range": "± 1642",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 215347,
            "range": "± 12633",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 188075,
            "range": "± 6244",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 61121,
            "range": "± 1583",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 166294,
            "range": "± 7970",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 62631,
            "range": "± 3673",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 292,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 316,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 261490,
            "range": "± 14798",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6766878,
            "range": "± 164038",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 728951,
            "range": "± 33349",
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
          "id": "ee8a4a9b7521ccf4641beea5e8984aea3f1e062d",
          "message": "bench(criterion): record v0.28.2 results [skip ci]",
          "timestamp": "2026-09-21T17:10:12Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ee8a4a9b7521ccf4641beea5e8984aea3f1e062d"
        },
        "date": 1791835063320,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16061188,
            "range": "± 949380",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45095897,
            "range": "± 951064",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76950169,
            "range": "± 2365162",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 202742166,
            "range": "± 3526059",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 780674494530,
            "range": "± 6782180195",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 781920369,
            "range": "± 1986784",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 298536539,
            "range": "± 1313533",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2695274,
            "range": "± 69291",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 425295691,
            "range": "± 639013",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1727439,
            "range": "± 19841",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4375,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5059,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 191530944,
            "range": "± 6538112",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 192916364652,
            "range": "± 68787526",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13380762730,
            "range": "± 116800501",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 44412793,
            "range": "± 1180045",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16178512,
            "range": "± 55287",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 190785,
            "range": "± 5657",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 44929133,
            "range": "± 1716796",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16445958,
            "range": "± 280282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 198462,
            "range": "± 5206",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24624615,
            "range": "± 50691",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94381,
            "range": "± 989",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 441,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 511,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 998759,
            "range": "± 7826",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1445936674,
            "range": "± 24389481",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 359677,
            "range": "± 16309",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 233330,
            "range": "± 2809",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 96989,
            "range": "± 2704",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 342831,
            "range": "± 13145",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 251904,
            "range": "± 3136",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97773,
            "range": "± 2202",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 256045,
            "range": "± 9240",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91572,
            "range": "± 1685",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 334668,
            "range": "± 8949",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8855219,
            "range": "± 262155",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1014493,
            "range": "± 30925",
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
          "id": "3ec8ef9ed2ddcadc38819e5c4b20e3922131b78f",
          "message": "bench(criterion): record v0.29.0 results [skip ci]",
          "timestamp": "2026-10-12T20:24:40Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/3ec8ef9ed2ddcadc38819e5c4b20e3922131b78f"
        },
        "date": 1791915401967,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16148224,
            "range": "± 899800",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45279389,
            "range": "± 465419",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77548755,
            "range": "± 2864489",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 203620373,
            "range": "± 3898749",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 789820608763,
            "range": "± 1235299317",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 789034695,
            "range": "± 41509280",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 307567377,
            "range": "± 1896665",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3034294,
            "range": "± 85723",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 523833138,
            "range": "± 49545631",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1706024,
            "range": "± 11284",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4387,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5069,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 171738633,
            "range": "± 4719319",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 192913710022,
            "range": "± 55355962",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13421501670,
            "range": "± 126293633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 40213736,
            "range": "± 130993",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16992958,
            "range": "± 308416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 303399,
            "range": "± 11582",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40214268,
            "range": "± 1542785",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16957858,
            "range": "± 289376",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 291451,
            "range": "± 9601",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 29257988,
            "range": "± 661691",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93887,
            "range": "± 846",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 442,
            "range": "± 6",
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
            "value": 994266,
            "range": "± 9231",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1443762776,
            "range": "± 3853200",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 349391,
            "range": "± 13590",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 238603,
            "range": "± 3863",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 98071,
            "range": "± 2122",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 348145,
            "range": "± 10861",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 255043,
            "range": "± 3465",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 96597,
            "range": "± 1637",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 251833,
            "range": "± 11654",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91514,
            "range": "± 1579",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 336290,
            "range": "± 7872",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8857430,
            "range": "± 82844",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1020998,
            "range": "± 45622",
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
          "id": "88c3a9baa0021dee92c5a0a214ae59c9d7fd869c",
          "message": "ci: add CODEOWNERS with @Mec-iS as default owner",
          "timestamp": "2026-10-14T06:28:33+01:00",
          "tree_id": "5c8aac6d36f00f5b9ebf3e08ca0911b8398d93de",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/88c3a9baa0021dee92c5a0a214ae59c9d7fd869c"
        },
        "date": 1791967639002,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16098250,
            "range": "± 817591",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45341083,
            "range": "± 514160",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77627177,
            "range": "± 2483803",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 202323136,
            "range": "± 5498765",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 750135816917,
            "range": "± 1477806144",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 782703940,
            "range": "± 39229039",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 305168955,
            "range": "± 2690763",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2830315,
            "range": "± 112300",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 431047037,
            "range": "± 14959013",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1688184,
            "range": "± 10662",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4278,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4964,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141742033,
            "range": "± 1056732",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 202796944581,
            "range": "± 71437310",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13400022886,
            "range": "± 74497885",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39234418,
            "range": "± 191637",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15646379,
            "range": "± 40134",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 233223,
            "range": "± 19114",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39245294,
            "range": "± 130624",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15840097,
            "range": "± 43980",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 226550,
            "range": "± 5695",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23332193,
            "range": "± 321749",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 95306,
            "range": "± 1030",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 430,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 500,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 993432,
            "range": "± 7345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1451945196,
            "range": "± 3658635",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335417,
            "range": "± 9591",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 226769,
            "range": "± 3457",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 98295,
            "range": "± 2183",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 335394,
            "range": "± 11881",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 252527,
            "range": "± 4359",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97948,
            "range": "± 2503",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 242842,
            "range": "± 8904",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 93377,
            "range": "± 2442",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 336904,
            "range": "± 13261",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8857703,
            "range": "± 99200",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1021282,
            "range": "± 50595",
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
          "id": "88c3a9baa0021dee92c5a0a214ae59c9d7fd869c",
          "message": "ci: add CODEOWNERS with @Mec-iS as default owner",
          "timestamp": "2026-10-14T05:28:33Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/88c3a9baa0021dee92c5a0a214ae59c9d7fd869c"
        },
        "date": 1791993639617,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16062428,
            "range": "± 1224861",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44982516,
            "range": "± 478533",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76896836,
            "range": "± 1548343",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201713496,
            "range": "± 3772806",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 751609652400,
            "range": "± 2420478504",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 778841065,
            "range": "± 32240611",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 303917877,
            "range": "± 968712",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2773565,
            "range": "± 147951",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 423624977,
            "range": "± 32983653",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1693156,
            "range": "± 14527",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4420,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5117,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141763533,
            "range": "± 190269",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 201559734406,
            "range": "± 74581580",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13341116175,
            "range": "± 35310583",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39284229,
            "range": "± 340142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15565879,
            "range": "± 32760",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 189133,
            "range": "± 4119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39352093,
            "range": "± 938942",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15809768,
            "range": "± 45838",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 189734,
            "range": "± 4914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23284943,
            "range": "± 122270",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93312,
            "range": "± 609",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 428,
            "range": "± 0",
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
            "value": 982337,
            "range": "± 15795",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1439819353,
            "range": "± 32106394",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 341474,
            "range": "± 7686",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 226327,
            "range": "± 3550",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 96665,
            "range": "± 1773",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 341789,
            "range": "± 7876",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 247254,
            "range": "± 3185",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97753,
            "range": "± 1789",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248512,
            "range": "± 12309",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91624,
            "range": "± 1916",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 386,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 334467,
            "range": "± 10484",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8935061,
            "range": "± 272862",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1147091,
            "range": "± 56870",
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
          "id": "ab8e1fa90dee365a3a3e683d2843de4bcc07fa73",
          "message": "Merge pull request #2 from tuned-org-uk/bench/199-twonn-selection\n\nbench: Two-NN selection strategies at CVE scale (arrowspace-rs #199)",
          "timestamp": "2026-10-15T01:41:00+09:00",
          "tree_id": "de4b1fed04c271428a4a832866a74d617f928344",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ab8e1fa90dee365a3a3e683d2843de4bcc07fa73"
        },
        "date": 1792003809537,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9364907,
            "range": "± 139271",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27303974,
            "range": "± 472304",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 45559305,
            "range": "± 571029",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 123112885,
            "range": "± 2689496",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 486274003130,
            "range": "± 2328906189",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 395525530,
            "range": "± 3384984",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 146297954,
            "range": "± 4690392",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1937299,
            "range": "± 77188",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 221863144,
            "range": "± 5838352",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1118240,
            "range": "± 18341",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1961,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2285,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 94189310,
            "range": "± 2000617",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 132785562097,
            "range": "± 1840849964",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8467701856,
            "range": "± 118294824",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22488106,
            "range": "± 337213",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9535855,
            "range": "± 161267",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 111106,
            "range": "± 2707",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 23043999,
            "range": "± 722184",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8957244,
            "range": "± 178054",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 105692,
            "range": "± 2463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14497589,
            "range": "± 469376",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 54821,
            "range": "± 1032",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 212,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 228,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 538494,
            "range": "± 13324",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 806293838,
            "range": "± 5447239",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 180268,
            "range": "± 10570",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 120958,
            "range": "± 3011",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51689,
            "range": "± 2146",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 185810,
            "range": "± 7143",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 136919,
            "range": "± 5617",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50695,
            "range": "± 1407",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 152157,
            "range": "± 3977",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 48354,
            "range": "± 780",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 214,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 232,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 192257,
            "range": "± 11075",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5314132,
            "range": "± 116959",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 606982,
            "range": "± 41735",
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
          "id": "ab8e1fa90dee365a3a3e683d2843de4bcc07fa73",
          "message": "Merge pull request #2 from tuned-org-uk/bench/199-twonn-selection\n\nbench: Two-NN selection strategies at CVE scale (arrowspace-rs #199)",
          "timestamp": "2026-10-14T16:41:00Z",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/ab8e1fa90dee365a3a3e683d2843de4bcc07fa73"
        },
        "date": 1792079669492,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16097670,
            "range": "± 166426",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45359588,
            "range": "± 571632",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77840351,
            "range": "± 1963106",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 203291141,
            "range": "± 3266566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 791349864301,
            "range": "± 931228593",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 794341316,
            "range": "± 17529825",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 286789541,
            "range": "± 3150768",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3184308,
            "range": "± 113334",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 459866799,
            "range": "± 3466205",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1695234,
            "range": "± 16626",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4288,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4989,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 171714323,
            "range": "± 477804",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 190888871748,
            "range": "± 54897248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13413009369,
            "range": "± 133222440",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43216978,
            "range": "± 1564456",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16053260,
            "range": "± 114576",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 280522,
            "range": "± 22121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 43198835,
            "range": "± 1640720",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16381259,
            "range": "± 101026",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 280816,
            "range": "± 18775",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27491696,
            "range": "± 1085984",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94315,
            "range": "± 846",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 509,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 989641,
            "range": "± 10410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1516730114,
            "range": "± 26442933",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 349567,
            "range": "± 11891",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 226918,
            "range": "± 5442",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97703,
            "range": "± 2042",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 345333,
            "range": "± 15475",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245949,
            "range": "± 11488",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 98369,
            "range": "± 2357",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248661,
            "range": "± 11108",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92905,
            "range": "± 1755",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 454,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 337468,
            "range": "± 16007",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8903644,
            "range": "± 125735",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1035029,
            "range": "± 59985",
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
          "id": "f3e4ab4f0fe9df62ed277af58df123eb26c56345",
          "message": "Merge pull request #3 from tuned-org-uk/bench/v0.30.0-dispersion-gate\n\nbench: dispersion A/B + twonn in matrix, v0.30.0 leg, iai gate decoupled",
          "timestamp": "2026-10-16T02:37:00+09:00",
          "tree_id": "27553ba19e4ba32d7f6217fae20dd9b3eeffeba0",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/f3e4ab4f0fe9df62ed277af58df123eb26c56345"
        },
        "date": 1792105638857,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16009899,
            "range": "± 953549",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44979523,
            "range": "± 1287181",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 77382304,
            "range": "± 1644614",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 202355618,
            "range": "± 3614492",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 740995498895,
            "range": "± 1003741425",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 819658744,
            "range": "± 1163380",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 327852099,
            "range": "± 4436711",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3527227,
            "range": "± 91846",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 574445327,
            "range": "± 43100500",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1698539,
            "range": "± 5761",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3721,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4400,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141688409,
            "range": "± 1862307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 201490274401,
            "range": "± 461065001",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1565431,
            "range": "± 28953",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812525,
            "range": "± 44786",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200428582,
            "range": "± 979848",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13429183915,
            "range": "± 182585439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39976474,
            "range": "± 942302",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15669877,
            "range": "± 22882",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 256455,
            "range": "± 22382",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40049463,
            "range": "± 1132710",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15907803,
            "range": "± 30197",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 248342,
            "range": "± 19773",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24358565,
            "range": "± 1167145",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94408,
            "range": "± 759",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 433,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 503,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 985920,
            "range": "± 10337",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1432250524,
            "range": "± 16034096",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 356350,
            "range": "± 16042",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 233348,
            "range": "± 4691",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 100023,
            "range": "± 2349",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 351484,
            "range": "± 13143",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 252545,
            "range": "± 8360",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 99435,
            "range": "± 2324",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 259823,
            "range": "± 11369",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 93619,
            "range": "± 1575",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 455,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 339076,
            "range": "± 10714",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8848516,
            "range": "± 127380",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1026164,
            "range": "± 52657",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1151371155,
            "range": "± 9745432",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1178191543,
            "range": "± 17606083",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9706643754,
            "range": "± 57592660",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9670561922,
            "range": "± 46735010",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 243522458884,
            "range": "± 1844891872",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 242709755818,
            "range": "± 3144400695",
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
        "date": 1792172483189,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15920959,
            "range": "± 825547",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44706841,
            "range": "± 552896",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76299650,
            "range": "± 1443865",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198420016,
            "range": "± 3132266",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 741128667721,
            "range": "± 1382054706",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 813359649,
            "range": "± 22557858",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 277326668,
            "range": "± 2341995",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2635713,
            "range": "± 84972",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 448934566,
            "range": "± 23740493",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1697248,
            "range": "± 7128",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3782,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4449,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 141342863,
            "range": "± 315743",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 199771484145,
            "range": "± 68698734",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1598437,
            "range": "± 32868",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1853211,
            "range": "± 55858",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189436891,
            "range": "± 970415",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14487352240,
            "range": "± 29218972",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37748591,
            "range": "± 175099",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14759356,
            "range": "± 34647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 266570,
            "range": "± 2848",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37849759,
            "range": "± 124078",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14864393,
            "range": "± 47826",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 264484,
            "range": "± 3576",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21979606,
            "range": "± 984428",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 90335,
            "range": "± 1076",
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
            "value": 496,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1122689,
            "range": "± 31331",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1349863371,
            "range": "± 21252935",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 340488,
            "range": "± 9596",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 227028,
            "range": "± 3982",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 95595,
            "range": "± 2224",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 337688,
            "range": "± 9319",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 241865,
            "range": "± 4103",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 95174,
            "range": "± 2045",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 259947,
            "range": "± 9951",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 89474,
            "range": "± 1424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 441,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 504,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343396,
            "range": "± 12778",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9278895,
            "range": "± 90768",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1142517,
            "range": "± 76407",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1175191617,
            "range": "± 9078907",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1177871212,
            "range": "± 9504194",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9952099585,
            "range": "± 39429694",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9951891941,
            "range": "± 35876126",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 240463569596,
            "range": "± 787476541",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 239777440734,
            "range": "± 1101785176",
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
        "date": 1792401576122,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16010140,
            "range": "± 1003376",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44980098,
            "range": "± 664951",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76854143,
            "range": "± 1503171",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201599621,
            "range": "± 3934077",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 770429709,
            "range": "± 11801003",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 278090827,
            "range": "± 737206",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3079859,
            "range": "± 101907",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 424080360,
            "range": "± 9954067",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1701809,
            "range": "± 13811",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3753,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4476,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1586621,
            "range": "± 34316",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1834132,
            "range": "± 34504",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200359241,
            "range": "± 1183318",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14386044945,
            "range": "± 134103659",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37758960,
            "range": "± 900057",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14725743,
            "range": "± 30300",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 214046,
            "range": "± 4734",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37712067,
            "range": "± 64003",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14792648,
            "range": "± 36548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 208888,
            "range": "± 3505",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21883707,
            "range": "± 95757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 91259,
            "range": "± 661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 444,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 515,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1098651,
            "range": "± 29788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1380375487,
            "range": "± 29262230",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335657,
            "range": "± 9794",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228639,
            "range": "± 3618",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 98054,
            "range": "± 2755",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 336755,
            "range": "± 9768",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 246680,
            "range": "± 3418",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 98491,
            "range": "± 2346",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 247405,
            "range": "± 9813",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 92539,
            "range": "± 2433",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 441,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 505,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 346744,
            "range": "± 9704",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9562683,
            "range": "± 171605",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1141679,
            "range": "± 48872",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1038536352,
            "range": "± 17392091",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1056358603,
            "range": "± 19221859",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9043258541,
            "range": "± 97697609",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9111443247,
            "range": "± 73225393",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 231853734950,
            "range": "± 4151111255",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231984102023,
            "range": "± 2018717276",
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
        "date": 1792429153338,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16012902,
            "range": "± 443596",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44795698,
            "range": "± 495138",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76457538,
            "range": "± 1350917",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198677293,
            "range": "± 3219976",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 859127842,
            "range": "± 51984590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 285110769,
            "range": "± 724883",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3606184,
            "range": "± 77232",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 500803623,
            "range": "± 6712654",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1681508,
            "range": "± 9099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4289,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4959,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1605075,
            "range": "± 22608",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1836163,
            "range": "± 43908",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189754430,
            "range": "± 2722186",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13391823409,
            "range": "± 69925949",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37781918,
            "range": "± 206044",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14564057,
            "range": "± 34178",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 314283,
            "range": "± 30845",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37838139,
            "range": "± 298637",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14676087,
            "range": "± 37310",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 271266,
            "range": "± 10085",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22420229,
            "range": "± 463545",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 94935,
            "range": "± 1281",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 436,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 503,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997860,
            "range": "± 11724",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1440402097,
            "range": "± 15866454",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335946,
            "range": "± 8472",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 231204,
            "range": "± 2903",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97148,
            "range": "± 2583",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 337636,
            "range": "± 6658",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 252523,
            "range": "± 3559",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97942,
            "range": "± 2523",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248689,
            "range": "± 7438",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 94828,
            "range": "± 2582",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 436,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 506,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 353744,
            "range": "± 7112",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9503408,
            "range": "± 121616",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1168475,
            "range": "± 54064",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1082180181,
            "range": "± 14649794",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1066509741,
            "range": "± 19279434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9058569480,
            "range": "± 51298762",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9097922926,
            "range": "± 48441644",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 236237718223,
            "range": "± 3650636344",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 230750610734,
            "range": "± 2251223507",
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
        "date": 1792505118559,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8277840,
            "range": "± 343359",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26258758,
            "range": "± 855033",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42554109,
            "range": "± 952074",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 124389030,
            "range": "± 6148966",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 421853674,
            "range": "± 4397449",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 156880495,
            "range": "± 1353731",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1903597,
            "range": "± 69637",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 217689528,
            "range": "± 7687089",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1110910,
            "range": "± 9070",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1956,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2300,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1055556,
            "range": "± 17799",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1240545,
            "range": "± 11885",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 134821059,
            "range": "± 1308139",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8635754019,
            "range": "± 458471052",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19789366,
            "range": "± 919755",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7697676,
            "range": "± 64788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 126473,
            "range": "± 2574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 19850517,
            "range": "± 300031",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7839062,
            "range": "± 63319",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 127385,
            "range": "± 2094",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12191477,
            "range": "± 720452",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 51996,
            "range": "± 872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 211,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 219,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 578767,
            "range": "± 29571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 820039526,
            "range": "± 6564760",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 193455,
            "range": "± 10713",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 122230,
            "range": "± 2968",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 52218,
            "range": "± 1482",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 195680,
            "range": "± 14707",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 132535,
            "range": "± 4918",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 52167,
            "range": "± 1984",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 151530,
            "range": "± 5528",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 51786,
            "range": "± 901",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 208,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 217,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 196986,
            "range": "± 6334",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5332891,
            "range": "± 103218",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 644994,
            "range": "± 33256",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 583052164,
            "range": "± 7432114",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 578320819,
            "range": "± 4620871",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5118295049,
            "range": "± 56955009",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5072125445,
            "range": "± 57442980",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 129523529217,
            "range": "± 3117308165",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 131192081411,
            "range": "± 2493386396",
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
        "date": 1792600771613,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12836981,
            "range": "± 175214",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38786262,
            "range": "± 687353",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 59632597,
            "range": "± 2439317",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 170420743,
            "range": "± 7385610",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 645604033,
            "range": "± 3542451",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224899374,
            "range": "± 3599744",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2678637,
            "range": "± 21167",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 362797515,
            "range": "± 2691716",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1918065,
            "range": "± 9307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3804,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4243,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1774445,
            "range": "± 24246",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2299705,
            "range": "± 36690",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 232292502,
            "range": "± 2330247",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12035178842,
            "range": "± 1193055567",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28587494,
            "range": "± 113379",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10732835,
            "range": "± 40774",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 225083,
            "range": "± 4857",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28358489,
            "range": "± 96714",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10999579,
            "range": "± 31521",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 225957,
            "range": "± 5456",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17728720,
            "range": "± 1051207",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 79147,
            "range": "± 698",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 364,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 365,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 893680,
            "range": "± 7889",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1493781348,
            "range": "± 17677376",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 275881,
            "range": "± 4521",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 187619,
            "range": "± 2040",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82921,
            "range": "± 702",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 271918,
            "range": "± 3884",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 204054,
            "range": "± 2095",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 82591,
            "range": "± 885",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 216983,
            "range": "± 3843",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 80261,
            "range": "± 862",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 397,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 400,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 364292,
            "range": "± 12541",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9543916,
            "range": "± 270766",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1090926,
            "range": "± 50308",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1088898647,
            "range": "± 26360307",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1064617923,
            "range": "± 21021951",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11740620543,
            "range": "± 103258504",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11775333352,
            "range": "± 110649304",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 404105735498,
            "range": "± 6412552104",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 411036844223,
            "range": "± 8751695042",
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
        "date": 1792683977181,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14014243,
            "range": "± 891451",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42864157,
            "range": "± 503796",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66746812,
            "range": "± 1174004",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 191048180,
            "range": "± 11371115",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 840042135,
            "range": "± 41837449",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 280503198,
            "range": "± 591241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3215512,
            "range": "± 85215",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 489706834,
            "range": "± 3405884",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1667911,
            "range": "± 7491",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4370,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5062,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1582494,
            "range": "± 90383",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1821248,
            "range": "± 24709",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189409018,
            "range": "± 5314515",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13654069976,
            "range": "± 160494929",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36934283,
            "range": "± 208788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13570237,
            "range": "± 35670",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 292991,
            "range": "± 8642",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36774323,
            "range": "± 341767",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13758900,
            "range": "± 1325862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 271984,
            "range": "± 10237",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21756609,
            "range": "± 604869",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87412,
            "range": "± 626",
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
            "value": 490,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997333,
            "range": "± 5559",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1424303919,
            "range": "± 2264679",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 341602,
            "range": "± 6240",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 208579,
            "range": "± 3203",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89883,
            "range": "± 1621",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 340544,
            "range": "± 7595",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 222425,
            "range": "± 1741",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88789,
            "range": "± 5850",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 252887,
            "range": "± 7152",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86649,
            "range": "± 1105",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 339907,
            "range": "± 11326",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9438416,
            "range": "± 637080",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1167092,
            "range": "± 47452",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1085980401,
            "range": "± 50675718",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1072689645,
            "range": "± 40925922",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9560370406,
            "range": "± 175642672",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9586023038,
            "range": "± 189292087",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 285527842309,
            "range": "± 2496203992",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 282347496433,
            "range": "± 2722044459",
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
        "date": 1792772318827,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12692430,
            "range": "± 853558",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38977303,
            "range": "± 1287519",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 59746377,
            "range": "± 1740301",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 170917493,
            "range": "± 8213363",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 602446582,
            "range": "± 4836026",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224239822,
            "range": "± 1591931",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2578374,
            "range": "± 21767",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 327952392,
            "range": "± 2454500",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1860548,
            "range": "± 19075",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3215,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3963,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1797857,
            "range": "± 49278",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2038895,
            "range": "± 35037",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231426290,
            "range": "± 3752919",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12138000761,
            "range": "± 1190850998",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30277574,
            "range": "± 216121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10639453,
            "range": "± 80248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 237928,
            "range": "± 6792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30216255,
            "range": "± 146859",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11273142,
            "range": "± 67994",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 240393,
            "range": "± 3706",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17920154,
            "range": "± 86158",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 79906,
            "range": "± 469",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 373,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 878826,
            "range": "± 7757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1490232072,
            "range": "± 7806203",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 292068,
            "range": "± 6835",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 201856,
            "range": "± 6185",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82837,
            "range": "± 1364",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 294259,
            "range": "± 9034",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 208967,
            "range": "± 2948",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83473,
            "range": "± 1257",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 221413,
            "range": "± 3792",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79599,
            "range": "± 1042",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 431,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 439,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 355722,
            "range": "± 11721",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9453532,
            "range": "± 201499",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1053360,
            "range": "± 77040",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1073613217,
            "range": "± 14004662",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1067334986,
            "range": "± 19541913",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11520466770,
            "range": "± 135829809",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11488679973,
            "range": "± 83937854",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 404141787114,
            "range": "± 6462273909",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 408096969074,
            "range": "± 6401158814",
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
        "date": 1792853101710,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14294877,
            "range": "± 777492",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43910811,
            "range": "± 3733458",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67997537,
            "range": "± 1480190",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193866946,
            "range": "± 3005022",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 764972310,
            "range": "± 14003206",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268602371,
            "range": "± 755095",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2601352,
            "range": "± 42498",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 413725763,
            "range": "± 7380063",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1664024,
            "range": "± 98726",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3534,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4218,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1565123,
            "range": "± 9405",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1807722,
            "range": "± 23156",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 201068758,
            "range": "± 12561661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13580527440,
            "range": "± 523330741",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37968611,
            "range": "± 972484",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13781747,
            "range": "± 1427276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 240159,
            "range": "± 3504",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38519154,
            "range": "± 642633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13917921,
            "range": "± 36560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 239605,
            "range": "± 4011",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23312106,
            "range": "± 552937",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88182,
            "range": "± 687",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 436,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 498,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 996615,
            "range": "± 5760",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1442417968,
            "range": "± 21917804",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 338671,
            "range": "± 3913",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 203112,
            "range": "± 1738",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86892,
            "range": "± 1422",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 338426,
            "range": "± 5109",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 215150,
            "range": "± 4248",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86768,
            "range": "± 1151",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 250896,
            "range": "± 4973",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84134,
            "range": "± 1116",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 339730,
            "range": "± 16731",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9401809,
            "range": "± 59155",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1145873,
            "range": "± 81771",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1181576632,
            "range": "± 39098168",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1179864021,
            "range": "± 36395042",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10098248842,
            "range": "± 151272794",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10084446933,
            "range": "± 156784610",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 266262070763,
            "range": "± 2914734653",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271273020650,
            "range": "± 1461122272",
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
        "date": 1792937049978,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8855775,
            "range": "± 386754",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28583689,
            "range": "± 860788",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42741092,
            "range": "± 844282",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 124036907,
            "range": "± 4129520",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 395494093,
            "range": "± 10816304",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 149501880,
            "range": "± 3490646",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2296538,
            "range": "± 52885",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 225439640,
            "range": "± 1851172",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1079703,
            "range": "± 11792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1891,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2167,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1046909,
            "range": "± 20792",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1202785,
            "range": "± 41285",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 133593639,
            "range": "± 1255633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8685370418,
            "range": "± 531931351",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20930459,
            "range": "± 933622",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8112140,
            "range": "± 603381",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 131594,
            "range": "± 4957",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18763438,
            "range": "± 469514",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7859131,
            "range": "± 122886",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 142033,
            "range": "± 9563",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 11776701,
            "range": "± 793241",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 51552,
            "range": "± 500",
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
            "value": 219,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 585357,
            "range": "± 14544",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 838320131,
            "range": "± 3917685",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 191585,
            "range": "± 3679",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 118392,
            "range": "± 1994",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 49867,
            "range": "± 2337",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 187822,
            "range": "± 5485",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 128767,
            "range": "± 1599",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50682,
            "range": "± 933",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 151546,
            "range": "± 2859",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49077,
            "range": "± 734",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 213,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 218,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 204044,
            "range": "± 18667",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5472494,
            "range": "± 100572",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 690672,
            "range": "± 32080",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 700710370,
            "range": "± 16892592",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 702209198,
            "range": "± 9713429",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5811040772,
            "range": "± 64015277",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5773581939,
            "range": "± 117914151",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 148800837343,
            "range": "± 1629866042",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 148837036309,
            "range": "± 1373894600",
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
        "date": 1793029120899,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8576025,
            "range": "± 148732",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28082777,
            "range": "± 731150",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42278151,
            "range": "± 862902",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 123710367,
            "range": "± 4265376",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 388662165,
            "range": "± 8777630",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 146732455,
            "range": "± 1385122",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2120933,
            "range": "± 70712",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 226146590,
            "range": "± 2578089",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1106099,
            "range": "± 14134",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1963,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2243,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1051767,
            "range": "± 25679",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1232084,
            "range": "± 41928",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 134351026,
            "range": "± 2120380",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9195840713,
            "range": "± 696830833",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21174988,
            "range": "± 190627",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7824021,
            "range": "± 54393",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 157282,
            "range": "± 3841",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22324476,
            "range": "± 814668",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8184155,
            "range": "± 27732",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 160393,
            "range": "± 6062",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14500229,
            "range": "± 683278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 52854,
            "range": "± 389",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 233,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 248,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 636076,
            "range": "± 13285",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 851920878,
            "range": "± 4928564",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 194356,
            "range": "± 4855",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 120725,
            "range": "± 2002",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50607,
            "range": "± 1071",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 195339,
            "range": "± 6896",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 130330,
            "range": "± 1456",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50378,
            "range": "± 837",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154136,
            "range": "± 4249",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49713,
            "range": "± 527",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 214,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 221,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 203663,
            "range": "± 5587",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5459379,
            "range": "± 89850",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 683429,
            "range": "± 61643",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 709330702,
            "range": "± 7252726",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 700145732,
            "range": "± 7804648",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5744031942,
            "range": "± 100976035",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5692775649,
            "range": "± 67763149",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 146353009534,
            "range": "± 6541925389",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 141066328872,
            "range": "± 5562637472",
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
        "date": 1793117058229,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14239579,
            "range": "± 167011",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43979756,
            "range": "± 542380",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68298672,
            "range": "± 5499345",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194938234,
            "range": "± 3441518",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 749046447,
            "range": "± 11852183",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272322470,
            "range": "± 882087",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3334559,
            "range": "± 40558",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 396026405,
            "range": "± 9890599",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1672774,
            "range": "± 103698",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3673,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4380,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1573847,
            "range": "± 68569",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1813019,
            "range": "± 20000",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 201028997,
            "range": "± 11654113",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13791338827,
            "range": "± 309961835",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38311754,
            "range": "± 491482",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13812454,
            "range": "± 43211",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 351909,
            "range": "± 22572",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38112783,
            "range": "± 519477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13996671,
            "range": "± 40476",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 365309,
            "range": "± 23792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23325330,
            "range": "± 855770",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87503,
            "range": "± 716",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 442,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 501,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 992934,
            "range": "± 9568",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1456725125,
            "range": "± 34862351",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 346402,
            "range": "± 8946",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 204101,
            "range": "± 2484",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 87573,
            "range": "± 2387",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 342019,
            "range": "± 7767",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 219710,
            "range": "± 1529",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88355,
            "range": "± 1070",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 253647,
            "range": "± 8392",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84644,
            "range": "± 1617",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 343779,
            "range": "± 15108",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9405756,
            "range": "± 101117",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1154204,
            "range": "± 131710",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1198321103,
            "range": "± 44502087",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1179909610,
            "range": "± 47145841",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10092294082,
            "range": "± 167982370",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10098381874,
            "range": "± 161842476",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 292853192851,
            "range": "± 2226877648",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 291507317586,
            "range": "± 2686016095",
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
        "date": 1793205958056,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14377161,
            "range": "± 784071",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44118412,
            "range": "± 3751471",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68427507,
            "range": "± 1525844",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 197125486,
            "range": "± 3597594",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 738231996,
            "range": "± 2861114",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271679939,
            "range": "± 2355189",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3399428,
            "range": "± 65490",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 386459133,
            "range": "± 1572772",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1682834,
            "range": "± 74470",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3582,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4282,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1565660,
            "range": "± 25738",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1803316,
            "range": "± 13195",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200550359,
            "range": "± 12192640",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13808957183,
            "range": "± 837790374",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37375261,
            "range": "± 727278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13895422,
            "range": "± 34058",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 470438,
            "range": "± 24970",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37438381,
            "range": "± 700111",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14021836,
            "range": "± 43459",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 471824,
            "range": "± 70769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23508131,
            "range": "± 366484",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 89522,
            "range": "± 822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 440,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 504,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1000897,
            "range": "± 7287",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1419398920,
            "range": "± 2093222",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 342879,
            "range": "± 6324",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 206860,
            "range": "± 2231",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88928,
            "range": "± 1595",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 342381,
            "range": "± 6970",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 221044,
            "range": "± 2615",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89791,
            "range": "± 1502",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 252396,
            "range": "± 5771",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 85728,
            "range": "± 1606",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 10",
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
            "value": 338095,
            "range": "± 9753",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9425702,
            "range": "± 65008",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1182253,
            "range": "± 125038",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1235092430,
            "range": "± 38771220",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1235833718,
            "range": "± 40000658",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10226413763,
            "range": "± 176049726",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10230316680,
            "range": "± 161529562",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 268383706097,
            "range": "± 2380779794",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 270775329551,
            "range": "± 2323418611",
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
        "date": 1793292676340,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14195502,
            "range": "± 823082",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43966208,
            "range": "± 3847614",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67444968,
            "range": "± 1133583",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194324418,
            "range": "± 3539555",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 731171747,
            "range": "± 14958235",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272558086,
            "range": "± 2755289",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3171061,
            "range": "± 68475",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 405690319,
            "range": "± 16056989",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1664377,
            "range": "± 5610",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3720,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4410,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1569322,
            "range": "± 49006",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1806115,
            "range": "± 16308",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200898650,
            "range": "± 12796174",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13759466881,
            "range": "± 473266731",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37362092,
            "range": "± 850492",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13818508,
            "range": "± 1187538",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 248051,
            "range": "± 5278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36837797,
            "range": "± 827398",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13947482,
            "range": "± 43620",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 247602,
            "range": "± 9545",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23296442,
            "range": "± 272312",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85040,
            "range": "± 380",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 432,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 492,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 989005,
            "range": "± 93985",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1443328480,
            "range": "± 2753011",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 334374,
            "range": "± 6012",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 200620,
            "range": "± 1305",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84783,
            "range": "± 727",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 342706,
            "range": "± 14684",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 214448,
            "range": "± 2680",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85135,
            "range": "± 898",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 245656,
            "range": "± 7316",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 82108,
            "range": "± 632",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 336773,
            "range": "± 7309",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9396773,
            "range": "± 61665",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1151181,
            "range": "± 187947",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1200030619,
            "range": "± 42835589",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1200803153,
            "range": "± 37614483",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10116699408,
            "range": "± 164563012",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10107360849,
            "range": "± 166070156",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271890760058,
            "range": "± 2544901099",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 268885432612,
            "range": "± 2439407881",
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
        "date": 1793378834627,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14260971,
            "range": "± 157907",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43851628,
            "range": "± 951263",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67894415,
            "range": "± 1399294",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194618983,
            "range": "± 4048258",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 730340142,
            "range": "± 8176178",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268227620,
            "range": "± 931147",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2728233,
            "range": "± 52887",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 389277957,
            "range": "± 4686778",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1665507,
            "range": "± 7599",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3574,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4246,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1564039,
            "range": "± 13088",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1806418,
            "range": "± 13357",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200546958,
            "range": "± 3471662",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13724195166,
            "range": "± 465592091",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37763303,
            "range": "± 831912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13775602,
            "range": "± 19555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 252175,
            "range": "± 20443",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38003150,
            "range": "± 635719",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13932796,
            "range": "± 42182",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 246544,
            "range": "± 7734",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23279853,
            "range": "± 902181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88117,
            "range": "± 593",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 437,
            "range": "± 0",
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
            "value": 988634,
            "range": "± 11790",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1453911440,
            "range": "± 68713548",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 338928,
            "range": "± 6969",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 201419,
            "range": "± 1998",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86646,
            "range": "± 1501",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 339944,
            "range": "± 4171",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 215322,
            "range": "± 1910",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86055,
            "range": "± 1457",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 250381,
            "range": "± 4510",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84278,
            "range": "± 956",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 339567,
            "range": "± 8225",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9427811,
            "range": "± 132935",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1157926,
            "range": "± 117177",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1183091803,
            "range": "± 36982043",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1183092472,
            "range": "± 44856037",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10074056051,
            "range": "± 149371979",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10072401824,
            "range": "± 180643307",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271672372276,
            "range": "± 2479514098",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271738112941,
            "range": "± 2379889134",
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
        "date": 1793459059265,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8128368,
            "range": "± 329398",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26973712,
            "range": "± 796158",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40500931,
            "range": "± 1207558",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 119417734,
            "range": "± 3048614",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 393723253,
            "range": "± 48728348",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 139640994,
            "range": "± 2113223",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1859719,
            "range": "± 47430",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 219556952,
            "range": "± 6362157",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1065066,
            "range": "± 16810",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1812,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2102,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1023012,
            "range": "± 38860",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1188077,
            "range": "± 66722",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 125251814,
            "range": "± 2226827",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8050386841,
            "range": "± 349607293",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19136592,
            "range": "± 569242",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7584613,
            "range": "± 122804",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 125696,
            "range": "± 5419",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18833292,
            "range": "± 285593",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7718317,
            "range": "± 98750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 124710,
            "range": "± 3090",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 11558732,
            "range": "± 389648",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48154,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 211,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 218,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 612269,
            "range": "± 4957",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 807676221,
            "range": "± 3421444",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 198629,
            "range": "± 5025",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 124027,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50991,
            "range": "± 2469",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 187606,
            "range": "± 6373",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 128742,
            "range": "± 15651",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51436,
            "range": "± 1122",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 157874,
            "range": "± 6488",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50881,
            "range": "± 3033",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 209,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 210,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 189234,
            "range": "± 5721",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5117108,
            "range": "± 125418",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 583468,
            "range": "± 44942",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 666586937,
            "range": "± 10920671",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 649474644,
            "range": "± 11540305",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5311129340,
            "range": "± 73826911",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5412815829,
            "range": "± 70411370",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 148070885197,
            "range": "± 2240272145",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 151229972381,
            "range": "± 2423143398",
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
        "date": 1793550619854,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10779250,
            "range": "± 189696",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33430007,
            "range": "± 373749",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51771903,
            "range": "± 1458474",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 148646048,
            "range": "± 2799090",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616197634,
            "range": "± 491925",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222713660,
            "range": "± 3427961",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2534632,
            "range": "± 95947",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 318349937,
            "range": "± 349039",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1326870,
            "range": "± 1597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2819,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3377,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1258344,
            "range": "± 32303",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1398550,
            "range": "± 10043",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 159187350,
            "range": "± 790505",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10608346709,
            "range": "± 589470452",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29246574,
            "range": "± 13065",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10619957,
            "range": "± 47216",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 200956,
            "range": "± 2072",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29281815,
            "range": "± 8388",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10871345,
            "range": "± 17314",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 202326,
            "range": "± 1624",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16241340,
            "range": "± 27184",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 60470,
            "range": "± 913",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 355,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 398,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 852410,
            "range": "± 7555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 949436909,
            "range": "± 3202530",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 270914,
            "range": "± 3435",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 163697,
            "range": "± 1568",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 66125,
            "range": "± 843",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 270551,
            "range": "± 6433",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 175955,
            "range": "± 1429",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64671,
            "range": "± 804",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 200864,
            "range": "± 3631",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61975,
            "range": "± 352",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 3",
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
            "value": 245848,
            "range": "± 4575",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6181245,
            "range": "± 120666",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 806095,
            "range": "± 27961",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 874746733,
            "range": "± 8772076",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 873130456,
            "range": "± 5915776",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8035395801,
            "range": "± 35552945",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8071638158,
            "range": "± 52476397",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226612347413,
            "range": "± 4383032250",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 226740600023,
            "range": "± 1620598478",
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
        "date": 1793648589347,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14213302,
            "range": "± 165392",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43343283,
            "range": "± 700632",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67742465,
            "range": "± 1213025",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 195042982,
            "range": "± 11354808",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 728839085,
            "range": "± 11044736",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274697338,
            "range": "± 25574222",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2987044,
            "range": "± 53708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 393270020,
            "range": "± 9803279",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1670138,
            "range": "± 17294",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3570,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4233,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1583436,
            "range": "± 33637",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1810966,
            "range": "± 96945",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 190016139,
            "range": "± 813156",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14627821907,
            "range": "± 559380570",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38293837,
            "range": "± 942340",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13680779,
            "range": "± 43917",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 260009,
            "range": "± 22371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37566232,
            "range": "± 1121955",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13832207,
            "range": "± 1643525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 256056,
            "range": "± 28481",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23392181,
            "range": "± 198512",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 82275,
            "range": "± 437",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 373,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 434,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1072466,
            "range": "± 11376",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1375765226,
            "range": "± 23190860",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 333831,
            "range": "± 9286",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 203878,
            "range": "± 1674",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88229,
            "range": "± 738",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 333235,
            "range": "± 7519",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 218464,
            "range": "± 2693",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87652,
            "range": "± 3637",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 245341,
            "range": "± 5820",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84935,
            "range": "± 735",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 341100,
            "range": "± 8237",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9392310,
            "range": "± 598122",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1175791,
            "range": "± 39436",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1049741983,
            "range": "± 36830396",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1054851024,
            "range": "± 41884071",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9393695714,
            "range": "± 168692854",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9408565308,
            "range": "± 176385526",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 268746126593,
            "range": "± 2526943157",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 268625473484,
            "range": "± 2195394456",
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
        "date": 1793727915122,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13692304,
            "range": "± 732625",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42415670,
            "range": "± 476826",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66248156,
            "range": "± 1304291",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189227664,
            "range": "± 4938401",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 789062997,
            "range": "± 503370",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 282822090,
            "range": "± 1013818",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2937820,
            "range": "± 47488",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 405144302,
            "range": "± 225184",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1723620,
            "range": "± 13507",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4591,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5299,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1621880,
            "range": "± 10132",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1824171,
            "range": "± 10080",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 198884328,
            "range": "± 3886619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13687231708,
            "range": "± 753716252",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37751496,
            "range": "± 261212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13940893,
            "range": "± 51477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 328672,
            "range": "± 16758",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37734399,
            "range": "± 110294",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14265856,
            "range": "± 17154",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 322914,
            "range": "± 6850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21152187,
            "range": "± 36395",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78936,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 462,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 516,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1085682,
            "range": "± 12395",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1236833299,
            "range": "± 1207946",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 353054,
            "range": "± 4538",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 209249,
            "range": "± 2527",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 81247,
            "range": "± 867",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 354622,
            "range": "± 11693",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 229220,
            "range": "± 2316",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83229,
            "range": "± 1500",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 259771,
            "range": "± 3007",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79315,
            "range": "± 631",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 391,
            "range": "± 6",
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
            "value": 316633,
            "range": "± 8827",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7947122,
            "range": "± 83181",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1039106,
            "range": "± 67461",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1173188032,
            "range": "± 21198134",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1146119081,
            "range": "± 30565676",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9944882571,
            "range": "± 49202051",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9967795726,
            "range": "± 46821461",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 267854980202,
            "range": "± 2164727020",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271366348636,
            "range": "± 2899110376",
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
        "date": 1793811252181,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8366130,
            "range": "± 197924",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26799614,
            "range": "± 900586",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 41365258,
            "range": "± 856226",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 117264063,
            "range": "± 5237182",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 389773979,
            "range": "± 17254266",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 144302335,
            "range": "± 3365298",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1981857,
            "range": "± 193791",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 210712964,
            "range": "± 2307519",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1058271,
            "range": "± 18393",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1908,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2170,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1028215,
            "range": "± 87303",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1192353,
            "range": "± 21351",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 131255255,
            "range": "± 1472179",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8562329663,
            "range": "± 344035845",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19802108,
            "range": "± 387026",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7845248,
            "range": "± 142512",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 144032,
            "range": "± 3164",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20308271,
            "range": "± 457350",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8192501,
            "range": "± 75971",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 161993,
            "range": "± 7750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12372318,
            "range": "± 382564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48787,
            "range": "± 629",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 213,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 218,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 635569,
            "range": "± 4507",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 838194887,
            "range": "± 5791970",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 195727,
            "range": "± 4709",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 122442,
            "range": "± 4782",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 49223,
            "range": "± 1600",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 190924,
            "range": "± 13948",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 133287,
            "range": "± 4278",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 49889,
            "range": "± 2070",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 159605,
            "range": "± 4490",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50589,
            "range": "± 1083",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 215,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 217,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 201865,
            "range": "± 11405",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5399489,
            "range": "± 103951",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 637663,
            "range": "± 50948",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 679434507,
            "range": "± 12911623",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 683932630,
            "range": "± 14329254",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5623224749,
            "range": "± 88582403",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5552956834,
            "range": "± 140878260",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 149660810864,
            "range": "± 2395779747",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 152839500868,
            "range": "± 1577915660",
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
        "date": 1793902301463,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14064065,
            "range": "± 227025",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42792171,
            "range": "± 529563",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66931095,
            "range": "± 1060432",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 191208762,
            "range": "± 10808027",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 730934564,
            "range": "± 4612222",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268973987,
            "range": "± 27303963",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2822174,
            "range": "± 40117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 395374166,
            "range": "± 10186683",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1655653,
            "range": "± 7501",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4302,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4945,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1581350,
            "range": "± 18473",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1805296,
            "range": "± 88400",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189571528,
            "range": "± 990763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14865785571,
            "range": "± 332865203",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37026625,
            "range": "± 673342",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13670205,
            "range": "± 33094",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 252927,
            "range": "± 16782",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38224541,
            "range": "± 1476786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13818222,
            "range": "± 18458",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 258747,
            "range": "± 8938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23206080,
            "range": "± 580919",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85874,
            "range": "± 606",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 436,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 495,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1110782,
            "range": "± 25305",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1375924878,
            "range": "± 108073062",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 378125,
            "range": "± 11364",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 215871,
            "range": "± 1862",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89402,
            "range": "± 1604",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 375261,
            "range": "± 11860",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 233475,
            "range": "± 2289",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89459,
            "range": "± 10726",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 279098,
            "range": "± 11280",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86439,
            "range": "± 1254",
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
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 325447,
            "range": "± 20174",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8789795,
            "range": "± 419469",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1011721,
            "range": "± 39467",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1157717051,
            "range": "± 39149133",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1162576384,
            "range": "± 39258661",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10086490620,
            "range": "± 162361184",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10080010072,
            "range": "± 158832338",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 281310146398,
            "range": "± 1650700668",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 282220199726,
            "range": "± 2544077701",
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
        "date": 1793984924146,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10613139,
            "range": "± 505145",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32975640,
            "range": "± 386539",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51330344,
            "range": "± 776689",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 147341993,
            "range": "± 3498957",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616265024,
            "range": "± 7323037",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 221840970,
            "range": "± 1923882",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2305563,
            "range": "± 28023",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316829840,
            "range": "± 3352205",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1329056,
            "range": "± 3867",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2913,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3468,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1251898,
            "range": "± 19267",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1412349,
            "range": "± 23369",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154335394,
            "range": "± 1198786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10633347855,
            "range": "± 115217168",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29623306,
            "range": "± 1270517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10759709,
            "range": "± 37512",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 224148,
            "range": "± 2884",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29515035,
            "range": "± 184397",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10994638,
            "range": "± 68962",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 255535,
            "range": "± 13186",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16506422,
            "range": "± 765119",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62831,
            "range": "± 939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 357,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 394,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 836397,
            "range": "± 13613",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 970771467,
            "range": "± 4655768",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 280468,
            "range": "± 6187",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 163287,
            "range": "± 1937",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65729,
            "range": "± 911",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 280254,
            "range": "± 14255",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177312,
            "range": "± 2667",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65190,
            "range": "± 2636",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 207990,
            "range": "± 3311",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 64325,
            "range": "± 1198",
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
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 247443,
            "range": "± 7632",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6176463,
            "range": "± 202649",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 833238,
            "range": "± 71043",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 887400810,
            "range": "± 18902162",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 874553091,
            "range": "± 8818652",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7938289214,
            "range": "± 33286417",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7940550726,
            "range": "± 50907487",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 214830008255,
            "range": "± 3837511572",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 213473618508,
            "range": "± 3168897302",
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
        "date": 1794067887578,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10595311,
            "range": "± 507994",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32854096,
            "range": "± 535033",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51421692,
            "range": "± 888144",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 146751260,
            "range": "± 4150376",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629761983,
            "range": "± 3452210",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 220739625,
            "range": "± 1331015",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2254877,
            "range": "± 32406",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 329478952,
            "range": "± 6054696",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1318195,
            "range": "± 785",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3573,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4123,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1254914,
            "range": "± 35295",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1383637,
            "range": "± 18347",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154424096,
            "range": "± 539680",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10431493734,
            "range": "± 225348595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29626111,
            "range": "± 24811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10688242,
            "range": "± 16971",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 184308,
            "range": "± 5131",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29633254,
            "range": "± 18954",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10962177,
            "range": "± 17367",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 184913,
            "range": "± 2539",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16231533,
            "range": "± 10603",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65107,
            "range": "± 591",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 361,
            "range": "± 0",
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
            "value": 768440,
            "range": "± 4294",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 968070786,
            "range": "± 2615441",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265901,
            "range": "± 4017",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 159683,
            "range": "± 1446",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65614,
            "range": "± 986",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 264796,
            "range": "± 3942",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 172531,
            "range": "± 7356",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65420,
            "range": "± 481",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190284,
            "range": "± 2910",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 65534,
            "range": "± 686",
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
            "value": 248478,
            "range": "± 9568",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6168163,
            "range": "± 69585",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 821228,
            "range": "± 37423",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 864497351,
            "range": "± 7398146",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 864090391,
            "range": "± 2875834",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7999555407,
            "range": "± 24114661",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8000981060,
            "range": "± 22693602",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 231566530209,
            "range": "± 1925699189",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 232096321296,
            "range": "± 2780585022",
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
        "date": 1794160461315,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15120663,
            "range": "± 938185",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 46645130,
            "range": "± 704979",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 73683234,
            "range": "± 1573987",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 210152353,
            "range": "± 4446670",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 790228435,
            "range": "± 478451",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 312529547,
            "range": "± 606039",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3024265,
            "range": "± 32518",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 369897111,
            "range": "± 552017",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1800512,
            "range": "± 2870",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3935,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4696,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1756663,
            "range": "± 10457",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2027759,
            "range": "± 11500",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 259016724,
            "range": "± 1081611",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15356630081,
            "range": "± 237375876",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37691905,
            "range": "± 53577",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15430692,
            "range": "± 277305",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 225721,
            "range": "± 14966",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37786851,
            "range": "± 59185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15682610,
            "range": "± 55859",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 221896,
            "range": "± 6016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20460164,
            "range": "± 41961",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 80049,
            "range": "± 330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 390,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 472,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1124499,
            "range": "± 4296",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1684032744,
            "range": "± 35886026",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 331274,
            "range": "± 6422",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 211561,
            "range": "± 7920",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82319,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 330408,
            "range": "± 8850",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 225186,
            "range": "± 1583",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 82372,
            "range": "± 583",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 226745,
            "range": "± 10472",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79728,
            "range": "± 562",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 476,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 554,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 388829,
            "range": "± 9604",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10677526,
            "range": "± 298977",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1197985,
            "range": "± 30290",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1327880125,
            "range": "± 31495428",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1322165332,
            "range": "± 23003742",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12930242787,
            "range": "± 59885570",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12985482117,
            "range": "± 95129854",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 373685144608,
            "range": "± 9743495048",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 372429184956,
            "range": "± 6655397381",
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
        "date": 1794254779812,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13931029,
            "range": "± 998709",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43107302,
            "range": "± 806519",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67016197,
            "range": "± 1304995",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192083344,
            "range": "± 3803150",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 807318908,
            "range": "± 18361518",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 300263634,
            "range": "± 3602289",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3111218,
            "range": "± 63830",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 461465395,
            "range": "± 2390471",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1713214,
            "range": "± 24253",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4609,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5436,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1632215,
            "range": "± 72858",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1792353,
            "range": "± 31901",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 199294249,
            "range": "± 942630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13599233588,
            "range": "± 370128508",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38380783,
            "range": "± 169426",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14686887,
            "range": "± 30871",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 265357,
            "range": "± 7925",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38489415,
            "range": "± 177155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14981293,
            "range": "± 36644",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 267604,
            "range": "± 7409",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22337149,
            "range": "± 270022",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 79469,
            "range": "± 435",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 390,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 448,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1078530,
            "range": "± 17961",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1237821663,
            "range": "± 18115726",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 362039,
            "range": "± 3673",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 210680,
            "range": "± 3633",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 78971,
            "range": "± 1301",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 362045,
            "range": "± 3114",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 225904,
            "range": "± 10096",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 81094,
            "range": "± 1986",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 268741,
            "range": "± 3588",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 77701,
            "range": "± 1395",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 391,
            "range": "± 9",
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
            "value": 318078,
            "range": "± 29710",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7956059,
            "range": "± 102045",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1037255,
            "range": "± 57592",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1139303441,
            "range": "± 16580490",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1144450764,
            "range": "± 15165362",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9957470619,
            "range": "± 38404722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9970714348,
            "range": "± 42600973",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 266974198795,
            "range": "± 1988785131",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 267388021119,
            "range": "± 2501015008",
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
        "date": 1794336715096,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11958832,
            "range": "± 878392",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 37288419,
            "range": "± 2017193",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 54072906,
            "range": "± 2609276",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 161803593,
            "range": "± 8813260",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 532434923,
            "range": "± 9633110",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 199398673,
            "range": "± 5701896",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1987710,
            "range": "± 30199",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 289445520,
            "range": "± 10877642",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1625261,
            "range": "± 35095",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2795,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3258,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1542153,
            "range": "± 104771",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1773019,
            "range": "± 80893",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 202398832,
            "range": "± 6952379",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10842675448,
            "range": "± 1512173701",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 27158333,
            "range": "± 657823",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10215608,
            "range": "± 352598",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 232133,
            "range": "± 6531",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 27771923,
            "range": "± 1037017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10332279,
            "range": "± 267631",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 234541,
            "range": "± 4631",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16140911,
            "range": "± 661987",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 71504,
            "range": "± 1710",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 340,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 352,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 816428,
            "range": "± 34634",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1326720467,
            "range": "± 44696845",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 272048,
            "range": "± 11487",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 174986,
            "range": "± 7123",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 73382,
            "range": "± 2788",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 271796,
            "range": "± 13693",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 188445,
            "range": "± 6854",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 73928,
            "range": "± 2611",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 203945,
            "range": "± 12259",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 70082,
            "range": "± 2140",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 354,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 317745,
            "range": "± 37698",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8196378,
            "range": "± 498749",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 983970,
            "range": "± 78383",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 981871197,
            "range": "± 21243565",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 976115468,
            "range": "± 23163089",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8590429161,
            "range": "± 94151306",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8576866391,
            "range": "± 99801897",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 375959467746,
            "range": "± 6802310608",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 374149332742,
            "range": "± 6428597816",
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
        "date": 1794419883176,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14193229,
            "range": "± 1094383",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43546856,
            "range": "± 574098",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67815464,
            "range": "± 1268627",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194176048,
            "range": "± 3867883",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 766036777,
            "range": "± 17274665",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268968219,
            "range": "± 2866106",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2915753,
            "range": "± 53989",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 417270197,
            "range": "± 3122307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1673756,
            "range": "± 200512",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3562,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4243,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1577135,
            "range": "± 14107",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1771834,
            "range": "± 57595",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 202802401,
            "range": "± 19018557",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13757870871,
            "range": "± 346579795",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36549530,
            "range": "± 206033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13706030,
            "range": "± 75348",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 255576,
            "range": "± 10562",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36611211,
            "range": "± 468296",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13901561,
            "range": "± 47550",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 252735,
            "range": "± 6435",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22989137,
            "range": "± 1261764",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88205,
            "range": "± 1411",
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
            "value": 500,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1002548,
            "range": "± 5651",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1445119147,
            "range": "± 41641494",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 363324,
            "range": "± 11870",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 213961,
            "range": "± 2603",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 87647,
            "range": "± 1866",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 379417,
            "range": "± 28860",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 228997,
            "range": "± 3578",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86702,
            "range": "± 2232",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 277562,
            "range": "± 14282",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84952,
            "range": "± 1111",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 426,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 508,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 340498,
            "range": "± 7759",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9359877,
            "range": "± 290895",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1132598,
            "range": "± 129477",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1174076388,
            "range": "± 42059695",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1180680257,
            "range": "± 39559930",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10239228357,
            "range": "± 158959695",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10301473338,
            "range": "± 165700365",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 288049381201,
            "range": "± 969337497",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 288189077453,
            "range": "± 1874551148",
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
        "date": 1794508757781,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13959961,
            "range": "± 756886",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43193333,
            "range": "± 516700",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66949124,
            "range": "± 1500000",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193648749,
            "range": "± 3171951",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 791083358,
            "range": "± 262160",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 287768119,
            "range": "± 7350682",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3130786,
            "range": "± 37310",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 404885838,
            "range": "± 1515560",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1721463,
            "range": "± 6897",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3706,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4412,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1630444,
            "range": "± 51130",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812919,
            "range": "± 23349",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 205351236,
            "range": "± 3746809",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13638872605,
            "range": "± 117460391",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37971056,
            "range": "± 63179",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14093953,
            "range": "± 94619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 330126,
            "range": "± 23031",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38017059,
            "range": "± 733443",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14434582,
            "range": "± 186500",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 272597,
            "range": "± 11359",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21095056,
            "range": "± 517378",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 83549,
            "range": "± 777",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 475,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 528,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1025175,
            "range": "± 12704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1253690258,
            "range": "± 7029272",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 350827,
            "range": "± 4364",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 211030,
            "range": "± 13216",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84587,
            "range": "± 2458",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 357305,
            "range": "± 9150",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 229892,
            "range": "± 3424",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83954,
            "range": "± 3025",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 255496,
            "range": "± 14889",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81155,
            "range": "± 1261",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 450,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 502,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 324460,
            "range": "± 22332",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8057049,
            "range": "± 351305",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1121961,
            "range": "± 62392",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1178664486,
            "range": "± 27481512",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1175698375,
            "range": "± 35716520",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9937142158,
            "range": "± 45391082",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9982040978,
            "range": "± 67852319",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 262126555764,
            "range": "± 1794702760",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 261547083434,
            "range": "± 2538244336",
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
        "date": 1794593144493,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13950256,
            "range": "± 185751",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42785896,
            "range": "± 1558527",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66397971,
            "range": "± 1136711",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190835369,
            "range": "± 3595013",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 768373094,
            "range": "± 39194131",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301785764,
            "range": "± 6136806",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3049048,
            "range": "± 42495",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 499826985,
            "range": "± 41746435",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1651882,
            "range": "± 20357",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3650,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4347,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1569193,
            "range": "± 40538",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1785005,
            "range": "± 22388",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 188411353,
            "range": "± 1390236",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13664946949,
            "range": "± 581934359",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37818423,
            "range": "± 860805",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14222605,
            "range": "± 119330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 406052,
            "range": "± 87168",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38216885,
            "range": "± 380155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14631466,
            "range": "± 1218376",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 344293,
            "range": "± 71332",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21109351,
            "range": "± 330287",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86359,
            "range": "± 616",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 440,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 500,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 998352,
            "range": "± 11486",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1443376810,
            "range": "± 9726713",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 348690,
            "range": "± 9470",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 205505,
            "range": "± 2586",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90125,
            "range": "± 1835",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 351310,
            "range": "± 10461",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 220716,
            "range": "± 5052",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 90602,
            "range": "± 3463",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 267407,
            "range": "± 12179",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88269,
            "range": "± 1230",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 324155,
            "range": "± 14027",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8841583,
            "range": "± 518153",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1152309,
            "range": "± 44444",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1126443463,
            "range": "± 39980949",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1076431357,
            "range": "± 49880324",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9648017004,
            "range": "± 182751477",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9528605306,
            "range": "± 183897286",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280265564459,
            "range": "± 1692101602",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 281155173964,
            "range": "± 1084596317",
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
        "date": 1794678273178,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15267901,
            "range": "± 209004",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 46918536,
            "range": "± 853499",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74687768,
            "range": "± 1452507",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 210482942,
            "range": "± 4917978",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 793229039,
            "range": "± 675693",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 321092918,
            "range": "± 2444236",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3157934,
            "range": "± 22654",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 372918275,
            "range": "± 1061618",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1813333,
            "range": "± 6485",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3930,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4699,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1723694,
            "range": "± 56492",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2072009,
            "range": "± 18000",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 259233388,
            "range": "± 3455681",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15549580726,
            "range": "± 304149129",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36564869,
            "range": "± 244053",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15575458,
            "range": "± 101619",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 247181,
            "range": "± 8064",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36462395,
            "range": "± 80836",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15793067,
            "range": "± 43872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 245973,
            "range": "± 4635",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19554535,
            "range": "± 65183",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 82516,
            "range": "± 2130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 469,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 561,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1158505,
            "range": "± 5401",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1674987800,
            "range": "± 6035012",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 321858,
            "range": "± 7927",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 215707,
            "range": "± 16483",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 85466,
            "range": "± 1042",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 332539,
            "range": "± 6407",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 229271,
            "range": "± 2529",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 84643,
            "range": "± 930",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 214796,
            "range": "± 9877",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 82394,
            "range": "± 555",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 469,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 551,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 398792,
            "range": "± 19996",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10776913,
            "range": "± 196724",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1219961,
            "range": "± 39031",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1483558367,
            "range": "± 26842522",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1468321869,
            "range": "± 35365342",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12832390884,
            "range": "± 97961128",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12864932925,
            "range": "± 86400642",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 373397538001,
            "range": "± 659216883",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 373581381271,
            "range": "± 765528910",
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
        "date": 1794763884521,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13998914,
            "range": "± 481163",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42901733,
            "range": "± 706131",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66968217,
            "range": "± 2697575",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192473630,
            "range": "± 4458548",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 803897646,
            "range": "± 28600233",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 296926687,
            "range": "± 3170101",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3379185,
            "range": "± 61417",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 491768233,
            "range": "± 19482909",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1664826,
            "range": "± 12459",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4256,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4937,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1568890,
            "range": "± 20412",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1827454,
            "range": "± 24320",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200223189,
            "range": "± 2061605",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15363525728,
            "range": "± 1001717899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36928461,
            "range": "± 903704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13854072,
            "range": "± 68754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 268642,
            "range": "± 4661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38336387,
            "range": "± 802150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14020764,
            "range": "± 123031",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 274095,
            "range": "± 8324",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23522403,
            "range": "± 706394",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87644,
            "range": "± 552",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 373,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 436,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1095789,
            "range": "± 16139",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1478034472,
            "range": "± 9748466",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 348843,
            "range": "± 8786",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 204639,
            "range": "± 3430",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89484,
            "range": "± 1559",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 350642,
            "range": "± 10604",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 219802,
            "range": "± 5033",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89625,
            "range": "± 2079",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 258118,
            "range": "± 10111",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87652,
            "range": "± 6180",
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
            "value": 491,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 324179,
            "range": "± 19481",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8809578,
            "range": "± 217582",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1142911,
            "range": "± 87250",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1057532285,
            "range": "± 39093894",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1058346788,
            "range": "± 38578238",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9753897641,
            "range": "± 166075142",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9796275313,
            "range": "± 147856689",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 283122203463,
            "range": "± 809651198",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 283933840964,
            "range": "± 998612269",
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
        "date": 1794861847244,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11200795,
            "range": "± 529707",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32829356,
            "range": "± 689547",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51351394,
            "range": "± 1131724",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 140533385,
            "range": "± 4481041",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 663503407,
            "range": "± 5521261",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224189386,
            "range": "± 5103160",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2650647,
            "range": "± 33838",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 377943964,
            "range": "± 3166417",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1550899,
            "range": "± 15604",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3562,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3901,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1479796,
            "range": "± 30784",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1943653,
            "range": "± 20513",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 188975911,
            "range": "± 2867333",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10345742885,
            "range": "± 191908963",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29677918,
            "range": "± 496378",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10117043,
            "range": "± 68078",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 215493,
            "range": "± 2603",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29804450,
            "range": "± 533968",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10436183,
            "range": "± 73660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 216827,
            "range": "± 4562",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16313661,
            "range": "± 231656",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 76940,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 350,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 358,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 796709,
            "range": "± 4664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1205528042,
            "range": "± 3837007",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 241175,
            "range": "± 5759",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 173923,
            "range": "± 2238",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 81433,
            "range": "± 993",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 240140,
            "range": "± 6174",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 184913,
            "range": "± 2957",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 81394,
            "range": "± 1043",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 184241,
            "range": "± 5941",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 78627,
            "range": "± 1309",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 338,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 347,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 292657,
            "range": "± 11775",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8555272,
            "range": "± 284385",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 890076,
            "range": "± 42256",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 899197607,
            "range": "± 19355559",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 903951832,
            "range": "± 17636516",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11073349443,
            "range": "± 96053736",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11143853270,
            "range": "± 88474776",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 428194410001,
            "range": "± 3580018217",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 431232610027,
            "range": "± 2319907592",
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
        "date": 1794944464925,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14180881,
            "range": "± 790169",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43348149,
            "range": "± 508141",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67863225,
            "range": "± 1989218",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194787198,
            "range": "± 4747362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 791785570,
            "range": "± 16074860",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274897213,
            "range": "± 3488437",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3334152,
            "range": "± 132899",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 395114941,
            "range": "± 21897001",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1668385,
            "range": "± 40412",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3626,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4338,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1581738,
            "range": "± 44748",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1788717,
            "range": "± 42046",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200229866,
            "range": "± 963787",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13433564213,
            "range": "± 835388579",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39440103,
            "range": "± 492638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15180177,
            "range": "± 36784",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 305979,
            "range": "± 16611",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39613711,
            "range": "± 405825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15462842,
            "range": "± 65859",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 334705,
            "range": "± 27763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23644810,
            "range": "± 134794",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 83937,
            "range": "± 7349",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 443,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 501,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 966277,
            "range": "± 23128",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1362907543,
            "range": "± 21249981",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 339850,
            "range": "± 7025",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 203796,
            "range": "± 4828",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 87655,
            "range": "± 1829",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 340195,
            "range": "± 6352",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 216570,
            "range": "± 6180",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88873,
            "range": "± 1759",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 252566,
            "range": "± 6523",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86771,
            "range": "± 14778",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 327263,
            "range": "± 10867",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9222620,
            "range": "± 259619",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1008473,
            "range": "± 39235",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1173324498,
            "range": "± 40776098",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1189099974,
            "range": "± 42749431",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10087839252,
            "range": "± 175589808",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10117183343,
            "range": "± 203499212",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 278753847138,
            "range": "± 2607279330",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 280610184088,
            "range": "± 855840024",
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
        "date": 1795027259487,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10524237,
            "range": "± 160680",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32460229,
            "range": "± 398769",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51014003,
            "range": "± 995385",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 143454876,
            "range": "± 3649249",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 661995480,
            "range": "± 7151546",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227590093,
            "range": "± 1807346",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2822321,
            "range": "± 36547",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359700871,
            "range": "± 1791760",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1324513,
            "range": "± 20099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3580,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4136,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1250900,
            "range": "± 7705",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1408738,
            "range": "± 26657",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154340714,
            "range": "± 2869718",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10544080145,
            "range": "± 143107370",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29069994,
            "range": "± 52698",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10662572,
            "range": "± 26372",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 240406,
            "range": "± 21547",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28959224,
            "range": "± 30970",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10950050,
            "range": "± 54325",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 251981,
            "range": "± 18466",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16482995,
            "range": "± 72667",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64048,
            "range": "± 731",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 362,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 404,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795232,
            "range": "± 9150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 970360645,
            "range": "± 5773128",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 267604,
            "range": "± 6442",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162426,
            "range": "± 1810",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67321,
            "range": "± 1012",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 268024,
            "range": "± 2776",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 173689,
            "range": "± 2279",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64990,
            "range": "± 1691",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 192283,
            "range": "± 3018",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 64429,
            "range": "± 1177",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 303,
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
            "value": 245601,
            "range": "± 8730",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6186572,
            "range": "± 204363",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 861670,
            "range": "± 25040",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 883155003,
            "range": "± 16169832",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 885609039,
            "range": "± 16585952",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8120171503,
            "range": "± 86532237",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8118871667,
            "range": "± 77937818",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 228214740048,
            "range": "± 4905939051",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231785268838,
            "range": "± 6133810044",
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
        "date": 1795118978988,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15243875,
            "range": "± 867247",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 46898177,
            "range": "± 829493",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74330166,
            "range": "± 1717149",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 210426139,
            "range": "± 4146755",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 798943968,
            "range": "± 1471035",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 314163598,
            "range": "± 3519820",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2945641,
            "range": "± 31324",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 368804560,
            "range": "± 415417",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1805676,
            "range": "± 40437",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4042,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4793,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1725060,
            "range": "± 49102",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2015155,
            "range": "± 8847",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 258849849,
            "range": "± 3717625",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15495259291,
            "range": "± 59619165",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36417195,
            "range": "± 136513",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15476254,
            "range": "± 86048",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 273358,
            "range": "± 5512",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36517243,
            "range": "± 78344",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15757970,
            "range": "± 54097",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 268688,
            "range": "± 5192",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19439446,
            "range": "± 73094",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 80048,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 471,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 553,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1141408,
            "range": "± 7464",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1683055843,
            "range": "± 4403676",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 318630,
            "range": "± 10447",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 213229,
            "range": "± 21962",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 83542,
            "range": "± 983",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 320337,
            "range": "± 6025",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 234965,
            "range": "± 6113",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83673,
            "range": "± 953",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 222802,
            "range": "± 8673",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81880,
            "range": "± 974",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 387,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 465,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 394140,
            "range": "± 16866",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10688204,
            "range": "± 102166",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1217115,
            "range": "± 35416",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1471293695,
            "range": "± 40431697",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1509798445,
            "range": "± 13391987",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12817017871,
            "range": "± 88452862",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12790170329,
            "range": "± 39133319",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 367385780755,
            "range": "± 1914466384",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 373817362475,
            "range": "± 1129243268",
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
        "date": 1795202077565,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10149869,
            "range": "± 200632",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29967111,
            "range": "± 958486",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48038676,
            "range": "± 1493476",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 130411371,
            "range": "± 2983904",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 631981429,
            "range": "± 3134535",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 191096742,
            "range": "± 4476300",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1895109,
            "range": "± 16921",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 393028281,
            "range": "± 11477850",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1386479,
            "range": "± 5057",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3301,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3672,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1298778,
            "range": "± 35283",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1627997,
            "range": "± 13387",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 173831195,
            "range": "± 585529",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9322542493,
            "range": "± 217359962",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26749099,
            "range": "± 892324",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8731191,
            "range": "± 21286",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 177912,
            "range": "± 1167",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26215587,
            "range": "± 632383",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9006821,
            "range": "± 43123",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 177880,
            "range": "± 1742",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13272285,
            "range": "± 71964",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48642,
            "range": "± 238",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 319,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 322,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 697188,
            "range": "± 6889",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1096299334,
            "range": "± 5909187",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218788,
            "range": "± 3264",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 150616,
            "range": "± 1997",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 52445,
            "range": "± 896",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 221031,
            "range": "± 5353",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 158819,
            "range": "± 1963",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 53338,
            "range": "± 733",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 157747,
            "range": "± 3227",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 51985,
            "range": "± 740",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 256,
            "range": "± 1",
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
            "value": 263463,
            "range": "± 8315",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7186224,
            "range": "± 103688",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831192,
            "range": "± 43601",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 799879327,
            "range": "± 13630772",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 807798539,
            "range": "± 11512434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9798278844,
            "range": "± 542349834",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7799652698,
            "range": "± 932581851",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 356702466448,
            "range": "± 8681610253",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 359220978802,
            "range": "± 4192360634",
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
        "date": 1795284011573,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14390502,
            "range": "± 924162",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44299385,
            "range": "± 621153",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68291159,
            "range": "± 2255229",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198224284,
            "range": "± 12810804",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 812670640,
            "range": "± 32449614",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 277978441,
            "range": "± 3337543",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2876510,
            "range": "± 64496",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 488032760,
            "range": "± 1267084",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1676443,
            "range": "± 10080",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3794,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4455,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1573242,
            "range": "± 101657",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1780398,
            "range": "± 17174",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 199842317,
            "range": "± 1068685",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13374349304,
            "range": "± 308531484",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 40676998,
            "range": "± 752774",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15045059,
            "range": "± 164238",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 246451,
            "range": "± 3352",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40594623,
            "range": "± 1601289",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 18132403,
            "range": "± 1984172",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 242528,
            "range": "± 4316",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26454850,
            "range": "± 59193",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 84926,
            "range": "± 483",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 436,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 497,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 962593,
            "range": "± 20143",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1360484331,
            "range": "± 8550887",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 350970,
            "range": "± 7667",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 211448,
            "range": "± 2437",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88103,
            "range": "± 2448",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352293,
            "range": "± 10485",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 224771,
            "range": "± 3055",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87700,
            "range": "± 1466",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 263932,
            "range": "± 6940",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83585,
            "range": "± 1423",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 429,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 328638,
            "range": "± 8819",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9203631,
            "range": "± 153773",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1010855,
            "range": "± 58482",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1051394228,
            "range": "± 42497747",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1052480976,
            "range": "± 44642944",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9567445664,
            "range": "± 219731569",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9495259394,
            "range": "± 201028889",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 268680166314,
            "range": "± 2587506786",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 268240673948,
            "range": "± 1237893921",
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
        "date": 1795372267875,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10383636,
            "range": "± 727427",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30958892,
            "range": "± 638316",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48513443,
            "range": "± 1353454",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133607516,
            "range": "± 3659985",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 573407655,
            "range": "± 1379045",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 173878997,
            "range": "± 1665303",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1865916,
            "range": "± 16085",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 271689082,
            "range": "± 6710571",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1364592,
            "range": "± 6055",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3090,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3394,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1292219,
            "range": "± 17202",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1593170,
            "range": "± 22997",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 173500974,
            "range": "± 625344",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9693550309,
            "range": "± 72641318",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26362229,
            "range": "± 548931",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8753299,
            "range": "± 21529",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 173849,
            "range": "± 1276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26160905,
            "range": "± 173744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9044686,
            "range": "± 64621",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 173354,
            "range": "± 1210",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15079136,
            "range": "± 125629",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49022,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 256,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 260,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 748719,
            "range": "± 6053",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1107370867,
            "range": "± 4931065",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 224751,
            "range": "± 3180",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 150876,
            "range": "± 1464",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50860,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222751,
            "range": "± 3000",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 160298,
            "range": "± 1921",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50812,
            "range": "± 512",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 160705,
            "range": "± 3623",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49174,
            "range": "± 651",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 271,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 274,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 261847,
            "range": "± 13856",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7098724,
            "range": "± 88670",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 731686,
            "range": "± 111925",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 803578675,
            "range": "± 12096647",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 807042422,
            "range": "± 10544704",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9492981303,
            "range": "± 842917699",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10002909596,
            "range": "± 64545201",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 383473711312,
            "range": "± 13322028678",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 361028253360,
            "range": "± 9078717075",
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
        "date": 1795472304618,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10334697,
            "range": "± 218149",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30888490,
            "range": "± 791055",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48299171,
            "range": "± 1287647",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133181009,
            "range": "± 4269605",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 568157067,
            "range": "± 2666208",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 174682385,
            "range": "± 2234250",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2241846,
            "range": "± 40264",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 270081808,
            "range": "± 12210483",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1379760,
            "range": "± 5696",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3230,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3528,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1298253,
            "range": "± 32744",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1610768,
            "range": "± 24543",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 174993920,
            "range": "± 760814",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9850300766,
            "range": "± 728567548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28726922,
            "range": "± 157180",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8966760,
            "range": "± 67310",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 200565,
            "range": "± 1702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29215007,
            "range": "± 190744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9189472,
            "range": "± 211126",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 200257,
            "range": "± 1507",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16852142,
            "range": "± 709917",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49165,
            "range": "± 606",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 263,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 269,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 753482,
            "range": "± 2185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1124215289,
            "range": "± 4972970",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 226383,
            "range": "± 3321",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 153164,
            "range": "± 1627",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51551,
            "range": "± 1021",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 225616,
            "range": "± 3147",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 161377,
            "range": "± 2008",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51863,
            "range": "± 1112",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 162691,
            "range": "± 2502",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49667,
            "range": "± 1905",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 272,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 277,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 262394,
            "range": "± 8221",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7123397,
            "range": "± 158622",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 738424,
            "range": "± 38717",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 793021267,
            "range": "± 10374981",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 798547072,
            "range": "± 10108328",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7776294034,
            "range": "± 994710544",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8657549267,
            "range": "± 1122050788",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 356611859952,
            "range": "± 5520030286",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 357204666495,
            "range": "± 6485445175",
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
        "date": 1795557830209,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10347952,
            "range": "± 543496",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30929213,
            "range": "± 496260",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48477519,
            "range": "± 1265136",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133153756,
            "range": "± 3329291",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 596759492,
            "range": "± 3050027",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 176699807,
            "range": "± 1579351",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2002305,
            "range": "± 42327",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 278149834,
            "range": "± 8949116",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1382780,
            "range": "± 5636",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3184,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3536,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1354085,
            "range": "± 25378",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1689280,
            "range": "± 21486",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 173916450,
            "range": "± 733470",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9271498623,
            "range": "± 847267488",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28540915,
            "range": "± 230859",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11714790,
            "range": "± 897030",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211736,
            "range": "± 1161",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28321117,
            "range": "± 380570",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12005413,
            "range": "± 71276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 211075,
            "range": "± 867",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15626771,
            "range": "± 199870",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48324,
            "range": "± 621",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 317,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 318,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 682161,
            "range": "± 2393",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1131864325,
            "range": "± 2109869",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 227072,
            "range": "± 4505",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 153026,
            "range": "± 1266",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51805,
            "range": "± 1182",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 227523,
            "range": "± 3839",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 162517,
            "range": "± 2288",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51494,
            "range": "± 904",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 160631,
            "range": "± 2826",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49177,
            "range": "± 1351",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 272,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 278,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 259920,
            "range": "± 7556",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7135582,
            "range": "± 81861",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 736150,
            "range": "± 54908",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 802940024,
            "range": "± 13258798",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 803713335,
            "range": "± 11775132",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8953422345,
            "range": "± 833157347",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9994033023,
            "range": "± 131198417",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 362025556321,
            "range": "± 7318268035",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 360827183558,
            "range": "± 8765114581",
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
        "date": 1795637559206,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10850685,
            "range": "± 125331",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33699877,
            "range": "± 583411",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52570283,
            "range": "± 2100157",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 149874688,
            "range": "± 2700116",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 618024488,
            "range": "± 2255432",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 226228115,
            "range": "± 1761961",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2508249,
            "range": "± 105924",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316009596,
            "range": "± 3664952",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1334181,
            "range": "± 6015",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3572,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4131,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1257205,
            "range": "± 14898",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1391604,
            "range": "± 10557",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154116009,
            "range": "± 1047444",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10853259525,
            "range": "± 315045902",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30817077,
            "range": "± 300758",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11264536,
            "range": "± 97302",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 226550,
            "range": "± 18561",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30859837,
            "range": "± 46395",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11556318,
            "range": "± 42996",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 215611,
            "range": "± 5451",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18892405,
            "range": "± 69446",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 63281,
            "range": "± 1563",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 311,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 356,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 828090,
            "range": "± 15201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 980157650,
            "range": "± 6583189",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 278762,
            "range": "± 4985",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 164694,
            "range": "± 2923",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65807,
            "range": "± 1007",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 286716,
            "range": "± 9093",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 179161,
            "range": "± 2025",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67310,
            "range": "± 928",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 214718,
            "range": "± 5212",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 64687,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 363,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 406,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 248781,
            "range": "± 5736",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6246986,
            "range": "± 191329",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 810932,
            "range": "± 26446",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 877159405,
            "range": "± 7456406",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 874845886,
            "range": "± 6798740",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8035874869,
            "range": "± 44072748",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8002613635,
            "range": "± 37714425",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 224411134685,
            "range": "± 2999946503",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 223982313540,
            "range": "± 2579404231",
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
        "date": 1795723174472,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10776240,
            "range": "± 141343",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33272562,
            "range": "± 446289",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52368829,
            "range": "± 924188",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 148812507,
            "range": "± 3512876",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617413661,
            "range": "± 5789848",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222422758,
            "range": "± 2036871",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2611632,
            "range": "± 91892",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 317792664,
            "range": "± 3255523",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1320966,
            "range": "± 9823",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3575,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4131,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1250891,
            "range": "± 30355",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1409016,
            "range": "± 24317",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154204944,
            "range": "± 3347429",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10855482772,
            "range": "± 180576714",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30729580,
            "range": "± 420853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11289890,
            "range": "± 52049",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211386,
            "range": "± 9556",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30651507,
            "range": "± 53527",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11590072,
            "range": "± 36037",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 217137,
            "range": "± 9182",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18334398,
            "range": "± 39189",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62103,
            "range": "± 537",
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
            "value": 346,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 813262,
            "range": "± 14121",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 997736037,
            "range": "± 23086958",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 267234,
            "range": "± 3998",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 160100,
            "range": "± 3088",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 63434,
            "range": "± 3533",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266373,
            "range": "± 3696",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 172249,
            "range": "± 2250",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 63631,
            "range": "± 1483",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 197350,
            "range": "± 5731",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 62286,
            "range": "± 996",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 364,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 405,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 247815,
            "range": "± 13845",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6225968,
            "range": "± 181229",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 800545,
            "range": "± 43663",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 877720416,
            "range": "± 8049976",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 878015828,
            "range": "± 7955730",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8123981533,
            "range": "± 28947647",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8130330936,
            "range": "± 36488803",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 229122475133,
            "range": "± 4024748178",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 229865118778,
            "range": "± 3164366222",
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
        "date": 1795810328989,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14434616,
            "range": "± 868800",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44369685,
            "range": "± 765027",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68516418,
            "range": "± 2231448",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 197201828,
            "range": "± 3990409",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 727280467,
            "range": "± 3142107",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 277484824,
            "range": "± 3033792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2818825,
            "range": "± 43973",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 454372896,
            "range": "± 5753048",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1664332,
            "range": "± 11269",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4352,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5064,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1568966,
            "range": "± 42608",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1792003,
            "range": "± 29885",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 188456398,
            "range": "± 12823673",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14807119590,
            "range": "± 256619582",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42637097,
            "range": "± 1753291",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16040895,
            "range": "± 340195",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 277053,
            "range": "± 6374",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 42986792,
            "range": "± 1285150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16023646,
            "range": "± 236351",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 278451,
            "range": "± 3850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 28673222,
            "range": "± 711930",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87335,
            "range": "± 600",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 381,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 440,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1112643,
            "range": "± 10257",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1486363483,
            "range": "± 8308619",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 366209,
            "range": "± 9823",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 215389,
            "range": "± 13371",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86113,
            "range": "± 1723",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 368708,
            "range": "± 10346",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 230313,
            "range": "± 3698",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89146,
            "range": "± 1256",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 272907,
            "range": "± 12333",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86705,
            "range": "± 6566",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 430,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 329987,
            "range": "± 7206",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9226823,
            "range": "± 585639",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1023741,
            "range": "± 72429",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1144223415,
            "range": "± 38353018",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1142968013,
            "range": "± 36135699",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10024569745,
            "range": "± 164239530",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10027926887,
            "range": "± 158759828",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 273171056986,
            "range": "± 1910058442",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 276285918781,
            "range": "± 2437100263",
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
        "date": 1795895752405,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12858726,
            "range": "± 661683",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39220861,
            "range": "± 688523",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60453689,
            "range": "± 1473043",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 174189617,
            "range": "± 5115610",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 612029120,
            "range": "± 2486083",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223520969,
            "range": "± 6659798",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2677789,
            "range": "± 35147",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 325783183,
            "range": "± 3053871",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1863255,
            "range": "± 8149",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3903,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4151,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1774358,
            "range": "± 10643",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2293983,
            "range": "± 58471",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 233412264,
            "range": "± 1065437",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12224294470,
            "range": "± 68740240",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31536611,
            "range": "± 79054",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11540028,
            "range": "± 107616",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 278028,
            "range": "± 3665",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31372300,
            "range": "± 222783",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12113979,
            "range": "± 106227",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 276885,
            "range": "± 4100",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21041436,
            "range": "± 68456",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 81287,
            "range": "± 260",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 394,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 399,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 914735,
            "range": "± 7223",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1489469181,
            "range": "± 3706431",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 274708,
            "range": "± 3676",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 189601,
            "range": "± 2165",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84333,
            "range": "± 983",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 274343,
            "range": "± 4370",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 206540,
            "range": "± 3393",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 84126,
            "range": "± 744",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 216784,
            "range": "± 3081",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81185,
            "range": "± 939",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 442,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 447,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 362648,
            "range": "± 12143",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9677485,
            "range": "± 184436",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1087410,
            "range": "± 84067",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1075744467,
            "range": "± 16718915",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1076145159,
            "range": "± 19492633",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11844411830,
            "range": "± 85369318",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11889317920,
            "range": "± 125925178",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 419504369689,
            "range": "± 4871037629",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 414553567252,
            "range": "± 2951726738",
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
        "date": 1795980755615,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10263847,
            "range": "± 544968",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30173226,
            "range": "± 627336",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48094862,
            "range": "± 1352780",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 131610531,
            "range": "± 5629598",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 599769609,
            "range": "± 2679180",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 179222047,
            "range": "± 1887930",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2352372,
            "range": "± 38526",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 275312600,
            "range": "± 1533032",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1379273,
            "range": "± 6329",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3112,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3469,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1324250,
            "range": "± 12886",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1711882,
            "range": "± 24847",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 174386521,
            "range": "± 1085185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9426811876,
            "range": "± 42659761",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30879649,
            "range": "± 171347",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9340640,
            "range": "± 63488",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211985,
            "range": "± 2078",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30434365,
            "range": "± 260950",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9738655,
            "range": "± 96750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 211505,
            "range": "± 1808",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19519793,
            "range": "± 106292",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 50381,
            "range": "± 201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 318,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 323,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 732270,
            "range": "± 2865",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1118553022,
            "range": "± 2417255",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214399,
            "range": "± 3557",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 151001,
            "range": "± 2948",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51590,
            "range": "± 883",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 212335,
            "range": "± 2926",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 158322,
            "range": "± 2291",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51468,
            "range": "± 1431",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 148391,
            "range": "± 2596",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49506,
            "range": "± 1063",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 316,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 324,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 266619,
            "range": "± 8121",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7848232,
            "range": "± 51831",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 808371,
            "range": "± 44684",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 805008969,
            "range": "± 7789841",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 810709556,
            "range": "± 8751754",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9967404297,
            "range": "± 102830532",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9958016158,
            "range": "± 200057780",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 383527386443,
            "range": "± 5209008683",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 373173886414,
            "range": "± 9410552919",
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
        "date": 1796079194672,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13540505,
            "range": "± 766135",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41371023,
            "range": "± 450606",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65688409,
            "range": "± 2164798",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 185290842,
            "range": "± 3324313",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 790668659,
            "range": "± 455878",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 289288691,
            "range": "± 4434665",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2662364,
            "range": "± 34709",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 405241340,
            "range": "± 5157495",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1706648,
            "range": "± 16445",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4578,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5288,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1618508,
            "range": "± 22514",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1819082,
            "range": "± 51652",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 198997368,
            "range": "± 1218098",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13543361292,
            "range": "± 109615853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39742957,
            "range": "± 101462",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14675423,
            "range": "± 54663",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 234498,
            "range": "± 5215",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39732183,
            "range": "± 32818",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15015394,
            "range": "± 103715",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 238138,
            "range": "± 4632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23649218,
            "range": "± 75736",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 81113,
            "range": "± 1096",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 456,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 509,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1010689,
            "range": "± 10666",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1242670167,
            "range": "± 17391159",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 345646,
            "range": "± 5451",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 217974,
            "range": "± 1690",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82002,
            "range": "± 2207",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 346207,
            "range": "± 2837",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 237000,
            "range": "± 8474",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85500,
            "range": "± 1451",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 249485,
            "range": "± 2846",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 82514,
            "range": "± 1875",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 449,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 503,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 317822,
            "range": "± 24930",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7955591,
            "range": "± 109772",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1036693,
            "range": "± 47452",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1118106943,
            "range": "± 5957030",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1118357165,
            "range": "± 6603324",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9940404972,
            "range": "± 35977089",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9943945570,
            "range": "± 28950116",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 273052841068,
            "range": "± 2916408784",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271724911813,
            "range": "± 3274263941",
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
        "date": 1796190498302,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9030199,
            "range": "± 229954",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28982888,
            "range": "± 722772",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44081135,
            "range": "± 989410",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 128380178,
            "range": "± 3708484",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 409438055,
            "range": "± 7170768",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 183541729,
            "range": "± 4089888",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1942355,
            "range": "± 33096",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 264325322,
            "range": "± 19801572",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1182253,
            "range": "± 16627",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2098,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2401,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1080796,
            "range": "± 26283",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1267236,
            "range": "± 18228",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 139912006,
            "range": "± 2116152",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8707816565,
            "range": "± 143190277",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22367227,
            "range": "± 821153",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8183945,
            "range": "± 125633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 144878,
            "range": "± 2467",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22417122,
            "range": "± 445090",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8316432,
            "range": "± 85951",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 144964,
            "range": "± 1915",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12835281,
            "range": "± 547672",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 52127,
            "range": "± 938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 228,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 238,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 613129,
            "range": "± 11502",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 885728219,
            "range": "± 8893036",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 204179,
            "range": "± 7856",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 126664,
            "range": "± 4556",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 55614,
            "range": "± 1347",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 202569,
            "range": "± 5005",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 136431,
            "range": "± 2470",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 56196,
            "range": "± 977",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 162806,
            "range": "± 3484",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 55005,
            "range": "± 1113",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 235,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 239,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 210336,
            "range": "± 21114",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5693239,
            "range": "± 205847",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 642256,
            "range": "± 35212",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 657716725,
            "range": "± 11388322",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 654648770,
            "range": "± 8730726",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5492678714,
            "range": "± 53092505",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5407774413,
            "range": "± 81883714",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 152472902546,
            "range": "± 3444836538",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 153236930486,
            "range": "± 3178249604",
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
        "date": 1796298132294,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14441537,
            "range": "± 287134",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44404322,
            "range": "± 2788817",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 70642051,
            "range": "± 2448589",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 200741971,
            "range": "± 4992658",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 835075948,
            "range": "± 11643909",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 283541046,
            "range": "± 3344584",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2842608,
            "range": "± 41739",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 485951541,
            "range": "± 12599896",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1667788,
            "range": "± 12952",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4301,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4978,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1559149,
            "range": "± 13678",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1805199,
            "range": "± 18752",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200394575,
            "range": "± 1722769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15325710511,
            "range": "± 636890942",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37120623,
            "range": "± 327989",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13560809,
            "range": "± 47898",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 285651,
            "range": "± 22249",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36944644,
            "range": "± 282834",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13732819,
            "range": "± 919474",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 284039,
            "range": "± 5347",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21699703,
            "range": "± 156059",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86656,
            "range": "± 799",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 366,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 426,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1079582,
            "range": "± 16940",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1451968031,
            "range": "± 108972682",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 338675,
            "range": "± 10333",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 201935,
            "range": "± 2779",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86201,
            "range": "± 1635",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 339081,
            "range": "± 12857",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 217455,
            "range": "± 3053",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 86573,
            "range": "± 1571",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 251636,
            "range": "± 6909",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84753,
            "range": "± 1231",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 441,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 325389,
            "range": "± 11447",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8841986,
            "range": "± 255684",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1173564,
            "range": "± 89272",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1143099641,
            "range": "± 27416593",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143359313,
            "range": "± 26792397",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9945615778,
            "range": "± 150215521",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9968936506,
            "range": "± 180974460",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 277527565170,
            "range": "± 1033126854",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 277979300265,
            "range": "± 1250232536",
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
        "date": 1796409586483,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14185218,
            "range": "± 1760227",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43097065,
            "range": "± 495704",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67899936,
            "range": "± 1913473",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193078869,
            "range": "± 3261113",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 763482190,
            "range": "± 1118655",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301899284,
            "range": "± 4728890",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2744772,
            "range": "± 35199",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 521920679,
            "range": "± 46134103",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1657367,
            "range": "± 10084",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4279,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4965,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1572247,
            "range": "± 40602",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1799921,
            "range": "± 27573",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189265551,
            "range": "± 12483566",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14986721530,
            "range": "± 236911753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36734777,
            "range": "± 37591",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13608535,
            "range": "± 38621",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 299310,
            "range": "± 10033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36202347,
            "range": "± 106852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13771479,
            "range": "± 135246",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 312597,
            "range": "± 42009",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21183991,
            "range": "± 139380",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86730,
            "range": "± 345",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 365,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 428,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1083179,
            "range": "± 15938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1441737966,
            "range": "± 4879274",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 372299,
            "range": "± 7190",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 215581,
            "range": "± 24404",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88165,
            "range": "± 1554",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 372506,
            "range": "± 8538",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 229022,
            "range": "± 2680",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89497,
            "range": "± 1741",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 280487,
            "range": "± 13015",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86048,
            "range": "± 1356",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 1",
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
            "value": 323749,
            "range": "± 7976",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8861694,
            "range": "± 579306",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1159975,
            "range": "± 56059",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1151423983,
            "range": "± 41633460",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1167549432,
            "range": "± 37015882",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10056820638,
            "range": "± 162698426",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10105643439,
            "range": "± 172206423",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280478553234,
            "range": "± 1517556504",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 279379695537,
            "range": "± 1350746878",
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
        "date": 1796497343976,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14058381,
            "range": "± 843663",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43083690,
            "range": "± 470006",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67857828,
            "range": "± 2474847",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192723657,
            "range": "± 8386918",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 771678024,
            "range": "± 52733302",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301165232,
            "range": "± 4570961",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3067864,
            "range": "± 145438",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 487463681,
            "range": "± 53055128",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1663024,
            "range": "± 9117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4317,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4986,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1569974,
            "range": "± 44446",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1800147,
            "range": "± 20833",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189529008,
            "range": "± 12760713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15332694437,
            "range": "± 1035106433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37168816,
            "range": "± 335146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13445385,
            "range": "± 89311",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 257870,
            "range": "± 6538",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37194137,
            "range": "± 196555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13843208,
            "range": "± 1298852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 253713,
            "range": "± 8168",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21840790,
            "range": "± 518648",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87726,
            "range": "± 1047",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 370,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 430,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1087770,
            "range": "± 20389",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1444800004,
            "range": "± 10965166",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 365373,
            "range": "± 4849",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 214834,
            "range": "± 2333",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89376,
            "range": "± 1524",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 365397,
            "range": "± 4203",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 229360,
            "range": "± 2578",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89433,
            "range": "± 4009",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 273382,
            "range": "± 4519",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87025,
            "range": "± 1571",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 3",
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
            "value": 328658,
            "range": "± 10674",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8851621,
            "range": "± 636028",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1169217,
            "range": "± 55615",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1144872120,
            "range": "± 41606422",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1144104472,
            "range": "± 36846954",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9848107947,
            "range": "± 155413473",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9857990607,
            "range": "± 160103507",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 270403057464,
            "range": "± 936388802",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271086821919,
            "range": "± 1428513960",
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
        "date": 1796582100781,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10480225,
            "range": "± 524925",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32065171,
            "range": "± 432655",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51035757,
            "range": "± 1033621",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 143507816,
            "range": "± 3358916",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 631010204,
            "range": "± 4876468",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224843121,
            "range": "± 1513851",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2368635,
            "range": "± 32736",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 329304028,
            "range": "± 1578422",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1324640,
            "range": "± 5409",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3577,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4131,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1253380,
            "range": "± 22675",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1382018,
            "range": "± 19370",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154617969,
            "range": "± 911483",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11106450766,
            "range": "± 102296489",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29383622,
            "range": "± 50519",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10731888,
            "range": "± 493231",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 202463,
            "range": "± 4853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29326727,
            "range": "± 20248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11008511,
            "range": "± 88788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 206426,
            "range": "± 29511",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16353151,
            "range": "± 29713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64433,
            "range": "± 794",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 307,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 352,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 813147,
            "range": "± 8862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 977241894,
            "range": "± 5348997",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 273467,
            "range": "± 5337",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162780,
            "range": "± 1570",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62172,
            "range": "± 1145",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 273291,
            "range": "± 6358",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 176444,
            "range": "± 1595",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 62374,
            "range": "± 1068",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 203435,
            "range": "± 4383",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61371,
            "range": "± 949",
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
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 247018,
            "range": "± 7306",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6193105,
            "range": "± 98622",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 809988,
            "range": "± 38854",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 875871521,
            "range": "± 5218211",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 876266909,
            "range": "± 7225852",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8068276439,
            "range": "± 31023537",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8068186020,
            "range": "± 31361260",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226478081468,
            "range": "± 3169559552",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227171417305,
            "range": "± 2395916775",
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
        "date": 1796650518200,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10295541,
            "range": "± 474600",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30278175,
            "range": "± 485882",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48446591,
            "range": "± 964084",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 131209839,
            "range": "± 3505670",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 586152032,
            "range": "± 3708412",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 192504000,
            "range": "± 6214103",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2293751,
            "range": "± 65385",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 304295176,
            "range": "± 2174700",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1385435,
            "range": "± 5325",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3648,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3979,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1314439,
            "range": "± 17738",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1653179,
            "range": "± 17915",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 176241149,
            "range": "± 661038",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9379474117,
            "range": "± 840031626",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29514915,
            "range": "± 77930",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8719281,
            "range": "± 55556",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 198083,
            "range": "± 1447",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28799747,
            "range": "± 487410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8933938,
            "range": "± 33793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 197316,
            "range": "± 2536",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13773636,
            "range": "± 92599",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 51589,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 311,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 320,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 679719,
            "range": "± 2740",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1230441633,
            "range": "± 5277103",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 216396,
            "range": "± 4595",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 149183,
            "range": "± 1546",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 52968,
            "range": "± 936",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 216683,
            "range": "± 2312",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 157613,
            "range": "± 2092",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 53012,
            "range": "± 946",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 152044,
            "range": "± 1980",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 52182,
            "range": "± 837",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 255,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 260,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 263184,
            "range": "± 7530",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7335411,
            "range": "± 126197",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 851381,
            "range": "± 45661",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 801873507,
            "range": "± 10184989",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 807369962,
            "range": "± 10078770",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9779740003,
            "range": "± 186468353",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9943295473,
            "range": "± 49046158",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 378974712338,
            "range": "± 16441427595",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 385853119419,
            "range": "± 10370455790",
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
        "date": 1796663700634,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9730189,
            "range": "± 454133",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30510156,
            "range": "± 1112125",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46876321,
            "range": "± 1326958",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133292196,
            "range": "± 4276521",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 448629423,
            "range": "± 5147759",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 179601018,
            "range": "± 2245692",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2358279,
            "range": "± 90053",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 268105320,
            "range": "± 3211163",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1133114,
            "range": "± 25612",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2029,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2335,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1112432,
            "range": "± 34025",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1283544,
            "range": "± 34324",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 139234060,
            "range": "± 2347903",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8603772620,
            "range": "± 93671656",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22478111,
            "range": "± 477433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8271463,
            "range": "± 47425",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 172999,
            "range": "± 14769",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22757495,
            "range": "± 1351555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8547170,
            "range": "± 220001",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 165982,
            "range": "± 9850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13758931,
            "range": "± 496763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49370,
            "range": "± 1144",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 214,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 222,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 597199,
            "range": "± 3997",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 856459683,
            "range": "± 16561090",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 197911,
            "range": "± 14856",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 132547,
            "range": "± 3245",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50846,
            "range": "± 1369",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 196098,
            "range": "± 3385",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 138492,
            "range": "± 3714",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50014,
            "range": "± 2176",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 155802,
            "range": "± 5193",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50369,
            "range": "± 1670",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 217,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 231,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 207455,
            "range": "± 6002",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5728646,
            "range": "± 135974",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 717485,
            "range": "± 49077",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 672733053,
            "range": "± 15615678",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 642253366,
            "range": "± 25131738",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5495176085,
            "range": "± 83247434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5474017342,
            "range": "± 75571035",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 163124212631,
            "range": "± 3107381057",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 160076218844,
            "range": "± 3818662914",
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
        "date": 1796684274213,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10460378,
            "range": "± 140320",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32082053,
            "range": "± 431872",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50862020,
            "range": "± 1078173",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142980802,
            "range": "± 2815378",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 635423592,
            "range": "± 11320876",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 241506400,
            "range": "± 2097101",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2482708,
            "range": "± 117602",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 344975019,
            "range": "± 9208575",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1334896,
            "range": "± 13567",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2927,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3451,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1259155,
            "range": "± 41933",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1426200,
            "range": "± 25131",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 159892535,
            "range": "± 1093181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10434884710,
            "range": "± 283636440",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29375178,
            "range": "± 60300",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10919900,
            "range": "± 39406",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211194,
            "range": "± 18552",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29409716,
            "range": "± 54728",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11161149,
            "range": "± 42105",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 204212,
            "range": "± 12461",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17282006,
            "range": "± 357908",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 60793,
            "range": "± 1161",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 361,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 397,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 773858,
            "range": "± 5680",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 966452316,
            "range": "± 3461004",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 264445,
            "range": "± 5616",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 155955,
            "range": "± 2118",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62908,
            "range": "± 1503",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 264077,
            "range": "± 4111",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 172029,
            "range": "± 7375",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 62386,
            "range": "± 1127",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190645,
            "range": "± 3644",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61176,
            "range": "± 1466",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 303,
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
            "value": 244532,
            "range": "± 6315",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6180495,
            "range": "± 174242",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 857828,
            "range": "± 41003",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 869381209,
            "range": "± 7868345",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 871927753,
            "range": "± 11921410",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8012808622,
            "range": "± 48954301",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7988979844,
            "range": "± 69515737",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 224497334683,
            "range": "± 4396480412",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 224121180758,
            "range": "± 3276313712",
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
        "date": 1796751606294,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8722297,
            "range": "± 181379",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28240738,
            "range": "± 820190",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 43883022,
            "range": "± 970428",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125323444,
            "range": "± 3869105",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 444544108,
            "range": "± 5260677",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 174327889,
            "range": "± 5651735",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2325005,
            "range": "± 55717",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 261677051,
            "range": "± 8619952",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1108568,
            "range": "± 17519",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1987,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2265,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1052072,
            "range": "± 36637",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1247281,
            "range": "± 29600",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 136559482,
            "range": "± 2326809",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8302197353,
            "range": "± 784076983",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22191559,
            "range": "± 1428903",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8218881,
            "range": "± 209123",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 165813,
            "range": "± 3614",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21422146,
            "range": "± 583082",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8425677,
            "range": "± 72676",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 168528,
            "range": "± 7497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13202679,
            "range": "± 484704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49377,
            "range": "± 1045",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 215,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 219,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 594092,
            "range": "± 4699",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 848492047,
            "range": "± 5282057",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 192312,
            "range": "± 16341",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 123056,
            "range": "± 1988",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51459,
            "range": "± 3542",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 190833,
            "range": "± 5330",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 130848,
            "range": "± 8411",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51919,
            "range": "± 3640",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154174,
            "range": "± 5333",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50147,
            "range": "± 1648",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 214,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 220,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 203198,
            "range": "± 4687",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5499122,
            "range": "± 133819",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 708006,
            "range": "± 61062",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 642178157,
            "range": "± 10988258",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 637148395,
            "range": "± 13131922",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5339480779,
            "range": "± 112233770",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5377520562,
            "range": "± 94092709",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 154002475030,
            "range": "± 4198884143",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 151816494214,
            "range": "± 4445862764",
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
        "date": 1796751622180,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8844238,
            "range": "± 304247",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27893807,
            "range": "± 863148",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42974893,
            "range": "± 1208876",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 122685532,
            "range": "± 4227334",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 426902324,
            "range": "± 6818126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 173552062,
            "range": "± 14150988",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2119756,
            "range": "± 63817",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 257217543,
            "range": "± 8200349",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1102646,
            "range": "± 6183",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1870,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2141,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1046507,
            "range": "± 65003",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1236606,
            "range": "± 35398",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 133720289,
            "range": "± 3259434",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8444710022,
            "range": "± 700435341",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19565653,
            "range": "± 758080",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8251676,
            "range": "± 239571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195470,
            "range": "± 25790",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20046482,
            "range": "± 300396",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8370894,
            "range": "± 82574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 217584,
            "range": "± 22362",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13129245,
            "range": "± 635294",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49556,
            "range": "± 617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 225,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 594649,
            "range": "± 21371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 845228720,
            "range": "± 10642128",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 191108,
            "range": "± 4135",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 119988,
            "range": "± 4407",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 49921,
            "range": "± 5585",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 189952,
            "range": "± 6282",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 129982,
            "range": "± 7609",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50084,
            "range": "± 1341",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 146828,
            "range": "± 21557",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50256,
            "range": "± 1548",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 203,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 215,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 198571,
            "range": "± 12791",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5366835,
            "range": "± 236496",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 714227,
            "range": "± 91584",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 624904426,
            "range": "± 13092538",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 620022757,
            "range": "± 7345603",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5226309173,
            "range": "± 175205102",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5255178703,
            "range": "± 197131655",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 151246714365,
            "range": "± 5302527756",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 149029768840,
            "range": "± 3490366338",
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
        "date": 1796766138193,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10487249,
            "range": "± 123831",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32186305,
            "range": "± 422122",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50875228,
            "range": "± 1149917",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 143576650,
            "range": "± 3624584",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 661111827,
            "range": "± 13419641",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 235430663,
            "range": "± 2803084",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2558147,
            "range": "± 31015",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 345122634,
            "range": "± 12090173",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1321074,
            "range": "± 6757",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 2890,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3438,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1256095,
            "range": "± 23739",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1400344,
            "range": "± 7221",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 159387442,
            "range": "± 897162",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10368688854,
            "range": "± 242886315",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29128038,
            "range": "± 72987",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10934385,
            "range": "± 327531",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 216178,
            "range": "± 11043",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29131203,
            "range": "± 255932",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11185761,
            "range": "± 47529",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 221046,
            "range": "± 19943",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16159523,
            "range": "± 331247",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 60395,
            "range": "± 1280",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 363,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 404,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 774067,
            "range": "± 3779",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 961918694,
            "range": "± 10788009",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 263882,
            "range": "± 4206",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 168605,
            "range": "± 2775",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 61360,
            "range": "± 896",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 262596,
            "range": "± 3324",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 181045,
            "range": "± 2153",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 62956,
            "range": "± 2804",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 201686,
            "range": "± 2382",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 60269,
            "range": "± 1534",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 303,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 246181,
            "range": "± 6743",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6171170,
            "range": "± 200135",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 854300,
            "range": "± 34771",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 865682253,
            "range": "± 5194869",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 865626955,
            "range": "± 7316444",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7990349639,
            "range": "± 24935411",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7989212088,
            "range": "± 30806816",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 220755528924,
            "range": "± 3666551286",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 220471801054,
            "range": "± 3388211636",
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
        "date": 1796866580291,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10331636,
            "range": "± 192004",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30738377,
            "range": "± 639126",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49217486,
            "range": "± 1055770",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 135814648,
            "range": "± 3383593",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617005246,
            "range": "± 6506583",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 179391744,
            "range": "± 1320185",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2061001,
            "range": "± 37595",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 287841656,
            "range": "± 5234862",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1378147,
            "range": "± 6471",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3366,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3667,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1298051,
            "range": "± 45604",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1636507,
            "range": "± 27399",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 174191714,
            "range": "± 615739",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10247862625,
            "range": "± 611352910",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29480004,
            "range": "± 421360",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9329121,
            "range": "± 33923",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 208938,
            "range": "± 994",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29478389,
            "range": "± 823146",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9681593,
            "range": "± 32664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 207749,
            "range": "± 1266",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18214108,
            "range": "± 292030",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49811,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 253,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 257,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 762022,
            "range": "± 2562",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1104119595,
            "range": "± 4642076",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214043,
            "range": "± 3246",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 148946,
            "range": "± 1443",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51365,
            "range": "± 968",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 217453,
            "range": "± 3531",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 159151,
            "range": "± 2618",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51783,
            "range": "± 1028",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 159189,
            "range": "± 3190",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49783,
            "range": "± 924",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 254,
            "range": "± 2",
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
            "value": 266449,
            "range": "± 10235",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7205016,
            "range": "± 89157",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 769501,
            "range": "± 48747",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 845040708,
            "range": "± 67056284",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 849735223,
            "range": "± 38724535",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10250908635,
            "range": "± 93772722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10249760865,
            "range": "± 719399595",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 382320180055,
            "range": "± 15080410066",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 361871783845,
            "range": "± 17256917838",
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
        "date": 1796952192803,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7950216,
            "range": "± 142250",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25790624,
            "range": "± 566612",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39608405,
            "range": "± 1418826",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 117181933,
            "range": "± 2712292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 383368064,
            "range": "± 9836637",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 140267975,
            "range": "± 3013126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1846444,
            "range": "± 44792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 218471602,
            "range": "± 7531644",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1050431,
            "range": "± 26041",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1869,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2172,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 987151,
            "range": "± 27555",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1143414,
            "range": "± 52950",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 125218689,
            "range": "± 2164624",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8421129842,
            "range": "± 515950789",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20470340,
            "range": "± 388846",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8180508,
            "range": "± 114874",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 144277,
            "range": "± 2180",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20742743,
            "range": "± 868104",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8175120,
            "range": "± 87809",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 139974,
            "range": "± 2308",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12790320,
            "range": "± 1004159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 46565,
            "range": "± 819",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 202,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 209,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 654678,
            "range": "± 19039",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 776222456,
            "range": "± 15897243",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 186234,
            "range": "± 24016",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 122065,
            "range": "± 5841",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50912,
            "range": "± 996",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 187985,
            "range": "± 24924",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 126768,
            "range": "± 2255",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50854,
            "range": "± 7307",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 148813,
            "range": "± 7990",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49068,
            "range": "± 2218",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 202,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 214,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 187550,
            "range": "± 16321",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5175728,
            "range": "± 125664",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 654593,
            "range": "± 61630",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 551098690,
            "range": "± 9919735",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 574590079,
            "range": "± 21545998",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5190646749,
            "range": "± 162098670",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5140145874,
            "range": "± 89041191",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 140519709571,
            "range": "± 2763059532",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 137690531484,
            "range": "± 2350786190",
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
        "date": 1797040614722,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8594425,
            "range": "± 449824",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27690235,
            "range": "± 913754",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42100947,
            "range": "± 1290059",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 123558780,
            "range": "± 5136716",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 405989182,
            "range": "± 13285585",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 156757313,
            "range": "± 4192430",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2270199,
            "range": "± 58419",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 238739060,
            "range": "± 5385398",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1149392,
            "range": "± 48142",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 1974,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 2285,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1032821,
            "range": "± 45636",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1238252,
            "range": "± 100862",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 134098458,
            "range": "± 5129219",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8943411351,
            "range": "± 296619017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21586695,
            "range": "± 534803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9270690,
            "range": "± 148704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 153399,
            "range": "± 7275",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21454834,
            "range": "± 719828",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9297689,
            "range": "± 162596",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 142784,
            "range": "± 9842",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14539618,
            "range": "± 139857",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 55278,
            "range": "± 1096",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 230,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 227,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 600688,
            "range": "± 8581",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 822332727,
            "range": "± 13396914",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 197414,
            "range": "± 5362",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 133374,
            "range": "± 3232",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 56539,
            "range": "± 1573",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 209762,
            "range": "± 18157",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 145016,
            "range": "± 4181",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 56829,
            "range": "± 2222",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 166280,
            "range": "± 11045",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 54591,
            "range": "± 2192",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 213,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 219,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 194481,
            "range": "± 7117",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5458458,
            "range": "± 227375",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 686198,
            "range": "± 44746",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 678581166,
            "range": "± 11110850",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 677312064,
            "range": "± 13353393",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5526322047,
            "range": "± 135440334",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5536795668,
            "range": "± 194857550",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 153140458358,
            "range": "± 4752262316",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 152146780537,
            "range": "± 5101002861",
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
        "date": 1797068717259,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14097526,
            "range": "± 838812",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43433159,
            "range": "± 3715246",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68097495,
            "range": "± 1554506",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193938623,
            "range": "± 3738258",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 764806349,
            "range": "± 24266560",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 275131144,
            "range": "± 2959709",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3190343,
            "range": "± 69070",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 451215764,
            "range": "± 5141543",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1665389,
            "range": "± 13117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4332,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5021,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1573116,
            "range": "± 43382",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1794918,
            "range": "± 27815",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189414177,
            "range": "± 12708977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13675261407,
            "range": "± 677359085",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42666143,
            "range": "± 918981",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15254886,
            "range": "± 352409",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 240948,
            "range": "± 9087",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 42785650,
            "range": "± 568505",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15554718,
            "range": "± 201185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 238978,
            "range": "± 10529",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26715981,
            "range": "± 1859276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86339,
            "range": "± 400",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 434,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 491,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 982450,
            "range": "± 8614",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1420527719,
            "range": "± 5557315",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 370960,
            "range": "± 7281",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 214863,
            "range": "± 8844",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90565,
            "range": "± 1367",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 369976,
            "range": "± 7300",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 231415,
            "range": "± 3788",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 90517,
            "range": "± 3456",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 278513,
            "range": "± 4222",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87932,
            "range": "± 1668",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 432,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 323979,
            "range": "± 35082",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8826933,
            "range": "± 191843",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1110793,
            "range": "± 151694",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1147529217,
            "range": "± 44528042",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1145888185,
            "range": "± 39096140",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9890598808,
            "range": "± 171711964",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9887995927,
            "range": "± 178489284",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 272779994933,
            "range": "± 2133425031",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271997158710,
            "range": "± 1585792938",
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
        "date": 1797125038698,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10740968,
            "range": "± 750443",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32860457,
            "range": "± 722900",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 54773547,
            "range": "± 1558206",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 155088715,
            "range": "± 4751590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 660104874,
            "range": "± 22712637",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 242992715,
            "range": "± 3679566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2528043,
            "range": "± 86689",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 340410244,
            "range": "± 6041697",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1459673,
            "range": "± 38757",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3918,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4499,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1354037,
            "range": "± 32591",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1505025,
            "range": "± 36773",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 168066081,
            "range": "± 4355527",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11481837355,
            "range": "± 539729872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30197791,
            "range": "± 332657",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11859079,
            "range": "± 242916",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 211445,
            "range": "± 2763",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31854823,
            "range": "± 572170",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12355124,
            "range": "± 182217",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 231072,
            "range": "± 7284",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18969954,
            "range": "± 652702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65804,
            "range": "± 915",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 377,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 418,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 837005,
            "range": "± 12286",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1039834824,
            "range": "± 20521321",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 309308,
            "range": "± 7514",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 184244,
            "range": "± 3160",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 69741,
            "range": "± 1920",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 286772,
            "range": "± 5857",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 193913,
            "range": "± 11032",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 68864,
            "range": "± 1343",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 214179,
            "range": "± 5306",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66661,
            "range": "± 1490",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 374,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 431,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 264413,
            "range": "± 8607",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6288161,
            "range": "± 188279",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 841785,
            "range": "± 39577",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 966553846,
            "range": "± 25134525",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 975423033,
            "range": "± 33383078",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8164784513,
            "range": "± 228557776",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8617140036,
            "range": "± 267316020",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 232117235308,
            "range": "± 7309533114",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 229396344471,
            "range": "± 5565713451",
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
        "date": 1797150532356,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14109038,
            "range": "± 824403",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43248342,
            "range": "± 638367",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67607857,
            "range": "± 1183209",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193422863,
            "range": "± 3760524",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 738060180,
            "range": "± 22160713",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 279430279,
            "range": "± 5226972",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2911224,
            "range": "± 76158",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 430023762,
            "range": "± 21012287",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1663708,
            "range": "± 22741",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4235,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4915,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1572613,
            "range": "± 44569",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1798938,
            "range": "± 31838",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189398086,
            "range": "± 12655629",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13470253194,
            "range": "± 216794692",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38682008,
            "range": "± 802501",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15120994,
            "range": "± 79584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 267271,
            "range": "± 8272",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40297387,
            "range": "± 1605297",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15452684,
            "range": "± 104567",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 269181,
            "range": "± 11522",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23514522,
            "range": "± 1537530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86871,
            "range": "± 639",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 443,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 501,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 999787,
            "range": "± 11535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1453668120,
            "range": "± 7079586",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 370416,
            "range": "± 4145",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 216716,
            "range": "± 2237",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 91819,
            "range": "± 13176",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 371012,
            "range": "± 3825",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 232215,
            "range": "± 2690",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 91097,
            "range": "± 1425",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 279502,
            "range": "± 4289",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88384,
            "range": "± 1461",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 433,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 327959,
            "range": "± 11001",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8833518,
            "range": "± 188449",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1122021,
            "range": "± 92722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1137398588,
            "range": "± 39502408",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1138590720,
            "range": "± 37282862",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9884845406,
            "range": "± 170334033",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9895840183,
            "range": "± 150476677",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 276770753556,
            "range": "± 1680139241",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 276658661285,
            "range": "± 1542202180",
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
        "date": 1797212236571,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14188921,
            "range": "± 438139",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43370402,
            "range": "± 641848",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68032427,
            "range": "± 1777903",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193425380,
            "range": "± 3942580",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 797124047,
            "range": "± 5189599",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274621728,
            "range": "± 2520257",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3469237,
            "range": "± 40755",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 420756477,
            "range": "± 15921878",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1661532,
            "range": "± 14790",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4309,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4986,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1577447,
            "range": "± 18744",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812186,
            "range": "± 32628",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189169430,
            "range": "± 1337702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13477141237,
            "range": "± 528541229",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 42223204,
            "range": "± 1820313",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15042799,
            "range": "± 79011",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 316071,
            "range": "± 45914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40747408,
            "range": "± 735498",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15419747,
            "range": "± 151682",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 273882,
            "range": "± 7474",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27899467,
            "range": "± 1498969",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86354,
            "range": "± 683",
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
            "value": 1001350,
            "range": "± 11293",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1463395165,
            "range": "± 10721672",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 376198,
            "range": "± 15640",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 216521,
            "range": "± 3954",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 91047,
            "range": "± 1539",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 378454,
            "range": "± 12362",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 232024,
            "range": "± 14779",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88836,
            "range": "± 1635",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 284382,
            "range": "± 20371",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88584,
            "range": "± 1370",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 428,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 494,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 322637,
            "range": "± 8595",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8842219,
            "range": "± 132508",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1161873,
            "range": "± 58702",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1224069200,
            "range": "± 39957918",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1224901166,
            "range": "± 46004109",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10061358521,
            "range": "± 644165115",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11238313705,
            "range": "± 545781576",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 276930665043,
            "range": "± 2949855133",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 273703331582,
            "range": "± 1080474610",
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
        "date": 1797315288173,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13941039,
            "range": "± 189911",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43042228,
            "range": "± 738887",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66048269,
            "range": "± 1522603",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190139800,
            "range": "± 4007887",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 780686519,
            "range": "± 21066187",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272461832,
            "range": "± 2350174",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3392410,
            "range": "± 190792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 417399177,
            "range": "± 27947777",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1667288,
            "range": "± 23753",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4226,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4894,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1571516,
            "range": "± 35124",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1805828,
            "range": "± 39161",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189106627,
            "range": "± 12845161",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14586867086,
            "range": "± 488630248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39568654,
            "range": "± 636893",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14762307,
            "range": "± 84138",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 268041,
            "range": "± 2927",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39674530,
            "range": "± 442754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14983689,
            "range": "± 91287",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 265460,
            "range": "± 6914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24055295,
            "range": "± 1415641",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87372,
            "range": "± 775",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 383,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 442,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1104012,
            "range": "± 7823",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1360044418,
            "range": "± 7294563",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 353484,
            "range": "± 9301",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 210203,
            "range": "± 5623",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 92227,
            "range": "± 1124",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352883,
            "range": "± 10845",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 223041,
            "range": "± 3477",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 91608,
            "range": "± 1792",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 274288,
            "range": "± 15204",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88620,
            "range": "± 1328",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 432,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 323425,
            "range": "± 7025",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8830409,
            "range": "± 534921",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1123413,
            "range": "± 46037",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1059055281,
            "range": "± 38988563",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1056731668,
            "range": "± 39400352",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9638454564,
            "range": "± 167889434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9597330913,
            "range": "± 166981422",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280893674136,
            "range": "± 1722893189",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 283432647575,
            "range": "± 1806340670",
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
        "date": 1797402960062,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15381271,
            "range": "± 292055",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 47532453,
            "range": "± 811850",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 75354453,
            "range": "± 2412265",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 210830256,
            "range": "± 3149597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 790808215,
            "range": "± 23943431",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 319725569,
            "range": "± 2893722",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2976292,
            "range": "± 39458",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 374148773,
            "range": "± 3524171",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1809611,
            "range": "± 11362",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3973,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4785,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1724534,
            "range": "± 21655",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2062712,
            "range": "± 32405",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 259079106,
            "range": "± 1655829",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15497859405,
            "range": "± 414379586",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36571696,
            "range": "± 42321",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15605453,
            "range": "± 445755",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 245697,
            "range": "± 11694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36646916,
            "range": "± 86003",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15809151,
            "range": "± 78421",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 224606,
            "range": "± 4765",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19610303,
            "range": "± 53660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 79352,
            "range": "± 532",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 392,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 470,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1139184,
            "range": "± 81701",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1672619347,
            "range": "± 44344357",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 320955,
            "range": "± 11652",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 212361,
            "range": "± 2533",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 83398,
            "range": "± 920",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 320977,
            "range": "± 5329",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 226794,
            "range": "± 2386",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 84037,
            "range": "± 920",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 223936,
            "range": "± 8106",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81434,
            "range": "± 1029",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 469,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 551,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 397859,
            "range": "± 16141",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10745391,
            "range": "± 107169",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1219807,
            "range": "± 40563",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1518024658,
            "range": "± 11164673",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1513345096,
            "range": "± 15082896",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12925928907,
            "range": "± 90291438",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12916322512,
            "range": "± 91599861",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 372109303927,
            "range": "± 1485343451",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 373753536264,
            "range": "± 1421361668",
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
        "date": 1797451919059,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10693120,
            "range": "± 534234",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33030909,
            "range": "± 449636",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51379369,
            "range": "± 934015",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 147624551,
            "range": "± 2885471",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617109512,
            "range": "± 614224",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223108359,
            "range": "± 1713405",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2306396,
            "range": "± 55261",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 315258939,
            "range": "± 1791487",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1319915,
            "range": "± 6012",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3549,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4113,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1254453,
            "range": "± 72559",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1392881,
            "range": "± 26882",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 154292939,
            "range": "± 927006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10456894690,
            "range": "± 221473994",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29419546,
            "range": "± 409517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10737413,
            "range": "± 75409",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 214615,
            "range": "± 15685",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29329642,
            "range": "± 33591",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11068150,
            "range": "± 432595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 211218,
            "range": "± 15848",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16511081,
            "range": "± 262368",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62794,
            "range": "± 1347",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 297,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 343,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 799220,
            "range": "± 9872",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 969890370,
            "range": "± 4354755",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 270562,
            "range": "± 18488",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 161661,
            "range": "± 3565",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67381,
            "range": "± 2193",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 269939,
            "range": "± 4507",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 176189,
            "range": "± 4008",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67319,
            "range": "± 1132",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 196396,
            "range": "± 5214",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66009,
            "range": "± 1896",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 391,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 246155,
            "range": "± 5709",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6166574,
            "range": "± 126144",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 808433,
            "range": "± 38975",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 879828937,
            "range": "± 11851570",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 928923199,
            "range": "± 29207919",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8072401468,
            "range": "± 31432726",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8057459903,
            "range": "± 38325713",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226066273659,
            "range": "± 3338491806",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 228234887573,
            "range": "± 3377074232",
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
        "date": 1797526507615,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13959773,
            "range": "± 189441",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43174010,
            "range": "± 540217",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66522440,
            "range": "± 1226460",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190776136,
            "range": "± 11464931",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 727632779,
            "range": "± 27541310",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 271919806,
            "range": "± 3669322",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2958212,
            "range": "± 86948",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 407800883,
            "range": "± 13573819",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1682841,
            "range": "± 101020",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4336,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5034,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1570194,
            "range": "± 15668",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1803325,
            "range": "± 27445",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 189013432,
            "range": "± 13286207",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14494961113,
            "range": "± 580066339",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37427623,
            "range": "± 129623",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14717573,
            "range": "± 77158",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 293451,
            "range": "± 38487",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37461563,
            "range": "± 128459",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14969508,
            "range": "± 40024",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 281306,
            "range": "± 11441",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22138295,
            "range": "± 138248",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86196,
            "range": "± 979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 385,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 443,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1128805,
            "range": "± 7793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1368380029,
            "range": "± 7027070",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 345645,
            "range": "± 9554",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 208006,
            "range": "± 2724",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90154,
            "range": "± 2241",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 345729,
            "range": "± 4767",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 222597,
            "range": "± 4002",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 91237,
            "range": "± 1703",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 259800,
            "range": "± 4027",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88391,
            "range": "± 3024",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 432,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 505,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 325015,
            "range": "± 9562",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8859229,
            "range": "± 180050",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1125328,
            "range": "± 86777",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1069218240,
            "range": "± 41576089",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1067564911,
            "range": "± 38352122",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9507889853,
            "range": "± 172754775",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9501029806,
            "range": "± 163372977",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 277048737085,
            "range": "± 708013991",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 278164978684,
            "range": "± 1099620957",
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
        "date": 1797614707554,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15217505,
            "range": "± 802485",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 46644615,
            "range": "± 744864",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 74142645,
            "range": "± 1426577",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 209799715,
            "range": "± 4434778",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 795312962,
            "range": "± 16097280",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 319258144,
            "range": "± 1598324",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2926417,
            "range": "± 48366",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 432964569,
            "range": "± 10739053",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1811597,
            "range": "± 12117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4085,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4830,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1726992,
            "range": "± 21974",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2004302,
            "range": "± 25973",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 258486030,
            "range": "± 1324312",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15415811344,
            "range": "± 78561349",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36185809,
            "range": "± 53801",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15477154,
            "range": "± 276017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 224482,
            "range": "± 6212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36295108,
            "range": "± 115366",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15695851,
            "range": "± 59564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 224819,
            "range": "± 9229",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19564143,
            "range": "± 375492",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 79356,
            "range": "± 334",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 387,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 465,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1144428,
            "range": "± 28664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1674478069,
            "range": "± 7953732",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 323447,
            "range": "± 8629",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 208561,
            "range": "± 2341",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 81603,
            "range": "± 894",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 331267,
            "range": "± 12539",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 222719,
            "range": "± 3113",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 82054,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 224437,
            "range": "± 10983",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79229,
            "range": "± 848",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 474,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 549,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 389580,
            "range": "± 18702",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10682800,
            "range": "± 343131",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1199249,
            "range": "± 42861",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1461750170,
            "range": "± 50721928",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1385168228,
            "range": "± 38104320",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12931746896,
            "range": "± 52585155",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12939227964,
            "range": "± 75490842",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 368602999380,
            "range": "± 1781261020",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 367378364260,
            "range": "± 1587580031",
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
        "date": 1797695547391,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14294729,
            "range": "± 985272",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43723486,
            "range": "± 742894",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67744263,
            "range": "± 1892885",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 192791967,
            "range": "± 11923131",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 804985068,
            "range": "± 45857237",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 299651868,
            "range": "± 8465799",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3018084,
            "range": "± 59341",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 524033381,
            "range": "± 33248432",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1669405,
            "range": "± 13897",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3702,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4376,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1579984,
            "range": "± 136247",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1774309,
            "range": "± 18245",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 200065037,
            "range": "± 1004371",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14468061975,
            "range": "± 193644774",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37780287,
            "range": "± 152782",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14983234,
            "range": "± 128387",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 449147,
            "range": "± 42554",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37508834,
            "range": "± 66030",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15010279,
            "range": "± 94657",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 432822,
            "range": "± 33851",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22286620,
            "range": "± 203548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85264,
            "range": "± 555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 438,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1120662,
            "range": "± 17517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1375531388,
            "range": "± 103888778",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 364249,
            "range": "± 14516",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 216157,
            "range": "± 2011",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 87495,
            "range": "± 1437",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 369877,
            "range": "± 13777",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 232374,
            "range": "± 15083",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88177,
            "range": "± 1421",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 283023,
            "range": "± 12124",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86807,
            "range": "± 2986",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 377,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 436,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 339588,
            "range": "± 57712",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9363347,
            "range": "± 148574",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1031617,
            "range": "± 45884",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1072919280,
            "range": "± 36700938",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1076672643,
            "range": "± 43740116",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9645379940,
            "range": "± 201604254",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9620120164,
            "range": "± 189929786",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 278689612454,
            "range": "± 839717280",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 278427519555,
            "range": "± 1249231731",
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
        "date": 1797785001666,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10165878,
            "range": "± 720217",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29874072,
            "range": "± 495784",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50016826,
            "range": "± 2923702",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 136929608,
            "range": "± 6196238",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 667079085,
            "range": "± 21764272",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 202669580,
            "range": "± 8486372",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2431116,
            "range": "± 58962",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 422660376,
            "range": "± 16618700",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1550345,
            "range": "± 24456",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3103,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3499,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1318327,
            "range": "± 21476",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1597892,
            "range": "± 75811",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 170957085,
            "range": "± 5323935",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9543894670,
            "range": "± 392772495",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30463491,
            "range": "± 386660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10345759,
            "range": "± 360338",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 185255,
            "range": "± 4716",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30605750,
            "range": "± 1287329",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9979283,
            "range": "± 170036",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 186105,
            "range": "± 2932",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18069538,
            "range": "± 117998",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 69783,
            "range": "± 1909",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 317,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 329,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 742543,
            "range": "± 28915",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1081707843,
            "range": "± 12822503",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 239148,
            "range": "± 13805",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 161004,
            "range": "± 8424",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82751,
            "range": "± 3768",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 234404,
            "range": "± 7267",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 181211,
            "range": "± 4806",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 80498,
            "range": "± 3664",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 181534,
            "range": "± 6887",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 74526,
            "range": "± 2801",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 330,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 318,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 265051,
            "range": "± 12919",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7070761,
            "range": "± 254656",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 791738,
            "range": "± 57684",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 820922595,
            "range": "± 24083713",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 823361971,
            "range": "± 29534170",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10569077507,
            "range": "± 154442460",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10428579988,
            "range": "± 144619341",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 402287861874,
            "range": "± 5592556350",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 394736084648,
            "range": "± 3825955165",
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
        "date": 1797886342221,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13835003,
            "range": "± 328827",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42208584,
            "range": "± 1642948",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65724747,
            "range": "± 1350917",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 190769201,
            "range": "± 4585554",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 708190354,
            "range": "± 13135686",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 258741964,
            "range": "± 7517650",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3076026,
            "range": "± 181742",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 466718867,
            "range": "± 7721546",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1916154,
            "range": "± 21908",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3977,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4352,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1836190,
            "range": "± 101588",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2128004,
            "range": "± 59426",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 239304089,
            "range": "± 2371054",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12638366384,
            "range": "± 353218343",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 33434553,
            "range": "± 831258",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13399795,
            "range": "± 888210",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 259231,
            "range": "± 34436",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 33031694,
            "range": "± 388585",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13215264,
            "range": "± 609241",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 261354,
            "range": "± 43788",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22590497,
            "range": "± 345092",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85139,
            "range": "± 1067",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 402,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 408,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 950780,
            "range": "± 9062",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1522550860,
            "range": "± 9292357",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 300899,
            "range": "± 9763",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 201251,
            "range": "± 4190",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88126,
            "range": "± 5784",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 303298,
            "range": "± 13499",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 221870,
            "range": "± 9456",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87707,
            "range": "± 2076",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 249558,
            "range": "± 20620",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 85207,
            "range": "± 2297",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 410,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 421,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 375488,
            "range": "± 12765",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9784472,
            "range": "± 232606",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1005315,
            "range": "± 67642",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1196136450,
            "range": "± 49884276",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1181831266,
            "range": "± 53349520",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12489993259,
            "range": "± 124869140",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12513329017,
            "range": "± 121779095",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 445286580109,
            "range": "± 3790614440",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 450322287087,
            "range": "± 3299682772",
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
        "date": 1797964684997,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12930808,
            "range": "± 364195",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 39282622,
            "range": "± 1142203",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60954630,
            "range": "± 1720870",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 176418085,
            "range": "± 5875905",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 639201862,
            "range": "± 5718236",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224661352,
            "range": "± 3730794",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2343189,
            "range": "± 79659",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 385845579,
            "range": "± 8049093",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1777512,
            "range": "± 13880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3644,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 4105,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1699164,
            "range": "± 43972",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1967666,
            "range": "± 45767",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 226420280,
            "range": "± 3171440",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12083585644,
            "range": "± 988326762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30511455,
            "range": "± 761066",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10944346,
            "range": "± 97967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 243448,
            "range": "± 2711",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30556487,
            "range": "± 198965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11051635,
            "range": "± 92964",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 240488,
            "range": "± 4276",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18387578,
            "range": "± 769465",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78875,
            "range": "± 962",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 391,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 397,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 949270,
            "range": "± 8228",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1424035668,
            "range": "± 11707831",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 301702,
            "range": "± 13448",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 191872,
            "range": "± 5001",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 82963,
            "range": "± 1420",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 303749,
            "range": "± 7862",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 207448,
            "range": "± 3802",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 81784,
            "range": "± 3333",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 233489,
            "range": "± 3808",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 78596,
            "range": "± 1225",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 388,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 397,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 353752,
            "range": "± 13981",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9298362,
            "range": "± 238286",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 935058,
            "range": "± 89413",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 969621002,
            "range": "± 38117914",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 983343119,
            "range": "± 51967984",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11535315852,
            "range": "± 460908006",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11481174641,
            "range": "± 181798025",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 408440387603,
            "range": "± 6356961181",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 408325900573,
            "range": "± 6626281102",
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
        "date": 1798047150555,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14383429,
            "range": "± 839873",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43872220,
            "range": "± 578787",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 69973755,
            "range": "± 1457523",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 200315019,
            "range": "± 12450575",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 845294248,
            "range": "± 46072910",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 298392970,
            "range": "± 3619476",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2972202,
            "range": "± 43580",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 521169475,
            "range": "± 3736848",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1663225,
            "range": "± 19884",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4315,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5649,
            "range": "± 411",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1570268,
            "range": "± 26076",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1796560,
            "range": "± 26678",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 188936496,
            "range": "± 1238087",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13548727737,
            "range": "± 197100517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37402399,
            "range": "± 94981",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14630516,
            "range": "± 75996",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 271348,
            "range": "± 5697",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37535373,
            "range": "± 397167",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14868259,
            "range": "± 133111",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 277820,
            "range": "± 7514",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22052904,
            "range": "± 306690",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86101,
            "range": "± 698",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 438,
            "range": "± 2",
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
            "value": 1008433,
            "range": "± 9566",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1412673695,
            "range": "± 91867922",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 364144,
            "range": "± 8177",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 212220,
            "range": "± 2565",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86148,
            "range": "± 977",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 363162,
            "range": "± 6596",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 228329,
            "range": "± 18325",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85403,
            "range": "± 1855",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 271426,
            "range": "± 10011",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 82076,
            "range": "± 1433",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 430,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 333212,
            "range": "± 56876",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9177782,
            "range": "± 164520",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 996918,
            "range": "± 55680",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1054065608,
            "range": "± 32171511",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1057169538,
            "range": "± 44619424",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9444633950,
            "range": "± 190801236",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9415112221,
            "range": "± 193988294",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 275598183244,
            "range": "± 1458950872",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 275749662324,
            "range": "± 1264391914",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}