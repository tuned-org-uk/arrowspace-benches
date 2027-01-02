window.BENCHMARK_DATA = {
  "lastUpdate": 1798909803656,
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
          "id": "88c3a9baa0021dee92c5a0a214ae59c9d7fd869c",
          "message": "ci: add CODEOWNERS with @Mec-iS as default owner",
          "timestamp": "2026-10-14T06:28:33+01:00",
          "tree_id": "5c8aac6d36f00f5b9ebf3e08ca0911b8398d93de",
          "url": "https://github.com/tuned-org-uk/arrowspace-benches/commit/88c3a9baa0021dee92c5a0a214ae59c9d7fd869c"
        },
        "date": 1791970362144,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 16812479,
            "range": "± 1058709",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 48957957,
            "range": "± 586810",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 80027464,
            "range": "± 2406247",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 215681093,
            "range": "± 3489766",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 881978043555,
            "range": "± 1075686136",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 851752367,
            "range": "± 5013104",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 288450648,
            "range": "± 2000342",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3787380,
            "range": "± 135554",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 491711743,
            "range": "± 32126796",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2673501,
            "range": "± 11788",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 8111,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8799,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 164034589,
            "range": "± 1968955",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 303529653401,
            "range": "± 432346087",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15413133952,
            "range": "± 53999729",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39137013,
            "range": "± 1448448",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14560563,
            "range": "± 42747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 287089,
            "range": "± 27727",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37928945,
            "range": "± 1273923",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14921504,
            "range": "± 62825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 366165,
            "range": "± 53474",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 25852339,
            "range": "± 513946",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 108744,
            "range": "± 822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 374,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 445,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1053145,
            "range": "± 24618",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2013911142,
            "range": "± 11167116",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 371444,
            "range": "± 7186",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 261386,
            "range": "± 3633",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 118642,
            "range": "± 2188",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 372755,
            "range": "± 7598",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 282802,
            "range": "± 3163",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 117814,
            "range": "± 3109",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 274304,
            "range": "± 6572",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 111350,
            "range": "± 2556",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 442,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 500,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 406273,
            "range": "± 9766",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12541094,
            "range": "± 330788",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1191229,
            "range": "± 94908",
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
        "date": 1791993537248,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12690054,
            "range": "± 147363",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 37144804,
            "range": "± 458636",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60810444,
            "range": "± 1007974",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 163416427,
            "range": "± 2960516",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 700417187654,
            "range": "± 678046277",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 633981925,
            "range": "± 6352648",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 228357203,
            "range": "± 375832",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3210622,
            "range": "± 62878",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 334710909,
            "range": "± 986928",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2058966,
            "range": "± 9926",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6101,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6685,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 122905902,
            "range": "± 376320",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 252232315710,
            "range": "± 238597438",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11164703903,
            "range": "± 92066086",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30662593,
            "range": "± 97910",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11771555,
            "range": "± 61719",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 262481,
            "range": "± 15843",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30603369,
            "range": "± 638628",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12193976,
            "range": "± 258115",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 281518,
            "range": "± 26596",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17342985,
            "range": "± 263464",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78257,
            "range": "± 579",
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
            "value": 368,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 817832,
            "range": "± 12266",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1354533477,
            "range": "± 16579087",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 291246,
            "range": "± 8826",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 193069,
            "range": "± 1112",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 83684,
            "range": "± 914",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 292550,
            "range": "± 5277",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 210535,
            "range": "± 2623",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83269,
            "range": "± 890",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 211347,
            "range": "± 9279",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81496,
            "range": "± 1869",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 357,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 413,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 317168,
            "range": "± 6738",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8698006,
            "range": "± 95700",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 828801,
            "range": "± 51386",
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
        "date": 1792008614654,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13758635,
            "range": "± 743220",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40169735,
            "range": "± 1276958",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 61847230,
            "range": "± 2078357",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 172151094,
            "range": "± 5227305",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 735004899602,
            "range": "± 37731053026",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 548502692,
            "range": "± 2163791",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 193205106,
            "range": "± 2467820",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2880736,
            "range": "± 20937",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 317483592,
            "range": "± 3315449",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2400618,
            "range": "± 124046",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6153,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6559,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 127841540,
            "range": "± 2038455",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 286107966069,
            "range": "± 1819664748",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10502394773,
            "range": "± 51891793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 25995844,
            "range": "± 127266",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9998440,
            "range": "± 20166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 238870,
            "range": "± 3850",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25965128,
            "range": "± 123999",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10438338,
            "range": "± 42097",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 238869,
            "range": "± 1487",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15177224,
            "range": "± 41538",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78298,
            "range": "± 440",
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
            "value": 311,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 738476,
            "range": "± 5242",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1584542640,
            "range": "± 1463294",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 260044,
            "range": "± 15946",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 199351,
            "range": "± 2916",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84323,
            "range": "± 2636",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 258038,
            "range": "± 3281",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 214275,
            "range": "± 2356",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 84295,
            "range": "± 1781",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 199937,
            "range": "± 2131",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 81575,
            "range": "± 3007",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 376,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 402,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 357802,
            "range": "± 11780",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10924249,
            "range": "± 498424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 823960,
            "range": "± 67379",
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
        "date": 1792082114035,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 17046061,
            "range": "± 1063518",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 49263889,
            "range": "± 1217975",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 81374226,
            "range": "± 1957611",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 218580321,
            "range": "± 3798112",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 888265513672,
            "range": "± 5712283881",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 855513748,
            "range": "± 1766061",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 286321977,
            "range": "± 1289455",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3844695,
            "range": "± 101214",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 498786432,
            "range": "± 1252652",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2646506,
            "range": "± 9766",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7911,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8586,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 165026818,
            "range": "± 2142831",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 303038971652,
            "range": "± 274156762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13952067866,
            "range": "± 20878202",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38319824,
            "range": "± 72395",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14437094,
            "range": "± 31364",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 394304,
            "range": "± 38941",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38413973,
            "range": "± 430323",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14762491,
            "range": "± 343497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 354839,
            "range": "± 23245",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22036784,
            "range": "± 236715",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 107151,
            "range": "± 837",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 371,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 440,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1001780,
            "range": "± 10525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1961063655,
            "range": "± 25231614",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 368688,
            "range": "± 6772",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 257208,
            "range": "± 2195",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 116596,
            "range": "± 2585",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 369968,
            "range": "± 5078",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 277074,
            "range": "± 3845",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 116829,
            "range": "± 2293",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 279215,
            "range": "± 7520",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 111477,
            "range": "± 2429",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 443,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 514,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 416836,
            "range": "± 11406",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12740129,
            "range": "± 176971",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1048456,
            "range": "± 68942",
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
        "date": 1792249518094,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9269320,
            "range": "± 406852",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28984031,
            "range": "± 397350",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 45296346,
            "range": "± 798101",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 129291682,
            "range": "± 2702803",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build/300000x384",
            "value": 520704978422,
            "range": "± 8352151379",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 404951056,
            "range": "± 20851033",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 148775015,
            "range": "± 881232",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2255303,
            "range": "± 146855",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 224023452,
            "range": "± 978436",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1640149,
            "range": "± 19542",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3135,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3382,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cve/build_spectral_laplacian/300000x384",
            "value": 79241626,
            "range": "± 622811",
            "unit": "ns/iter"
          },
          {
            "name": "cve/taumode_lambdas_parallel/300000x384",
            "value": 196650142309,
            "range": "± 2792223106",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1589788,
            "range": "± 48031",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1807528,
            "range": "± 76526",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 194174415,
            "range": "± 5089740",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8203940075,
            "range": "± 131763517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20331738,
            "range": "± 229677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8361123,
            "range": "± 64534",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 131216,
            "range": "± 5754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20848525,
            "range": "± 2076805",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8371372,
            "range": "± 468912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 128264,
            "range": "± 4934",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13693797,
            "range": "± 1367589",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 66026,
            "range": "± 926",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 212,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 230,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 541282,
            "range": "± 4834",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1197850755,
            "range": "± 18666207",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 194067,
            "range": "± 15351",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 137117,
            "range": "± 2505",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67207,
            "range": "± 1904",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 197525,
            "range": "± 4032",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 148623,
            "range": "± 2613",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67300,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 156381,
            "range": "± 4877",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 63617,
            "range": "± 1152",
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
            "value": 239,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 237738,
            "range": "± 5153",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7706486,
            "range": "± 167355",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 603204,
            "range": "± 38128",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 562908410,
            "range": "± 9654022",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 559483804,
            "range": "± 12125859",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 4625758697,
            "range": "± 80818389",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4624750510,
            "range": "± 114817774",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 120267541223,
            "range": "± 3893505647",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 122924802308,
            "range": "± 5892957636",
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
        "date": 1792401183800,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12655115,
            "range": "± 122428",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 36851070,
            "range": "± 476400",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60394852,
            "range": "± 1001190",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 162590248,
            "range": "± 2863907",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 632481183,
            "range": "± 5167123",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227467718,
            "range": "± 430022",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2873911,
            "range": "± 6506",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 337052827,
            "range": "± 413971",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2066791,
            "range": "± 5025",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6070,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6634,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1981058,
            "range": "± 68097",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2167391,
            "range": "± 6496",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 250192276,
            "range": "± 1347106",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10741259116,
            "range": "± 33547574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31341324,
            "range": "± 15209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11742469,
            "range": "± 105535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 234001,
            "range": "± 3209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31389751,
            "range": "± 18375",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12032399,
            "range": "± 23089",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 233697,
            "range": "± 2822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17651945,
            "range": "± 74647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78401,
            "range": "± 851",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 316,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 365,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 805768,
            "range": "± 12003",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1354055551,
            "range": "± 5039650",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 283973,
            "range": "± 4100",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 190114,
            "range": "± 1044",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 79261,
            "range": "± 797",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 281606,
            "range": "± 4084",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 207070,
            "range": "± 1898",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 77597,
            "range": "± 984",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 206548,
            "range": "± 4262",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 77600,
            "range": "± 1047",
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
            "value": 413,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 312594,
            "range": "± 5132",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8504220,
            "range": "± 72241",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831854,
            "range": "± 48660",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 862268774,
            "range": "± 3263024",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 861790999,
            "range": "± 2491924",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7820395017,
            "range": "± 19030803",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7829074667,
            "range": "± 18003164",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 235223285104,
            "range": "± 3090986428",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 235506796207,
            "range": "± 1475656772",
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
        "date": 1792430537869,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15908174,
            "range": "± 144821",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45917779,
            "range": "± 811502",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 76399919,
            "range": "± 1204569",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 203851956,
            "range": "± 3357756",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 797994440,
            "range": "± 4092705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 293119335,
            "range": "± 1086348",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3786334,
            "range": "± 34819",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 417967662,
            "range": "± 206943",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2662275,
            "range": "± 4006",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7849,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8565,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2569977,
            "range": "± 6318",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2803503,
            "range": "± 11652",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 328964632,
            "range": "± 1495870",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13912781083,
            "range": "± 45991544",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39597783,
            "range": "± 71342",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15115376,
            "range": "± 29733",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 286445,
            "range": "± 10150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40949933,
            "range": "± 308520",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16098773,
            "range": "± 93022",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 292673,
            "range": "± 11862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23716420,
            "range": "± 65915",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 103860,
            "range": "± 1382",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 386,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 460,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1020323,
            "range": "± 14880",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1780506365,
            "range": "± 19838565",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 369413,
            "range": "± 8191",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 247110,
            "range": "± 2678",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 107501,
            "range": "± 1393",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 369229,
            "range": "± 11530",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 267903,
            "range": "± 4045",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 106773,
            "range": "± 2398",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 266157,
            "range": "± 7602",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 103873,
            "range": "± 1579",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 404,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 472,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 406085,
            "range": "± 11372",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10992058,
            "range": "± 130352",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1082234,
            "range": "± 44771",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1120216444,
            "range": "± 4455908",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1118025720,
            "range": "± 3827423",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9861792514,
            "range": "± 40999254",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9853704871,
            "range": "± 62058253",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 279194469336,
            "range": "± 1548689502",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 278764426003,
            "range": "± 1705559924",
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
        "date": 1792510351119,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14407826,
            "range": "± 1704769",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45047050,
            "range": "± 789632",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68552759,
            "range": "± 1575216",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198861299,
            "range": "± 4038283",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 739480123,
            "range": "± 10823777",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 269293493,
            "range": "± 3816455",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3850471,
            "range": "± 48833",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 414823337,
            "range": "± 5793948",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2611649,
            "range": "± 12434",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 8188,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8842,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2501321,
            "range": "± 17293",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2750223,
            "range": "± 22675",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 327948885,
            "range": "± 16431475",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14303507864,
            "range": "± 499275564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37680019,
            "range": "± 409660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14327136,
            "range": "± 103379",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 315291,
            "range": "± 13016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37866792,
            "range": "± 257361",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14669758,
            "range": "± 28196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 311829,
            "range": "± 5677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21866273,
            "range": "± 248330",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 101358,
            "range": "± 521",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 375,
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
            "value": 980849,
            "range": "± 12674",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1951618016,
            "range": "± 12323782",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 377232,
            "range": "± 8487",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 225476,
            "range": "± 1224",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 102163,
            "range": "± 10840",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 384940,
            "range": "± 8486",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245187,
            "range": "± 2469",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 102719,
            "range": "± 1246",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 293030,
            "range": "± 8038",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 100057,
            "range": "± 1013",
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
            "value": 442,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 407825,
            "range": "± 18974",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12871509,
            "range": "± 121863",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1106155,
            "range": "± 96365",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1055340981,
            "range": "± 43241143",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1054924417,
            "range": "± 29918797",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9476606126,
            "range": "± 180831189",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9477290346,
            "range": "± 178887088",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 282961972826,
            "range": "± 2312635808",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 281553613794,
            "range": "± 1565741676",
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
        "date": 1792597246841,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14247159,
            "range": "± 303245",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45110886,
            "range": "± 672887",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68309881,
            "range": "± 1542737",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198354339,
            "range": "± 11858830",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 765853393,
            "range": "± 1200281",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 277102594,
            "range": "± 2032953",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3696859,
            "range": "± 62768",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 416427280,
            "range": "± 572727",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2603785,
            "range": "± 179500",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7946,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8648,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2489712,
            "range": "± 21600",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2727878,
            "range": "± 29283",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 328001309,
            "range": "± 16139867",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14307160826,
            "range": "± 420719231",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36931194,
            "range": "± 38693",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14336371,
            "range": "± 40610",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 280817,
            "range": "± 2668",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37016257,
            "range": "± 201811",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14655679,
            "range": "± 42382",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 278622,
            "range": "± 4893",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22039547,
            "range": "± 245716",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 101306,
            "range": "± 511",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 370,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 430,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 999899,
            "range": "± 13983",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1948278210,
            "range": "± 3611169",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 364447,
            "range": "± 13371",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 226170,
            "range": "± 2908",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 102742,
            "range": "± 1388",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 364687,
            "range": "± 6394",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245539,
            "range": "± 2662",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 102483,
            "range": "± 1618",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 276056,
            "range": "± 14636",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 97892,
            "range": "± 798",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 17",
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
            "value": 405562,
            "range": "± 16500",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12888500,
            "range": "± 772264",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1086659,
            "range": "± 52614",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1051618766,
            "range": "± 38805697",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1051125323,
            "range": "± 35647822",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9463028131,
            "range": "± 159895619",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9459188231,
            "range": "± 161205895",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 274815304529,
            "range": "± 2298057398",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 272809753339,
            "range": "± 1396934895",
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
        "date": 1792683997567,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14374844,
            "range": "± 812565",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45160594,
            "range": "± 579596",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68484448,
            "range": "± 1164414",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199535449,
            "range": "± 3652487",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 740365320,
            "range": "± 11064326",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 273682460,
            "range": "± 1118878",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4090108,
            "range": "± 80256",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 415026714,
            "range": "± 5123177",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2594101,
            "range": "± 12632",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7848,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8486,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2518617,
            "range": "± 23126",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2763811,
            "range": "± 34269",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 327214442,
            "range": "± 16275211",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14366048850,
            "range": "± 206611545",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37485758,
            "range": "± 1174334",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14510487,
            "range": "± 168701",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 337493,
            "range": "± 27188",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38099829,
            "range": "± 1045905",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14821968,
            "range": "± 51957",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 427803,
            "range": "± 38638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24891679,
            "range": "± 2047356",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 101169,
            "range": "± 860",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 374,
            "range": "± 0",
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
            "value": 980049,
            "range": "± 9753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1973603486,
            "range": "± 13682506",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 368637,
            "range": "± 6111",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228790,
            "range": "± 3968",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 103670,
            "range": "± 1614",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 368588,
            "range": "± 7097",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 246571,
            "range": "± 4648",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 103069,
            "range": "± 1149",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 280048,
            "range": "± 6271",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 100957,
            "range": "± 2777",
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
            "value": 441,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 407051,
            "range": "± 9497",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12903068,
            "range": "± 851094",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1100222,
            "range": "± 60973",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1102552269,
            "range": "± 46499255",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1093990549,
            "range": "± 44053080",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9618938212,
            "range": "± 180612644",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9626472641,
            "range": "± 187376389",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 279410323953,
            "range": "± 2282457883",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 278272415292,
            "range": "± 2619471257",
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
        "date": 1792768823201,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13847889,
            "range": "± 835011",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44023706,
            "range": "± 784111",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66733308,
            "range": "± 1323053",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 195168591,
            "range": "± 3768674",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 807832064,
            "range": "± 7864770",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 287882145,
            "range": "± 859902",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4088766,
            "range": "± 49707",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 425609160,
            "range": "± 303962",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2682206,
            "range": "± 3928",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6296,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7003,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2691939,
            "range": "± 110100",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2807501,
            "range": "± 7072",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 337562701,
            "range": "± 4453543",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14503699819,
            "range": "± 215793652",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38500939,
            "range": "± 365542",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15526481,
            "range": "± 65924",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 288112,
            "range": "± 8254",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38926213,
            "range": "± 445897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15763486,
            "range": "± 22662",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 285461,
            "range": "± 5307",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22446516,
            "range": "± 492280",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 96049,
            "range": "± 570",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1033350,
            "range": "± 16967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1715280195,
            "range": "± 13105605",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 364680,
            "range": "± 2464",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228605,
            "range": "± 2901",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 99209,
            "range": "± 2092",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 364811,
            "range": "± 3989",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 246207,
            "range": "± 3382",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 98353,
            "range": "± 1452",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 272230,
            "range": "± 3305",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 95133,
            "range": "± 1196",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 391,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 449,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 396164,
            "range": "± 26147",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10958907,
            "range": "± 220066",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1062415,
            "range": "± 48476",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1138356308,
            "range": "± 15951102",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143893386,
            "range": "± 14723354",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9924087183,
            "range": "± 48459860",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9934883397,
            "range": "± 41137826",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 265986403937,
            "range": "± 3163758183",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 266080104091,
            "range": "± 2344990474",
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
        "date": 1792851320107,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10724984,
            "range": "± 120511",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 34001919,
            "range": "± 513095",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51854317,
            "range": "± 1113465",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 151059533,
            "range": "± 2662832",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 628242899,
            "range": "± 203915",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225234110,
            "range": "± 2518593",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2981347,
            "range": "± 19744",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 330431072,
            "range": "± 4752687",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2075355,
            "range": "± 4100",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4958,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5517,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1989968,
            "range": "± 3359",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2175693,
            "range": "± 3154",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 256632550,
            "range": "± 2872595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11155972558,
            "range": "± 124708181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30989928,
            "range": "± 33307",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11495514,
            "range": "± 18818",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 235514,
            "range": "± 5899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30944060,
            "range": "± 17852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11811039,
            "range": "± 34576",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 233556,
            "range": "± 4376",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18421027,
            "range": "± 335056",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 75761,
            "range": "± 737",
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
            "value": 347,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 798270,
            "range": "± 4927",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1394343629,
            "range": "± 26722156",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 283447,
            "range": "± 4084",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 178153,
            "range": "± 2058",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 77416,
            "range": "± 1130",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 282845,
            "range": "± 4337",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 193822,
            "range": "± 2227",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 77288,
            "range": "± 952",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 209431,
            "range": "± 3264",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 75725,
            "range": "± 1238",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 349,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 392,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 304311,
            "range": "± 5370",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8483936,
            "range": "± 157587",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 823317,
            "range": "± 25613",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 872983006,
            "range": "± 4326748",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 873290586,
            "range": "± 6486566",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7848324931,
            "range": "± 30784059",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7857658461,
            "range": "± 25272241",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 222034700999,
            "range": "± 2485782731",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 222689869926,
            "range": "± 4377839427",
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
        "date": 1792936776940,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8459243,
            "range": "± 425991",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27529866,
            "range": "± 543692",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42173794,
            "range": "± 1340440",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 122406289,
            "range": "± 7387657",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 399836596,
            "range": "± 15753094",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 146521924,
            "range": "± 3009181",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2706840,
            "range": "± 71159",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 223674275,
            "range": "± 7043428",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1671701,
            "range": "± 33028",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3213,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3408,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1658582,
            "range": "± 35383",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1831040,
            "range": "± 41416",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 203058642,
            "range": "± 4252632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8789242745,
            "range": "± 347056586",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20086722,
            "range": "± 374704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8392557,
            "range": "± 199584",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 210487,
            "range": "± 15384",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21551987,
            "range": "± 534823",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8633414,
            "range": "± 89592",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 195092,
            "range": "± 10755",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12696805,
            "range": "± 445439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 63363,
            "range": "± 838",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 203,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 214,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 616512,
            "range": "± 11595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1195275276,
            "range": "± 21404073",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 201892,
            "range": "± 7315",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 135791,
            "range": "± 2211",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 64476,
            "range": "± 1847",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 198099,
            "range": "± 5636",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 147760,
            "range": "± 3470",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64609,
            "range": "± 3698",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 162093,
            "range": "± 7235",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 63858,
            "range": "± 3934",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 200,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 205,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 228320,
            "range": "± 5764",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7383633,
            "range": "± 162558",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 626213,
            "range": "± 41773",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 678955940,
            "range": "± 11684307",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 665200999,
            "range": "± 13986391",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5500127116,
            "range": "± 121347608",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5523493770,
            "range": "± 113993503",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 137111115541,
            "range": "± 1997040641",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 137522523372,
            "range": "± 3835516172",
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
        "date": 1793033589645,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13867590,
            "range": "± 457258",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43905227,
            "range": "± 729713",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66716794,
            "range": "± 1335794",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194710348,
            "range": "± 4402561",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 807255197,
            "range": "± 4638789",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 288376785,
            "range": "± 643566",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3974487,
            "range": "± 78737",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 423790275,
            "range": "± 1944159",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2675074,
            "range": "± 45754",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6335,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7043,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2559132,
            "range": "± 107316",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2811728,
            "range": "± 15325",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 323420572,
            "range": "± 3862152",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14463624087,
            "range": "± 176199218",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39964512,
            "range": "± 33755",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15050542,
            "range": "± 69332",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 283974,
            "range": "± 8919",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39993958,
            "range": "± 24620",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15380640,
            "range": "± 32216",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 280992,
            "range": "± 12131",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23887581,
            "range": "± 420410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 96505,
            "range": "± 586",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1018780,
            "range": "± 17551",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1812371074,
            "range": "± 46194164",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 366512,
            "range": "± 7098",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 231225,
            "range": "± 2099",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 99503,
            "range": "± 2507",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 365082,
            "range": "± 3676",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 247985,
            "range": "± 2201",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 99797,
            "range": "± 1372",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 271831,
            "range": "± 2620",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 97082,
            "range": "± 1895",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 449,
            "range": "± 12",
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
            "value": 398016,
            "range": "± 8428",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 11046460,
            "range": "± 348445",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1068635,
            "range": "± 44313",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1117102504,
            "range": "± 9341754",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1116322067,
            "range": "± 9621545",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9978904185,
            "range": "± 39354067",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9960300193,
            "range": "± 39095039",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 268858838495,
            "range": "± 1836181648",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 267095192826,
            "range": "± 4034288931",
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
        "date": 1793116693784,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14406801,
            "range": "± 975131",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45045167,
            "range": "± 517833",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68586831,
            "range": "± 1374720",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199911572,
            "range": "± 4160317",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 864886532,
            "range": "± 44979742",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301522797,
            "range": "± 3317160",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3788426,
            "range": "± 62378",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 524076297,
            "range": "± 30745678",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2594383,
            "range": "± 8099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6886,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7581,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2473104,
            "range": "± 39777",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2702056,
            "range": "± 26427",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 317516053,
            "range": "± 16310711",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15576188099,
            "range": "± 1041899646",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39165114,
            "range": "± 406166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15571110,
            "range": "± 88810",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 270833,
            "range": "± 6830",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38919805,
            "range": "± 262283",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15812815,
            "range": "± 108166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 330689,
            "range": "± 59792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 24964015,
            "range": "± 2100017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 103601,
            "range": "± 810",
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
            "value": 1055311,
            "range": "± 10231",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2026613325,
            "range": "± 107267556",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 367121,
            "range": "± 16780",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 230788,
            "range": "± 2792",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 104132,
            "range": "± 1252",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 368635,
            "range": "± 14915",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 247597,
            "range": "± 2441",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 104398,
            "range": "± 10845",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 280572,
            "range": "± 9883",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 101438,
            "range": "± 1175",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 487,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 403611,
            "range": "± 8119",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12729653,
            "range": "± 871326",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1030779,
            "range": "± 48216",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1205398200,
            "range": "± 38977169",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1197874262,
            "range": "± 44844044",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10155257767,
            "range": "± 163237427",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10138686287,
            "range": "± 162567331",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271680926192,
            "range": "± 1690458979",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 271953355883,
            "range": "± 1929430095",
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
        "date": 1793206841531,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14220275,
            "range": "± 270696",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45226083,
            "range": "± 3844893",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68614143,
            "range": "± 1377601",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199461163,
            "range": "± 3719838",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 766091359,
            "range": "± 31591563",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 292892674,
            "range": "± 2621642",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3954631,
            "range": "± 56102",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 429712075,
            "range": "± 21206245",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2585909,
            "range": "± 6126",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6827,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7725,
            "range": "± 539",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2475140,
            "range": "± 23179",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2714901,
            "range": "± 30162",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 318285705,
            "range": "± 16794211",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15598838867,
            "range": "± 421559241",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38756175,
            "range": "± 248888",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15782472,
            "range": "± 162381",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 276154,
            "range": "± 39103",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38976979,
            "range": "± 384227",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15847585,
            "range": "± 140245",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 281111,
            "range": "± 5550",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23784240,
            "range": "± 399152",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 104900,
            "range": "± 739",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 372,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 432,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1046809,
            "range": "± 14419",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2020433822,
            "range": "± 14285975",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 369810,
            "range": "± 8360",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 231238,
            "range": "± 1713",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 108993,
            "range": "± 1319",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 370893,
            "range": "± 13439",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 249389,
            "range": "± 2020",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 107976,
            "range": "± 1331",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 282956,
            "range": "± 10321",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 105617,
            "range": "± 1062",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 492,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 407154,
            "range": "± 9826",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12704094,
            "range": "± 101351",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1025486,
            "range": "± 73567",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1186865040,
            "range": "± 37071728",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1185545281,
            "range": "± 39885107",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10168680587,
            "range": "± 160067835",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10153592344,
            "range": "± 167253466",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 302732475625,
            "range": "± 2243592713",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 300988091732,
            "range": "± 1478187550",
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
        "date": 1793292852190,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13842854,
            "range": "± 761076",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43940156,
            "range": "± 545046",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67003304,
            "range": "± 1455103",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 194667659,
            "range": "± 3774342",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 809577474,
            "range": "± 887916",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 293119433,
            "range": "± 967884",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3873981,
            "range": "± 114695",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 424631831,
            "range": "± 291216",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2676680,
            "range": "± 2499",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6382,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7086,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2557784,
            "range": "± 9863",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2811641,
            "range": "± 5015",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 323522497,
            "range": "± 1257892",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14374763554,
            "range": "± 306247048",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39866591,
            "range": "± 24062",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16844444,
            "range": "± 363677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 295711,
            "range": "± 5414",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39804434,
            "range": "± 49416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 17238966,
            "range": "± 40447",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 289354,
            "range": "± 3322",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23732310,
            "range": "± 24874",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 98030,
            "range": "± 636",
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
            "value": 446,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1038953,
            "range": "± 13304",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1742430226,
            "range": "± 60151078",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 366039,
            "range": "± 7161",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228494,
            "range": "± 2220",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 99599,
            "range": "± 1591",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 366049,
            "range": "± 4099",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 248446,
            "range": "± 2780",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 100709,
            "range": "± 2278",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 274320,
            "range": "± 3007",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 98314,
            "range": "± 1109",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 447,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 503,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 391691,
            "range": "± 9626",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10952102,
            "range": "± 403443",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1060683,
            "range": "± 33052",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1121209895,
            "range": "± 8678057",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1121167995,
            "range": "± 9860131",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10135996192,
            "range": "± 38047343",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10136757410,
            "range": "± 45173882",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 272388287572,
            "range": "± 2223256736",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 274814145121,
            "range": "± 2050943502",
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
        "date": 1793379043551,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14348993,
            "range": "± 771702",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 45219766,
            "range": "± 767803",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68805812,
            "range": "± 1397824",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 200469006,
            "range": "± 11760708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 766947599,
            "range": "± 8989761",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 297213277,
            "range": "± 4622989",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4061435,
            "range": "± 24831",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 417884267,
            "range": "± 857677",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2592263,
            "range": "± 65898",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6954,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7631,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2487390,
            "range": "± 73396",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2749869,
            "range": "± 48668",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 320201457,
            "range": "± 15802971",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15428716744,
            "range": "± 457049035",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39509141,
            "range": "± 113593",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15383122,
            "range": "± 52051",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 265767,
            "range": "± 7049",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39496402,
            "range": "± 176165",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15679094,
            "range": "± 104692",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 285140,
            "range": "± 22624",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23613628,
            "range": "± 81939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 103235,
            "range": "± 1190",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 375,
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
            "value": 1053375,
            "range": "± 10481",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2019142870,
            "range": "± 9088722",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 370842,
            "range": "± 12439",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 229680,
            "range": "± 4640",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 106644,
            "range": "± 1803",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 370112,
            "range": "± 7486",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 243984,
            "range": "± 2873",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 106171,
            "range": "± 1410",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 284134,
            "range": "± 6276",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 103832,
            "range": "± 1465",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 404794,
            "range": "± 10987",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12703484,
            "range": "± 849278",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1008234,
            "range": "± 43798",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1171116553,
            "range": "± 38351384",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1174343114,
            "range": "± 37294523",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10174034622,
            "range": "± 157749520",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10168925972,
            "range": "± 163032020",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 272747383445,
            "range": "± 1681986187",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 275521644534,
            "range": "± 5041682618",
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
        "date": 1793463912533,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14232006,
            "range": "± 757901",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44802967,
            "range": "± 997741",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68278247,
            "range": "± 1231323",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 199411354,
            "range": "± 11304119",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 754044369,
            "range": "± 16251522",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 272582096,
            "range": "± 2048792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3669774,
            "range": "± 67078",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 416473477,
            "range": "± 8293364",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2608189,
            "range": "± 13320",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7997,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8685,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2491884,
            "range": "± 79512",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2731491,
            "range": "± 29781",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 327067684,
            "range": "± 16168694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15848408499,
            "range": "± 449276714",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39272524,
            "range": "± 75980",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15271897,
            "range": "± 32130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 274355,
            "range": "± 6086",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 39263931,
            "range": "± 60335",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15620588,
            "range": "± 83914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 275281,
            "range": "± 7101",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 23454587,
            "range": "± 44988",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 101609,
            "range": "± 394",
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
            "value": 443,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1059609,
            "range": "± 16216",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2005575191,
            "range": "± 87802992",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 368337,
            "range": "± 14723",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 232645,
            "range": "± 3025",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 104805,
            "range": "± 1324",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 377416,
            "range": "± 16056",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 251257,
            "range": "± 26026",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 103524,
            "range": "± 1638",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 286975,
            "range": "± 15522",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 101285,
            "range": "± 1152",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 376,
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
            "value": 424890,
            "range": "± 76988",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 13034909,
            "range": "± 152447",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1074968,
            "range": "± 33485",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1145216636,
            "range": "± 30791446",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1144986507,
            "range": "± 29881583",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10007241932,
            "range": "± 152075992",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10001143461,
            "range": "± 159385533",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280350034808,
            "range": "± 1473368076",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 280727380768,
            "range": "± 1357876703",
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
        "date": 1793547606566,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8617638,
            "range": "± 257902",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28324711,
            "range": "± 715339",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42779385,
            "range": "± 1073454",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 123196115,
            "range": "± 4620898",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 388903879,
            "range": "± 6093998",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 153659693,
            "range": "± 1496375",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2857676,
            "range": "± 17039",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 212413140,
            "range": "± 1467712",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1766742,
            "range": "± 29384",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3514,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3809,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1706843,
            "range": "± 57651",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1939697,
            "range": "± 51085",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 219034931,
            "range": "± 2410696",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9053915688,
            "range": "± 750974973",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22024206,
            "range": "± 955278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8815160,
            "range": "± 180535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 168522,
            "range": "± 8403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 21186678,
            "range": "± 576238",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9040701,
            "range": "± 144794",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 170483,
            "range": "± 13033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13442366,
            "range": "± 228483",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 67774,
            "range": "± 653",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 217,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 223,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 638169,
            "range": "± 8393",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1248955905,
            "range": "± 17889514",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 206162,
            "range": "± 18958",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 137829,
            "range": "± 6914",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67260,
            "range": "± 3405",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 205154,
            "range": "± 5489",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 148477,
            "range": "± 2834",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 66896,
            "range": "± 3483",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 165709,
            "range": "± 10359",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66966,
            "range": "± 5551",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 209,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 214,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 250551,
            "range": "± 5810",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7956397,
            "range": "± 202863",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 636713,
            "range": "± 53306",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 607185049,
            "range": "± 9423186",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 604462950,
            "range": "± 6413167",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5227811704,
            "range": "± 69297230",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5270302488,
            "range": "± 89936251",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 130518420163,
            "range": "± 2539493738",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 132740575582,
            "range": "± 4715400644",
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
        "date": 1793650675638,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9898502,
            "range": "± 384764",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29674063,
            "range": "± 1312382",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47769212,
            "range": "± 2412993",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 130435908,
            "range": "± 7862577",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 572468875,
            "range": "± 8812247",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 205991178,
            "range": "± 1902540",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2581748,
            "range": "± 80610",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 277335459,
            "range": "± 11202725",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2024942,
            "range": "± 13550",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6691,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7125,
            "range": "± 438",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1916824,
            "range": "± 269651",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2390378,
            "range": "± 68872",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 236433139,
            "range": "± 11601241",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9586567362,
            "range": "± 229457818",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24663733,
            "range": "± 324530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8747866,
            "range": "± 119517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 234552,
            "range": "± 3472",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25952918,
            "range": "± 613937",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9110970,
            "range": "± 401595",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 229365,
            "range": "± 8968",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15327543,
            "range": "± 618994",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 70029,
            "range": "± 2111",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 292,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 708031,
            "range": "± 30636",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1354162143,
            "range": "± 33127326",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 221551,
            "range": "± 7022",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 164047,
            "range": "± 8406",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 81271,
            "range": "± 4642",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 220958,
            "range": "± 7720",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177470,
            "range": "± 8682",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 73916,
            "range": "± 4158",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 168985,
            "range": "± 6407",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 73002,
            "range": "± 2575",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 298,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 306,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 284085,
            "range": "± 14311",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8944439,
            "range": "± 424398",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 735246,
            "range": "± 43367",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 795460083,
            "range": "± 27014828",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 796736783,
            "range": "± 23087261",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9356447092,
            "range": "± 640703963",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8956770786,
            "range": "± 708791677",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 372853324111,
            "range": "± 7742339217",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 382350318300,
            "range": "± 7674039949",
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
        "date": 1793728381583,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14256290,
            "range": "± 185880",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44904089,
            "range": "± 1008917",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68182569,
            "range": "± 1543433",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198270348,
            "range": "± 4690583",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 732543424,
            "range": "± 12402186",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268363847,
            "range": "± 704298",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3636776,
            "range": "± 231583",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 380723847,
            "range": "± 9670293",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2660818,
            "range": "± 13216",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6996,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7691,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2470633,
            "range": "± 21612",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2707502,
            "range": "± 23886",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 318680884,
            "range": "± 2675459",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14066909907,
            "range": "± 286587299",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37388900,
            "range": "± 752293",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14792200,
            "range": "± 26493",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 298498,
            "range": "± 6862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37441904,
            "range": "± 790122",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15090081,
            "range": "± 1270803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 298802,
            "range": "± 4216",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22476661,
            "range": "± 594660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 104029,
            "range": "± 577",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 997406,
            "range": "± 13272",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2097941426,
            "range": "± 127841650",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 360102,
            "range": "± 7340",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 228897,
            "range": "± 2091",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 103143,
            "range": "± 1203",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 362511,
            "range": "± 9277",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 242218,
            "range": "± 3084",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 102914,
            "range": "± 1101",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 275617,
            "range": "± 5096",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 100096,
            "range": "± 1074",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 487,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 402031,
            "range": "± 8826",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12681316,
            "range": "± 502255",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1017312,
            "range": "± 38919",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1170041033,
            "range": "± 37995273",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1172062973,
            "range": "± 37921894",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10131809810,
            "range": "± 152269328",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10133828363,
            "range": "± 164604810",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 281894179617,
            "range": "± 1819300514",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 279981764761,
            "range": "± 1361687573",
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
        "date": 1793815865290,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14253955,
            "range": "± 1583522",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44962788,
            "range": "± 692485",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 68240564,
            "range": "± 1452963",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 200263193,
            "range": "± 6207938",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 728097877,
            "range": "± 7610528",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 267944494,
            "range": "± 808357",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4076830,
            "range": "± 138379",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 417384404,
            "range": "± 13320160",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2626729,
            "range": "± 22299",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6748,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7406,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2487301,
            "range": "± 126231",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2749753,
            "range": "± 34576",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 317421438,
            "range": "± 1171896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14179218388,
            "range": "± 91916568",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38398557,
            "range": "± 524938",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14853716,
            "range": "± 1202870",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 300380,
            "range": "± 17103",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38446582,
            "range": "± 256745",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15093280,
            "range": "± 48263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 315812,
            "range": "± 69060",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22030579,
            "range": "± 123017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 105896,
            "range": "± 744",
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
            "value": 499,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 993870,
            "range": "± 134286",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2111231111,
            "range": "± 11836749",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 361471,
            "range": "± 6958",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 227811,
            "range": "± 17731",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 103085,
            "range": "± 1311",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 360936,
            "range": "± 6104",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 242585,
            "range": "± 4138",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 102448,
            "range": "± 1486",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 274102,
            "range": "± 6615",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 100221,
            "range": "± 1160",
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
            "value": 490,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 407019,
            "range": "± 10082",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12702345,
            "range": "± 549032",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1033237,
            "range": "± 138063",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1186511202,
            "range": "± 39082374",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1184465366,
            "range": "± 39122033",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10214814466,
            "range": "± 154426590",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10225756890,
            "range": "± 183656599",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 275110741161,
            "range": "± 2114200745",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 277207020449,
            "range": "± 2330317727",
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
        "date": 1793902314774,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12654016,
            "range": "± 705669",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 40005986,
            "range": "± 2295559",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 60692730,
            "range": "± 3218399",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 182605132,
            "range": "± 11115774",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 714776190,
            "range": "± 16328831",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 282933245,
            "range": "± 14037444",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4285137,
            "range": "± 149590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 367941392,
            "range": "± 8939829",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2366728,
            "range": "± 42936",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5721,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6275,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2278770,
            "range": "± 118550",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2642631,
            "range": "± 164752",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 287440612,
            "range": "± 12969451",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12796673012,
            "range": "± 163466266",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 35066977,
            "range": "± 1297191",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 12645992,
            "range": "± 455253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 490773,
            "range": "± 39171",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 34505150,
            "range": "± 749552",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13312091,
            "range": "± 273952",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 491642,
            "range": "± 77282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18799471,
            "range": "± 485588",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 89982,
            "range": "± 1383",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 403,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 448,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 931821,
            "range": "± 42554",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1734032322,
            "range": "± 23813750",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 325886,
            "range": "± 16667",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 206490,
            "range": "± 12234",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 87558,
            "range": "± 6859",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 321958,
            "range": "± 15991",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 217259,
            "range": "± 10954",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 89171,
            "range": "± 5213",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 251457,
            "range": "± 42546",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 88281,
            "range": "± 4570",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 396,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 459,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 360700,
            "range": "± 21695",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9848979,
            "range": "± 770927",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 994092,
            "range": "± 89676",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1150945388,
            "range": "± 16506406",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143433557,
            "range": "± 20240595",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9762690243,
            "range": "± 148005621",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10160291161,
            "range": "± 293753352",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 285693300770,
            "range": "± 1926598153",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 283750269568,
            "range": "± 3012940616",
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
        "date": 1793982745546,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8781405,
            "range": "± 510636",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28115106,
            "range": "± 543656",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 42493203,
            "range": "± 916322",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125184453,
            "range": "± 5371849",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 391735897,
            "range": "± 8601313",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 147847005,
            "range": "± 1962716",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2965587,
            "range": "± 31650",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 212714171,
            "range": "± 3034988",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1825210,
            "range": "± 22983",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3399,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3764,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1710516,
            "range": "± 47785",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1844270,
            "range": "± 50226",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 207655525,
            "range": "± 2597438",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8934367124,
            "range": "± 471374262",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19966260,
            "range": "± 284485",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8580995,
            "range": "± 76679",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 177869,
            "range": "± 19588",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20553197,
            "range": "± 575996",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8807322,
            "range": "± 138050",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 180040,
            "range": "± 8390",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13110938,
            "range": "± 156977",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65478,
            "range": "± 1086",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 211,
            "range": "± 5",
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
            "value": 611602,
            "range": "± 6125",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1221065602,
            "range": "± 11645869",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 211330,
            "range": "± 8425",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 140074,
            "range": "± 4925",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67082,
            "range": "± 5242",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 213623,
            "range": "± 9956",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 148166,
            "range": "± 9983",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 68127,
            "range": "± 1326",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 161539,
            "range": "± 4262",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66970,
            "range": "± 3418",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 211,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 223,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 239330,
            "range": "± 5761",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7762458,
            "range": "± 148043",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 630339,
            "range": "± 62920",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 676802443,
            "range": "± 10877355",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 658524502,
            "range": "± 10173215",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5594171048,
            "range": "± 64300194",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5520619569,
            "range": "± 91757362",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 153302920239,
            "range": "± 3258576410",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 151073216553,
            "range": "± 2390090799",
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
        "date": 1794068156665,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10791928,
            "range": "± 527275",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 34360057,
            "range": "± 516683",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 52527763,
            "range": "± 2034133",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 152809098,
            "range": "± 2835123",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 630374229,
            "range": "± 7729847",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 228080697,
            "range": "± 1036065",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3479099,
            "range": "± 38095",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 330485508,
            "range": "± 3673292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2080901,
            "range": "± 4204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4987,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5537,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2020647,
            "range": "± 46229",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2189735,
            "range": "± 82632",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 264977706,
            "range": "± 3667632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10921328715,
            "range": "± 277234660",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29067725,
            "range": "± 174818",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10954579,
            "range": "± 83445",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 225518,
            "range": "± 7892",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29082609,
            "range": "± 230663",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11235711,
            "range": "± 56117",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 226922,
            "range": "± 8538",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16186838,
            "range": "± 609459",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 75178,
            "range": "± 767",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795687,
            "range": "± 11214",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1343462512,
            "range": "± 4935318",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 277991,
            "range": "± 7907",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 173274,
            "range": "± 1653",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 75703,
            "range": "± 984",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 277031,
            "range": "± 6587",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 190879,
            "range": "± 1288",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 76349,
            "range": "± 1164",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202022,
            "range": "± 2208",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 74245,
            "range": "± 1075",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 373,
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
            "value": 305492,
            "range": "± 5906",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8490752,
            "range": "± 212948",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826775,
            "range": "± 32348",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 942936393,
            "range": "± 20177742",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 879093533,
            "range": "± 14657209",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8104802633,
            "range": "± 39110660",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8097001420,
            "range": "± 31881987",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 235635319957,
            "range": "± 3374850693",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 238257578176,
            "range": "± 3116448048",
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
        "date": 1794157468588,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13789914,
            "range": "± 839378",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 43659911,
            "range": "± 615742",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66177803,
            "range": "± 1439133",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193008079,
            "range": "± 11329696",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 870696972,
            "range": "± 23720217",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 305406724,
            "range": "± 3581265",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3928484,
            "range": "± 90828",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 522757784,
            "range": "± 16881292",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2607186,
            "range": "± 13341",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7878,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8585,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2510600,
            "range": "± 25101",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2749168,
            "range": "± 46282",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 328188776,
            "range": "± 16260638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14302727451,
            "range": "± 514106252",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38346333,
            "range": "± 745673",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14666209,
            "range": "± 133336",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 264390,
            "range": "± 3306",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37229972,
            "range": "± 460937",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14897565,
            "range": "± 82188",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 277187,
            "range": "± 7976",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 25463802,
            "range": "± 1437432",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 102831,
            "range": "± 7368",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 374,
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
            "value": 990534,
            "range": "± 9609",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1964711415,
            "range": "± 6998743",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 375519,
            "range": "± 7249",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 229670,
            "range": "± 24538",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 103962,
            "range": "± 1199",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 374346,
            "range": "± 7220",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 245310,
            "range": "± 2687",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 104048,
            "range": "± 1277",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 281974,
            "range": "± 4541",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 100221,
            "range": "± 4525",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 427,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 401707,
            "range": "± 14367",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 12641551,
            "range": "± 150311",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1012356,
            "range": "± 66611",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1052065054,
            "range": "± 39005161",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1053358915,
            "range": "± 40050330",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9581439393,
            "range": "± 166585836",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9559832124,
            "range": "± 149889921",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 279402560214,
            "range": "± 2251454354",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 280393517876,
            "range": "± 2831588281",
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
        "date": 1794255039186,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14142056,
            "range": "± 140082",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44783274,
            "range": "± 3815792",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 67765469,
            "range": "± 1509829",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 198040010,
            "range": "± 4140383",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 785622064,
            "range": "± 12922626",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 268850341,
            "range": "± 28336968",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3713484,
            "range": "± 60918",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 448635144,
            "range": "± 22977784",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2569555,
            "range": "± 10174",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6741,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7445,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2471495,
            "range": "± 21088",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2747639,
            "range": "± 153309",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 303238884,
            "range": "± 1178889",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14108487497,
            "range": "± 582338965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36278568,
            "range": "± 119197",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13608507,
            "range": "± 16633",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 275384,
            "range": "± 11885",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36390824,
            "range": "± 703076",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13924522,
            "range": "± 16031",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 273022,
            "range": "± 8426",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21634925,
            "range": "± 205794",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 105220,
            "range": "± 532",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 442,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 502,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 976904,
            "range": "± 15136",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 2065626070,
            "range": "± 82715507",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 368516,
            "range": "± 13077",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 229190,
            "range": "± 3537",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 102555,
            "range": "± 1379",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 371178,
            "range": "± 9133",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 243131,
            "range": "± 25311",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 104490,
            "range": "± 2179",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 283762,
            "range": "± 9831",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 101372,
            "range": "± 1309",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 438,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 425017,
            "range": "± 10774",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 13022585,
            "range": "± 109593",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1088310,
            "range": "± 51142",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1166531888,
            "range": "± 37239192",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1166300477,
            "range": "± 36023907",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10127597190,
            "range": "± 156782623",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10111752016,
            "range": "± 160594710",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271616182500,
            "range": "± 2097445896",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 270510428394,
            "range": "± 1914001949",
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
        "date": 1794333202713,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10529288,
            "range": "± 524132",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 33477215,
            "range": "± 535306",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51160976,
            "range": "± 869020",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 147077841,
            "range": "± 2696771",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629165112,
            "range": "± 6132066",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 230312814,
            "range": "± 2145344",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3428684,
            "range": "± 53884",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328372585,
            "range": "± 5183734",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2088484,
            "range": "± 25241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4978,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5536,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2001250,
            "range": "± 36908",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2185229,
            "range": "± 80505",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 255304099,
            "range": "± 3862564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10933170718,
            "range": "± 283214742",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29585680,
            "range": "± 39354",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10930068,
            "range": "± 21316",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 274374,
            "range": "± 29671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31108838,
            "range": "± 257754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11226726,
            "range": "± 47525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 273166,
            "range": "± 23889",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16727880,
            "range": "± 21937",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 74857,
            "range": "± 848",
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
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 791317,
            "range": "± 8282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1352854269,
            "range": "± 6856144",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 284190,
            "range": "± 33672",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 177423,
            "range": "± 8994",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 76984,
            "range": "± 14085",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 311780,
            "range": "± 6046",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 192433,
            "range": "± 5154",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 77441,
            "range": "± 1915",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 210634,
            "range": "± 6832",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 75422,
            "range": "± 963",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 7",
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
            "value": 318277,
            "range": "± 10055",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8973093,
            "range": "± 254486",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 837526,
            "range": "± 45209",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 893568585,
            "range": "± 26192493",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 944177893,
            "range": "± 20768545",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8100163457,
            "range": "± 50889221",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8078345932,
            "range": "± 37831323",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230364637400,
            "range": "± 3758638941",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231438304080,
            "range": "± 1093043121",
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
        "date": 1794415184408,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8610959,
            "range": "± 502068",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27396116,
            "range": "± 638502",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40937995,
            "range": "± 771395",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 120223698,
            "range": "± 3821321",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 415826103,
            "range": "± 28860358",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 156892338,
            "range": "± 1359440",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2644795,
            "range": "± 94067",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 235045808,
            "range": "± 5318800",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1768746,
            "range": "± 23323",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3314,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3583,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1685708,
            "range": "± 158601",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1878876,
            "range": "± 74108",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 208223172,
            "range": "± 2715284",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8828000158,
            "range": "± 821463702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19209697,
            "range": "± 258945",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7782401,
            "range": "± 167500",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 152644,
            "range": "± 9884",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18627673,
            "range": "± 610463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7982734,
            "range": "± 121932",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 147909,
            "range": "± 5385",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12730938,
            "range": "± 424262",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 67988,
            "range": "± 1215",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 215,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 219,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 582250,
            "range": "± 12230",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1246071443,
            "range": "± 9339991",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 200928,
            "range": "± 4495",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 136912,
            "range": "± 4366",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 67334,
            "range": "± 1640",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 203763,
            "range": "± 3085",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 146641,
            "range": "± 2854",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 66177,
            "range": "± 1083",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 160364,
            "range": "± 8351",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66349,
            "range": "± 4073",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 211,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 216,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 250110,
            "range": "± 6425",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8030540,
            "range": "± 184350",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 626301,
            "range": "± 45223",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 687687912,
            "range": "± 7063385",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 684891242,
            "range": "± 6918682",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5616499912,
            "range": "± 81459247",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5728847670,
            "range": "± 78442222",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 151045614055,
            "range": "± 5170628490",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 149961009854,
            "range": "± 2754924882",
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
        "date": 1794513847419,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13078388,
            "range": "± 221705",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41470270,
            "range": "± 1030868",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 61432888,
            "range": "± 1390572",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 181495297,
            "range": "± 4134615",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 648646273,
            "range": "± 2950653",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 230558464,
            "range": "± 5489371",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3789956,
            "range": "± 31827",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 375257349,
            "range": "± 1232369",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2819388,
            "range": "± 14893",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6993,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7437,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2687886,
            "range": "± 68374",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 3368659,
            "range": "± 41382",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 356941850,
            "range": "± 5400677",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13435076998,
            "range": "± 1060703743",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29919035,
            "range": "± 313649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11254619,
            "range": "± 482084",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 234530,
            "range": "± 9882",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30103065,
            "range": "± 402744",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11595701,
            "range": "± 501367",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 239193,
            "range": "± 6082",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18136061,
            "range": "± 252502",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 93262,
            "range": "± 917",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 373,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 386,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 988579,
            "range": "± 6858",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1929586834,
            "range": "± 16261952",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 302789,
            "range": "± 7400",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 209796,
            "range": "± 2841",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 97077,
            "range": "± 1292",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 300956,
            "range": "± 8311",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 230609,
            "range": "± 3329",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 96850,
            "range": "± 1278",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 247106,
            "range": "± 6221",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 93560,
            "range": "± 1994",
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
            "value": 330,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 410574,
            "range": "± 28286",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 13702592,
            "range": "± 360058",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1039810,
            "range": "± 80492",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1101713438,
            "range": "± 16046354",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1097982537,
            "range": "± 14324253",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12834621954,
            "range": "± 94206406",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12817341364,
            "range": "± 82506110",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 449770326407,
            "range": "± 4527070766",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 449617633593,
            "range": "± 6150202142",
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
        "date": 1794593284024,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13395219,
            "range": "± 1588981",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41521974,
            "range": "± 581039",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64147741,
            "range": "± 1170652",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 185802725,
            "range": "± 3221496",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 765953350,
            "range": "± 36722622",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 306560492,
            "range": "± 3948008",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3350624,
            "range": "± 60285",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 502131509,
            "range": "± 22252441",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2187941,
            "range": "± 141371",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6959,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7632,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2084409,
            "range": "± 20443",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2362418,
            "range": "± 31295",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 233325585,
            "range": "± 14178017",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13536697697,
            "range": "± 731632973",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 35920683,
            "range": "± 473033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13420425,
            "range": "± 55993",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 294425,
            "range": "± 13560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38547026,
            "range": "± 708489",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13835615,
            "range": "± 80896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 287666,
            "range": "± 14129",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21671163,
            "range": "± 533756",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87362,
            "range": "± 617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 375,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 436,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 977871,
            "range": "± 12549",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1441048434,
            "range": "± 10697239",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 363802,
            "range": "± 9498",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 218529,
            "range": "± 2929",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88253,
            "range": "± 3170",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 367988,
            "range": "± 9760",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 237066,
            "range": "± 3406",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88120,
            "range": "± 1639",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 275587,
            "range": "± 11753",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86040,
            "range": "± 1145",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 383,
            "range": "± 1",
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
            "value": 330593,
            "range": "± 50249",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9160069,
            "range": "± 149154",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1097667,
            "range": "± 98257",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1062388119,
            "range": "± 40003518",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1052685887,
            "range": "± 34665688",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9539839560,
            "range": "± 170462558",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9581416023,
            "range": "± 170543306",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 285931353328,
            "range": "± 1288804241",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 285417312129,
            "range": "± 1069331262",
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
        "date": 1794670430557,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7876424,
            "range": "± 329471",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26063674,
            "range": "± 591702",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39632778,
            "range": "± 1294674",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 118605839,
            "range": "± 3892435",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 393683965,
            "range": "± 7462183",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 168691622,
            "range": "± 4031773",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2150770,
            "range": "± 131505",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 225321032,
            "range": "± 12277525",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1383071,
            "range": "± 25751",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3129,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3480,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1312291,
            "range": "± 42161",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1540366,
            "range": "± 28657",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 167226376,
            "range": "± 2815986",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8334738524,
            "range": "± 598128649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19954298,
            "range": "± 244797",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7793548,
            "range": "± 103497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 152093,
            "range": "± 10467",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 19484553,
            "range": "± 196004",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8071333,
            "range": "± 138823",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 204473,
            "range": "± 8661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12192967,
            "range": "± 242607",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 51746,
            "range": "± 1162",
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
            "value": 215,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 596505,
            "range": "± 4373",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 842637363,
            "range": "± 16866453",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 193345,
            "range": "± 3814",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 124759,
            "range": "± 1480",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51137,
            "range": "± 2419",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 193593,
            "range": "± 10167",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 135426,
            "range": "± 7978",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50182,
            "range": "± 1325",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 153478,
            "range": "± 5964",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49218,
            "range": "± 3293",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 207,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 214,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 192503,
            "range": "± 8717",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5332806,
            "range": "± 80815",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 736547,
            "range": "± 50623",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 612798959,
            "range": "± 14541798",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 606206458,
            "range": "± 17052074",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5206300708,
            "range": "± 132835759",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5410199567,
            "range": "± 121236563",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 141704048104,
            "range": "± 4439351395",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 141744672422,
            "range": "± 2407053912",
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
        "date": 1794765404461,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9781712,
            "range": "± 184091",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28789606,
            "range": "± 723899",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46105079,
            "range": "± 1524908",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126166189,
            "range": "± 6111381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 605774325,
            "range": "± 779467",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 219361077,
            "range": "± 1552088",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2489331,
            "range": "± 27653",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 325580436,
            "range": "± 3887090",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1801469,
            "range": "± 8692",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6491,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6772,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1693184,
            "range": "± 24008",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2192862,
            "range": "± 12986",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 216717983,
            "range": "± 1053253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9277945341,
            "range": "± 863122033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 25764176,
            "range": "± 402630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11428003,
            "range": "± 79678",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 283849,
            "range": "± 3323",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26296492,
            "range": "± 286762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11688042,
            "range": "± 39922",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 283450,
            "range": "± 3455",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13666834,
            "range": "± 94693",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 45971,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 264,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 269,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 708474,
            "range": "± 3455",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1110762515,
            "range": "± 3605871",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 204650,
            "range": "± 4910",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 156767,
            "range": "± 2343",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50782,
            "range": "± 906",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 207130,
            "range": "± 4483",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 160286,
            "range": "± 2063",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50667,
            "range": "± 838",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 138958,
            "range": "± 2149",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49878,
            "range": "± 924",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 277,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 288,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 255478,
            "range": "± 7951",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7799776,
            "range": "± 112108",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 780648,
            "range": "± 78637",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 783383441,
            "range": "± 9324177",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 782072958,
            "range": "± 8554263",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9865803383,
            "range": "± 337346891",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8140088075,
            "range": "± 921287286",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 370210992696,
            "range": "± 11371338412",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 364375818071,
            "range": "± 11981955660",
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
        "date": 1794859690121,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9970056,
            "range": "± 468308",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29096423,
            "range": "± 865248",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46534746,
            "range": "± 1383350",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126556425,
            "range": "± 6376078",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616603489,
            "range": "± 1964355",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 220047508,
            "range": "± 1723311",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2497280,
            "range": "± 53105",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 326692284,
            "range": "± 10747656",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1798977,
            "range": "± 8670",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6374,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6721,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1680783,
            "range": "± 14634",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2182373,
            "range": "± 18927",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 215669674,
            "range": "± 2082267",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9337642491,
            "range": "± 602114285",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28610941,
            "range": "± 508176",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8852300,
            "range": "± 26150",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 197241,
            "range": "± 3751",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 27369039,
            "range": "± 309931",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9242442,
            "range": "± 44452",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 197450,
            "range": "± 3822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 15473558,
            "range": "± 633930",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 46462,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 276,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 267,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 686230,
            "range": "± 2895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1119425264,
            "range": "± 3017816",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 215163,
            "range": "± 5168",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 149226,
            "range": "± 4325",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 47529,
            "range": "± 2245",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 216493,
            "range": "± 4936",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 160418,
            "range": "± 3481",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 47859,
            "range": "± 910",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 146371,
            "range": "± 3869",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 46707,
            "range": "± 1059",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 319,
            "range": "± 4",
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
            "value": 258170,
            "range": "± 7379",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7181868,
            "range": "± 107668",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 738339,
            "range": "± 45381",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 790542791,
            "range": "± 8630402",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 790118774,
            "range": "± 8463274",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9790198548,
            "range": "± 731028872",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9826207865,
            "range": "± 722970421",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 354837604354,
            "range": "± 1384614484",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 355234652426,
            "range": "± 1585669058",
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
        "date": 1794942500723,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10334607,
            "range": "± 516152",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32688491,
            "range": "± 441241",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50650468,
            "range": "± 891071",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 148021293,
            "range": "± 3914349",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 620529690,
            "range": "± 7608397",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224236056,
            "range": "± 4662224",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2829258,
            "range": "± 54568",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 317610898,
            "range": "± 3228818",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1772881,
            "range": "± 34902",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6045,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6605,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1698900,
            "range": "± 29669",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1812599,
            "range": "± 40240",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 193276216,
            "range": "± 1323661",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10424238756,
            "range": "± 356095692",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29168568,
            "range": "± 202478",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11200789,
            "range": "± 181499",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 198619,
            "range": "± 10327",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29090567,
            "range": "± 66201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11876748,
            "range": "± 60681",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 214594,
            "range": "± 17993",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16281048,
            "range": "± 342793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 63577,
            "range": "± 899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 358,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 399,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 805260,
            "range": "± 5956",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 962644702,
            "range": "± 17567679",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 269014,
            "range": "± 17361",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 163036,
            "range": "± 3933",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65767,
            "range": "± 1060",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 268620,
            "range": "± 8107",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177245,
            "range": "± 7942",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67406,
            "range": "± 2320",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194477,
            "range": "± 11803",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 65383,
            "range": "± 852",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 391,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 248504,
            "range": "± 17101",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6190932,
            "range": "± 132496",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 833663,
            "range": "± 39314",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 887744728,
            "range": "± 14570385",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 881322360,
            "range": "± 5921419",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8069231552,
            "range": "± 53711164",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8029587499,
            "range": "± 35526688",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226911701027,
            "range": "± 2554560821",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 225520211338,
            "range": "± 2846310301",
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
        "date": 1795031963418,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13692772,
            "range": "± 841593",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42751751,
            "range": "± 852740",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65350592,
            "range": "± 5998088",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 188216616,
            "range": "± 4424931",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 842322681,
            "range": "± 9852058",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 296268894,
            "range": "± 4844004",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4120979,
            "range": "± 296521",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 476254128,
            "range": "± 2384398",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2355707,
            "range": "± 23132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7433,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8091,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2280916,
            "range": "± 86221",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2588755,
            "range": "± 36743",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 257210439,
            "range": "± 3290497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14992249542,
            "range": "± 377534671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37698788,
            "range": "± 167731",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14116247,
            "range": "± 150079",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 257530,
            "range": "± 2466",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38043348,
            "range": "± 240199",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15579556,
            "range": "± 2099737",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 259312,
            "range": "± 6874",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22769470,
            "range": "± 322428",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 92581,
            "range": "± 292",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 399,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 460,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1077395,
            "range": "± 12408",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1487393340,
            "range": "± 89074645",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 384945,
            "range": "± 12416",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 230002,
            "range": "± 4660",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 94385,
            "range": "± 2064",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 387413,
            "range": "± 18071",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 249562,
            "range": "± 3475",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 95073,
            "range": "± 1724",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 293175,
            "range": "± 8702",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 91890,
            "range": "± 2010",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 390,
            "range": "± 3",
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
            "value": 328700,
            "range": "± 10993",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9000554,
            "range": "± 682274",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1368134,
            "range": "± 61220",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1136626222,
            "range": "± 37843315",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1144734612,
            "range": "± 39537421",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12558104659,
            "range": "± 203239825",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12578819275,
            "range": "± 276931296",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 379576505984,
            "range": "± 12192498246",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 363797324986,
            "range": "± 9315838130",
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
        "date": 1795114155803,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10132391,
            "range": "± 129830",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31807205,
            "range": "± 383958",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49581512,
            "range": "± 1570747",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142140449,
            "range": "± 2493231",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616778921,
            "range": "± 6896584",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227891744,
            "range": "± 1589001",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2856642,
            "range": "± 71721",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 319926223,
            "range": "± 1578944",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1783446,
            "range": "± 24823",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5033,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5589,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1698786,
            "range": "± 25713",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1810818,
            "range": "± 18186",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 195147029,
            "range": "± 1434301",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10725380311,
            "range": "± 291487967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29432405,
            "range": "± 46976",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10694273,
            "range": "± 58026",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 300097,
            "range": "± 4499",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29468388,
            "range": "± 50766",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11078546,
            "range": "± 50874",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 304288,
            "range": "± 6140",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16275427,
            "range": "± 31108",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 61014,
            "range": "± 372",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 306,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 353,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 807076,
            "range": "± 7098",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 963918895,
            "range": "± 5060764",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 277844,
            "range": "± 10388",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162754,
            "range": "± 3268",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 64223,
            "range": "± 4309",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 276408,
            "range": "± 5289",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 178294,
            "range": "± 1921",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64007,
            "range": "± 1189",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 206189,
            "range": "± 2738",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61502,
            "range": "± 617",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 251651,
            "range": "± 6553",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6199045,
            "range": "± 164523",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 834052,
            "range": "± 39744",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 882690462,
            "range": "± 10679356",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 880772211,
            "range": "± 9947652",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8033632492,
            "range": "± 199714328",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8034722351,
            "range": "± 132037617",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226558230221,
            "range": "± 4219851933",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227445563211,
            "range": "± 5531608128",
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
        "date": 1795199492645,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10436903,
            "range": "± 575045",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32283392,
            "range": "± 1142476",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50288983,
            "range": "± 1284464",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 143928094,
            "range": "± 3572880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 708254297,
            "range": "± 12421139",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 264470641,
            "range": "± 4596995",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3202712,
            "range": "± 100208",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 380055663,
            "range": "± 13146799",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1897286,
            "range": "± 22018",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5470,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6005,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1866529,
            "range": "± 53542",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1945986,
            "range": "± 48233",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 197747388,
            "range": "± 5945528",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10814558518,
            "range": "± 284606166",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31286370,
            "range": "± 867090",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11037413,
            "range": "± 57240",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 219196,
            "range": "± 5328",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30878915,
            "range": "± 217549",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11818303,
            "range": "± 246937",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 225533,
            "range": "± 8720",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16861532,
            "range": "± 288541",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64958,
            "range": "± 899",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 313,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 373,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 887552,
            "range": "± 12015",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1029938341,
            "range": "± 13003846",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 276430,
            "range": "± 6465",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 163281,
            "range": "± 2072",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 64546,
            "range": "± 1564",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 280806,
            "range": "± 6730",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 186334,
            "range": "± 4881",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65025,
            "range": "± 1063",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202155,
            "range": "± 3761",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 62848,
            "range": "± 1770",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 312,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 367,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 257104,
            "range": "± 8006",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6406310,
            "range": "± 211037",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 850787,
            "range": "± 51747",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 941952916,
            "range": "± 24773105",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 962427882,
            "range": "± 21564066",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8550492802,
            "range": "± 176427471",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8749643496,
            "range": "± 186681089",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 248906885583,
            "range": "± 3005948194",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 242305619094,
            "range": "± 3991574515",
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
        "date": 1795285622861,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10176211,
            "range": "± 197261",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29951452,
            "range": "± 650793",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48138470,
            "range": "± 1347387",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133444094,
            "range": "± 5605329",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 599719175,
            "range": "± 8045928",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 225036517,
            "range": "± 3318843",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2534130,
            "range": "± 61379",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 364431365,
            "range": "± 23519480",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1785329,
            "range": "± 12935",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6094,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6427,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1736028,
            "range": "± 37868",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2126326,
            "range": "± 18814",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 216220519,
            "range": "± 1491430",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9448412265,
            "range": "± 103193733",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28800661,
            "range": "± 338399",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9312298,
            "range": "± 122866",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 249716,
            "range": "± 4664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28842358,
            "range": "± 188159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10293856,
            "range": "± 225708",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 251275,
            "range": "± 7599",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14598804,
            "range": "± 303218",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 47812,
            "range": "± 446",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 252,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 257,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 722878,
            "range": "± 3600",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1090740467,
            "range": "± 9785808",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 218628,
            "range": "± 4918",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 149416,
            "range": "± 1648",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 48808,
            "range": "± 743",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 219171,
            "range": "± 4117",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 161805,
            "range": "± 2402",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 48817,
            "range": "± 821",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 146341,
            "range": "± 3859",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 47729,
            "range": "± 777",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 270,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 274,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 256133,
            "range": "± 7990",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7096638,
            "range": "± 245932",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 758421,
            "range": "± 47476",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 816099828,
            "range": "± 8814260",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 814522727,
            "range": "± 10508417",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9608901629,
            "range": "± 749836274",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7729058306,
            "range": "± 788944712",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 354978645617,
            "range": "± 3552587858",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 356155149545,
            "range": "± 10486971367",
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
        "date": 1795372499960,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9917645,
            "range": "± 463114",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29572985,
            "range": "± 564391",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46580443,
            "range": "± 1858478",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 126872206,
            "range": "± 5254459",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 597626963,
            "range": "± 1453977",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 226693527,
            "range": "± 2573136",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3069091,
            "range": "± 178817",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 321699869,
            "range": "± 7248590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1793669,
            "range": "± 17869",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5933,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6280,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1692764,
            "range": "± 33184",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2247230,
            "range": "± 38298",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 216290662,
            "range": "± 1394063",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10024412227,
            "range": "± 254259750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29980299,
            "range": "± 603933",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9262896,
            "range": "± 56224",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 202638,
            "range": "± 2747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29786338,
            "range": "± 414212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9848285,
            "range": "± 498694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 198694,
            "range": "± 3955",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16719888,
            "range": "± 148267",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49703,
            "range": "± 247",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 314,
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
            "value": 735223,
            "range": "± 7674",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1111286191,
            "range": "± 6811063",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 220016,
            "range": "± 7346",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 158126,
            "range": "± 3652",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 49489,
            "range": "± 2213",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 230881,
            "range": "± 8367",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 166964,
            "range": "± 3236",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 49934,
            "range": "± 1224",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 147546,
            "range": "± 5929",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 48627,
            "range": "± 936",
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
            "value": 276,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 257716,
            "range": "± 8405",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7128011,
            "range": "± 165213",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 790718,
            "range": "± 54871",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 806098792,
            "range": "± 15079710",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 810410654,
            "range": "± 22889389",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9690186433,
            "range": "± 940152591",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9040369328,
            "range": "± 863453406",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 382983844259,
            "range": "± 9732954979",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 386015655905,
            "range": "± 8099166479",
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
        "date": 1795473441005,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 11002462,
            "range": "± 708680",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 34045628,
            "range": "± 1528706",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50921883,
            "range": "± 3000901",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 149277633,
            "range": "± 7448730",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 598339432,
            "range": "± 21467114",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 203913927,
            "range": "± 3974940",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2612995,
            "range": "± 59571",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 329536241,
            "range": "± 4932390",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2160103,
            "range": "± 47002",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6019,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6438,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2051895,
            "range": "± 88661",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2606299,
            "range": "± 140111",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 261835031,
            "range": "± 8494921",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 12200099708,
            "range": "± 824608172",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28344599,
            "range": "± 552081",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13514940,
            "range": "± 951042",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195957,
            "range": "± 4433",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 28230413,
            "range": "± 451958",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16667815,
            "range": "± 434198",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 198483,
            "range": "± 2931",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17540618,
            "range": "± 218013",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 74080,
            "range": "± 1294",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 350,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 335,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 856622,
            "range": "± 13647",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1312634838,
            "range": "± 26068151",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 259131,
            "range": "± 12182",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 174131,
            "range": "± 9410",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 73183,
            "range": "± 2369",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 256237,
            "range": "± 16593",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 189841,
            "range": "± 7593",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 73616,
            "range": "± 3734",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189799,
            "range": "± 9725",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 71462,
            "range": "± 2879",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 293,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 291,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 314029,
            "range": "± 18796",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8522815,
            "range": "± 544761",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 942729,
            "range": "± 80060",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 976813998,
            "range": "± 26649024",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 972257316,
            "range": "± 28922775",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9054598876,
            "range": "± 437571385",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9083461633,
            "range": "± 502431220",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 386147114292,
            "range": "± 8179106925",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 392113060716,
            "range": "± 5896305011",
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
        "date": 1795554460051,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10093716,
            "range": "± 142826",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31961532,
            "range": "± 1058235",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49344922,
            "range": "± 688639",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 141699459,
            "range": "± 2481615",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617233885,
            "range": "± 5722233",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224556255,
            "range": "± 1388384",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2777899,
            "range": "± 78643",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316265335,
            "range": "± 10456729",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1762276,
            "range": "± 9433",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4832,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5395,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1702333,
            "range": "± 56829",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1814860,
            "range": "± 34638",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 194746555,
            "range": "± 989110",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10661052028,
            "range": "± 186887628",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31000988,
            "range": "± 916630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11355277,
            "range": "± 266245",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 249291,
            "range": "± 4259",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30998032,
            "range": "± 38404",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11685432,
            "range": "± 38548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 270990,
            "range": "± 14509",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18446846,
            "range": "± 51073",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64223,
            "range": "± 1059",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 791746,
            "range": "± 15583",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 969027669,
            "range": "± 5415450",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 266175,
            "range": "± 5723",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 164692,
            "range": "± 1768",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65030,
            "range": "± 1326",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 265659,
            "range": "± 2469",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177319,
            "range": "± 1748",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65741,
            "range": "± 2462",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190650,
            "range": "± 3878",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 63762,
            "range": "± 1135",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 303,
            "range": "± 7",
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
            "value": 249513,
            "range": "± 6063",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6201853,
            "range": "± 76930",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 839905,
            "range": "± 37142",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 885056006,
            "range": "± 12997152",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 877883980,
            "range": "± 10085334",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8066459324,
            "range": "± 35281757",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8079519052,
            "range": "± 33826960",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 228255952877,
            "range": "± 4047835421",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 234260119814,
            "range": "± 3611626044",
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
        "date": 1795641914723,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10677384,
            "range": "± 611718",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 34169264,
            "range": "± 1439080",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51421355,
            "range": "± 3565436",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 148431711,
            "range": "± 8255173",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 667237217,
            "range": "± 7521178",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 234964812,
            "range": "± 3397549",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3225587,
            "range": "± 93183",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 406768258,
            "range": "± 2958363",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2458479,
            "range": "± 24277",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6923,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7371,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2239185,
            "range": "± 37106",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2880183,
            "range": "± 109752",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 283657584,
            "range": "± 6555638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11686966942,
            "range": "± 325783735",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30572085,
            "range": "± 717963",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 12899544,
            "range": "± 757264",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 233716,
            "range": "± 5630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31565075,
            "range": "± 900011",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14866051,
            "range": "± 671556",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 239416,
            "range": "± 5908",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18838823,
            "range": "± 485055",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 73096,
            "range": "± 1016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 293,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 295,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 841115,
            "range": "± 69080",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1426895354,
            "range": "± 45889120",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 280625,
            "range": "± 8895",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 187206,
            "range": "± 7868",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 81657,
            "range": "± 2262",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 270266,
            "range": "± 13783",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 205476,
            "range": "± 5927",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 82288,
            "range": "± 2208",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 213524,
            "range": "± 8802",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79279,
            "range": "± 2611",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 304,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 305,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 329046,
            "range": "± 19600",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8791947,
            "range": "± 535077",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 999157,
            "range": "± 107951",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1008255152,
            "range": "± 31568434",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 997351404,
            "range": "± 30932459",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8957597178,
            "range": "± 354240528",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10775129302,
            "range": "± 1084070500",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 384299804519,
            "range": "± 13806512708",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 379520642603,
            "range": "± 7064143787",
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
        "date": 1795720291424,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8042007,
            "range": "± 367339",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26321399,
            "range": "± 747474",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40427301,
            "range": "± 1092588",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 117897743,
            "range": "± 4632923",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 390688859,
            "range": "± 13280373",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 156863132,
            "range": "± 2353391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2247165,
            "range": "± 41102",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 219133200,
            "range": "± 2254140",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1370432,
            "range": "± 20805",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3301,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3570,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1315188,
            "range": "± 184597",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1535413,
            "range": "± 31599",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 158427744,
            "range": "± 2404093",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 7780691522,
            "range": "± 796488403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 20248295,
            "range": "± 599877",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9217197,
            "range": "± 138418",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 133406,
            "range": "± 4895",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 19378000,
            "range": "± 565165",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9288800,
            "range": "± 88574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 129938,
            "range": "± 2517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12993909,
            "range": "± 104866",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 46288,
            "range": "± 852",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 201,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 210,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 548724,
            "range": "± 5609",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 779767711,
            "range": "± 6910855",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 180034,
            "range": "± 6530",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 114169,
            "range": "± 2495",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 47651,
            "range": "± 1381",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 183142,
            "range": "± 17548",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 122992,
            "range": "± 4001",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 46957,
            "range": "± 882",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 142543,
            "range": "± 3874",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 47539,
            "range": "± 1329",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 202,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 204,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 179957,
            "range": "± 4739",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5075329,
            "range": "± 128141",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 601027,
            "range": "± 42285",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 581788000,
            "range": "± 11546281",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 582175532,
            "range": "± 9617580",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 4941234950,
            "range": "± 105656701",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4900464419,
            "range": "± 67862043",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 146836795469,
            "range": "± 1711927935",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 145135565976,
            "range": "± 2765070227",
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
        "date": 1795810389342,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13316655,
            "range": "± 856539",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41170924,
            "range": "± 533694",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63625254,
            "range": "± 2242011",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 183176181,
            "range": "± 10892538",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 753154188,
            "range": "± 11442241",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 269195565,
            "range": "± 3095459",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3515691,
            "range": "± 30792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 416354025,
            "range": "± 2242349",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2185545,
            "range": "± 161076",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6835,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7481,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2084212,
            "range": "± 18743",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2331982,
            "range": "± 24538",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 232974019,
            "range": "± 14050574",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13758005102,
            "range": "± 185467909",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36775146,
            "range": "± 604725",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13689009,
            "range": "± 91359",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 268856,
            "range": "± 9201",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36332759,
            "range": "± 368411",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13871448,
            "range": "± 155387",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 273879,
            "range": "± 7532",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21048578,
            "range": "± 308524",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87064,
            "range": "± 862",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 439,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 979923,
            "range": "± 8416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1430879056,
            "range": "± 5548391",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 339782,
            "range": "± 7745",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 211582,
            "range": "± 4390",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89345,
            "range": "± 1496",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 339373,
            "range": "± 7592",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 226280,
            "range": "± 3585",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88129,
            "range": "± 2567",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 253569,
            "range": "± 6904",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 85520,
            "range": "± 944",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 380,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 436,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 333735,
            "range": "± 61238",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9303839,
            "range": "± 197565",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1092875,
            "range": "± 128018",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1147564823,
            "range": "± 37204708",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1149051780,
            "range": "± 37796769",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9899978416,
            "range": "± 163399415",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9903813329,
            "range": "± 155222773",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 277314657521,
            "range": "± 1177948144",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 277714530144,
            "range": "± 921644738",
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
        "date": 1795892306305,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13234241,
            "range": "± 179535",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41482776,
            "range": "± 458568",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63295019,
            "range": "± 2160140",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 184703801,
            "range": "± 10810702",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 765688294,
            "range": "± 27347204",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 299841915,
            "range": "± 3951705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3426145,
            "range": "± 81360",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 487597541,
            "range": "± 3653071",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2195623,
            "range": "± 15660",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6836,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7553,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2083978,
            "range": "± 63244",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2348848,
            "range": "± 26383",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231982081,
            "range": "± 1616363",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13671367170,
            "range": "± 246449074",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43066306,
            "range": "± 1745719",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15933627,
            "range": "± 174801",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 239092,
            "range": "± 4178",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 41510590,
            "range": "± 1969181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16439663,
            "range": "± 270242",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 244411,
            "range": "± 9836",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 27207830,
            "range": "± 1789550",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85487,
            "range": "± 836",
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
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 987295,
            "range": "± 10868",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1389025245,
            "range": "± 88252566",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335335,
            "range": "± 6673",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 206117,
            "range": "± 3916",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86707,
            "range": "± 1498",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 336308,
            "range": "± 7887",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 221228,
            "range": "± 4064",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87047,
            "range": "± 1325",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 248119,
            "range": "± 5284",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 84389,
            "range": "± 989",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 5",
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
            "value": 330399,
            "range": "± 11078",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9210106,
            "range": "± 692013",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1076007,
            "range": "± 61453",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1145228059,
            "range": "± 40261403",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1144373873,
            "range": "± 38624255",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9975899826,
            "range": "± 152557759",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9980983723,
            "range": "± 173553778",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 280756004074,
            "range": "± 1670966240",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 281327877625,
            "range": "± 1484303717",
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
        "date": 1795978917379,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13280841,
            "range": "± 760624",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41237067,
            "range": "± 563307",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63544503,
            "range": "± 2094979",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 183588709,
            "range": "± 3482579",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 769687467,
            "range": "± 32268388",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301895983,
            "range": "± 3730317",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3195236,
            "range": "± 69350",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 479661216,
            "range": "± 11988556",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2178061,
            "range": "± 15987",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6786,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7495,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2087705,
            "range": "± 66512",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2347714,
            "range": "± 36447",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 232511262,
            "range": "± 2490525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13830661821,
            "range": "± 307502180",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39857806,
            "range": "± 1325548",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15586783,
            "range": "± 166445",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 303952,
            "range": "± 16664",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 40988304,
            "range": "± 1107338",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15743096,
            "range": "± 145288",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 299037,
            "range": "± 8309",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 25738053,
            "range": "± 1509283",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85069,
            "range": "± 676",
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
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1005973,
            "range": "± 8441",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1404626036,
            "range": "± 87091906",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 335847,
            "range": "± 6701",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 203483,
            "range": "± 2497",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 86836,
            "range": "± 2825",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 335237,
            "range": "± 10363",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 219232,
            "range": "± 11428",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87174,
            "range": "± 959",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 249109,
            "range": "± 4459",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83599,
            "range": "± 1137",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 384,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 443,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 331604,
            "range": "± 56712",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9236366,
            "range": "± 215827",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1090632,
            "range": "± 64949",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1145471099,
            "range": "± 40405571",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1147208801,
            "range": "± 37368083",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9986988952,
            "range": "± 161105836",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9995460814,
            "range": "± 163185054",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 282766299138,
            "range": "± 1163351878",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 282626770342,
            "range": "± 1177517289",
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
        "date": 1796081158072,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9521420,
            "range": "± 611065",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 27975686,
            "range": "± 2046587",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 43972559,
            "range": "± 826963",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 121917217,
            "range": "± 9894148",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 559143760,
            "range": "± 10357375",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 215209026,
            "range": "± 4526361",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2340430,
            "range": "± 125200",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 386430078,
            "range": "± 10740671",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1704345,
            "range": "± 10144",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5803,
            "range": "± 342",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5974,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1613788,
            "range": "± 119298",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2106874,
            "range": "± 134273",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 201447192,
            "range": "± 13293678",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9316704816,
            "range": "± 723124558",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29510546,
            "range": "± 1430967",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9328678,
            "range": "± 201212",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 188827,
            "range": "± 8108",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29452215,
            "range": "± 1484713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9480468,
            "range": "± 150777",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 185121,
            "range": "± 10131",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17863913,
            "range": "± 197898",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 63720,
            "range": "± 3543",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 237,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 239,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 679760,
            "range": "± 10067",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1025856375,
            "range": "± 40567840",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214144,
            "range": "± 11233",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 156001,
            "range": "± 9742",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 65346,
            "range": "± 3755",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 210610,
            "range": "± 8851",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 166567,
            "range": "± 8207",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 65996,
            "range": "± 3332",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 161734,
            "range": "± 7804",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 66771,
            "range": "± 1853",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 268,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 242,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 241560,
            "range": "± 11394",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6625045,
            "range": "± 407610",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 771369,
            "range": "± 89851",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 778164341,
            "range": "± 22450587",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 784231118,
            "range": "± 45581140",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8606184153,
            "range": "± 802521837",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9686893104,
            "range": "± 523963650",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 368080375934,
            "range": "± 3956836617",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 376473056325,
            "range": "± 18886188507",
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
        "date": 1796192954686,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10086913,
            "range": "± 588357",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31586494,
            "range": "± 386385",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48924113,
            "range": "± 683883",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142830090,
            "range": "± 2475692",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 659922273,
            "range": "± 2385617",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 236246587,
            "range": "± 1515848",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2832394,
            "range": "± 70308",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 351847383,
            "range": "± 9876510",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1776651,
            "range": "± 8614",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6234,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6779,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1697592,
            "range": "± 66640",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1814398,
            "range": "± 15855",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 196115551,
            "range": "± 2024870",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10502003190,
            "range": "± 83961757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30790666,
            "range": "± 132335",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10922282,
            "range": "± 33189",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195413,
            "range": "± 6572",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30748486,
            "range": "± 50562",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11223759,
            "range": "± 136196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 194053,
            "range": "± 5982",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18619016,
            "range": "± 34401",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62963,
            "range": "± 600",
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
            "value": 405,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 800592,
            "range": "± 5651",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 972131993,
            "range": "± 4810717",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 266297,
            "range": "± 6085",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 160213,
            "range": "± 1927",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62474,
            "range": "± 1339",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 265109,
            "range": "± 3657",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 176284,
            "range": "± 6902",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 62151,
            "range": "± 829",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 190805,
            "range": "± 2082",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 59937,
            "range": "± 729",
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
            "value": 392,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 248306,
            "range": "± 20821",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6181160,
            "range": "± 179424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 823963,
            "range": "± 32273",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 877651375,
            "range": "± 7274068",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 877782795,
            "range": "± 4967740",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7988131223,
            "range": "± 44364017",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7987651644,
            "range": "± 37952572",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 222579160205,
            "range": "± 3601763757",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 223021921962,
            "range": "± 2614360552",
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
        "date": 1796293401505,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7990161,
            "range": "± 117728",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26331520,
            "range": "± 551183",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39611325,
            "range": "± 854637",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 114930180,
            "range": "± 5415597",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 426810863,
            "range": "± 12223454",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 162210612,
            "range": "± 1581715",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2431409,
            "range": "± 102057",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 228251665,
            "range": "± 557279",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1455730,
            "range": "± 26488",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3372,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3622,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1365796,
            "range": "± 38417",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1617975,
            "range": "± 50126",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 168038977,
            "range": "± 2444288",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8471108256,
            "range": "± 626055181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 18818800,
            "range": "± 319638",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7742344,
            "range": "± 160671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 114876,
            "range": "± 3700",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18597618,
            "range": "± 359864",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7682886,
            "range": "± 73762",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 127056,
            "range": "± 9796",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 12582406,
            "range": "± 308520",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 47495,
            "range": "± 945",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 201,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 205,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 604107,
            "range": "± 18903",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 795713739,
            "range": "± 21914141",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 187843,
            "range": "± 6579",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 126995,
            "range": "± 4385",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51566,
            "range": "± 2082",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 192471,
            "range": "± 26234",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 139620,
            "range": "± 2913",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 52070,
            "range": "± 1917",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 153732,
            "range": "± 25325",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 51695,
            "range": "± 1513",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 207,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 216,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 192775,
            "range": "± 6398",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5351938,
            "range": "± 93650",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 651302,
            "range": "± 50927",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 605539243,
            "range": "± 12610313",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 613042190,
            "range": "± 10261642",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5223187603,
            "range": "± 110436340",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5118989643,
            "range": "± 156849641",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 142488700619,
            "range": "± 2343746600",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 142354113363,
            "range": "± 2963552626",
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
        "date": 1796410901293,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9787320,
            "range": "± 493812",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28913129,
            "range": "± 724177",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46077921,
            "range": "± 1545813",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125875151,
            "range": "± 4454910",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 584915005,
            "range": "± 1939268",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 204139055,
            "range": "± 4846992",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2487447,
            "range": "± 91132",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 350691879,
            "range": "± 12421354",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1785049,
            "range": "± 9470",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7130,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7443,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1687327,
            "range": "± 13284",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2180623,
            "range": "± 17712",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 215675123,
            "range": "± 1284747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9923238556,
            "range": "± 612700416",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30423529,
            "range": "± 363254",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8970395,
            "range": "± 37747",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 172462,
            "range": "± 2047",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30322476,
            "range": "± 281579",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9349666,
            "range": "± 37113",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 171700,
            "range": "± 1758",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17784258,
            "range": "± 91280",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48007,
            "range": "± 304",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 333,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 336,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 760482,
            "range": "± 8767",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1108633677,
            "range": "± 1721684",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 229427,
            "range": "± 6569",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 158835,
            "range": "± 1650",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 51084,
            "range": "± 850",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 225340,
            "range": "± 5751",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 167860,
            "range": "± 3130",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 51287,
            "range": "± 778",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 160192,
            "range": "± 3872",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50299,
            "range": "± 1359",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 270,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 272,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 254410,
            "range": "± 8782",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7113377,
            "range": "± 130975",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 798345,
            "range": "± 43402",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 800575863,
            "range": "± 10826397",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 799451145,
            "range": "± 10540248",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9018306965,
            "range": "± 914791559",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8107776359,
            "range": "± 788948651",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 356466007473,
            "range": "± 10450124831",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 356688590798,
            "range": "± 7476253447",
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
        "date": 1796501217732,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 12573006,
            "range": "± 808183",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 38746123,
            "range": "± 1022256",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 57565165,
            "range": "± 1464516",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 168022138,
            "range": "± 9370892",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 612769131,
            "range": "± 2904129",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 234558329,
            "range": "± 2032928",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3455616,
            "range": "± 37615",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 340597752,
            "range": "± 1567129",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2486246,
            "range": "± 12104",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7199,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7637,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2361012,
            "range": "± 25058",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2996001,
            "range": "± 50265",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 294280186,
            "range": "± 1192190",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13197488851,
            "range": "± 136905567",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29928571,
            "range": "± 171657",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11288963,
            "range": "± 124608",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 226163,
            "range": "± 8253",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29925705,
            "range": "± 146625",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 12187586,
            "range": "± 94966",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 227437,
            "range": "± 3518",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20310890,
            "range": "± 152070",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 80970,
            "range": "± 477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 418,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 423,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1057965,
            "range": "± 12037",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1508688988,
            "range": "± 17542214",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 298881,
            "range": "± 4726",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 202565,
            "range": "± 2668",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 83223,
            "range": "± 1395",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 298955,
            "range": "± 4746",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 223324,
            "range": "± 16042",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83261,
            "range": "± 544",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 243208,
            "range": "± 5537",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 80576,
            "range": "± 742",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 331,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 333,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 355602,
            "range": "± 37227",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9605626,
            "range": "± 118452",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1069802,
            "range": "± 75697",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1087764271,
            "range": "± 19304210",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1087952657,
            "range": "± 19528282",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11923327178,
            "range": "± 126125473",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12017046132,
            "range": "± 116399714",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 409737814079,
            "range": "± 5963464226",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 421339733662,
            "range": "± 6852701787",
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
        "date": 1796585054501,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9674531,
            "range": "± 449838",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28864800,
            "range": "± 577960",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 45285143,
            "range": "± 1206446",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125709225,
            "range": "± 7001289",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 596749976,
            "range": "± 4038978",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 202781365,
            "range": "± 3719131",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2181964,
            "range": "± 16924",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 279278300,
            "range": "± 7451560",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1764156,
            "range": "± 9455",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6889,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7222,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1683459,
            "range": "± 40330",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2170680,
            "range": "± 36823",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 214140792,
            "range": "± 796929",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9716643192,
            "range": "± 305409263",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 25149813,
            "range": "± 276892",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8808717,
            "range": "± 15740",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 236233,
            "range": "± 3370",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 25092205,
            "range": "± 285808",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9191820,
            "range": "± 39702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 239054,
            "range": "± 2945",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13618247,
            "range": "± 61359",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 46515,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 322,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 327,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 770985,
            "range": "± 6581",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1095917428,
            "range": "± 2483560",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 215323,
            "range": "± 3620",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 156506,
            "range": "± 1957",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50218,
            "range": "± 576",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 215398,
            "range": "± 4425",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 166317,
            "range": "± 1890",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50079,
            "range": "± 615",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154816,
            "range": "± 3043",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49648,
            "range": "± 1031",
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
            "value": 256,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 254151,
            "range": "± 8534",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7751288,
            "range": "± 128749",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 765256,
            "range": "± 55063",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 792056592,
            "range": "± 10074756",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 793485390,
            "range": "± 12392852",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7120223931,
            "range": "± 142380489",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7130928669,
            "range": "± 118769801",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 359902361859,
            "range": "± 800458391",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 360676527509,
            "range": "± 495233334",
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
        "date": 1796644012517,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7918628,
            "range": "± 340230",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 26437445,
            "range": "± 767007",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 39729967,
            "range": "± 1198460",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 116099339,
            "range": "± 6043364",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 391708550,
            "range": "± 13631201",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 152249678,
            "range": "± 3973734",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2441972,
            "range": "± 151100",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 227322373,
            "range": "± 7548660",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1441735,
            "range": "± 23564",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3367,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3659,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1374379,
            "range": "± 85507",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1606761,
            "range": "± 90004",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 167786257,
            "range": "± 2359672",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8259820263,
            "range": "± 156993572",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 21232703,
            "range": "± 395143",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8949778,
            "range": "± 167954",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 126823,
            "range": "± 5809",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 20873252,
            "range": "± 324434",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9128377,
            "range": "± 142452",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 133888,
            "range": "± 6378",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13355394,
            "range": "± 389880",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 52123,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 213,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 227,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 585895,
            "range": "± 9693",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 830373882,
            "range": "± 8858124",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 193042,
            "range": "± 9880",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 124264,
            "range": "± 3921",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50383,
            "range": "± 4045",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 193993,
            "range": "± 14555",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 133841,
            "range": "± 7642",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50498,
            "range": "± 5275",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 153020,
            "range": "± 8507",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 50209,
            "range": "± 2307",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 209,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 216,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 190293,
            "range": "± 14880",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5197182,
            "range": "± 170424",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 612002,
            "range": "± 58828",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 616744336,
            "range": "± 11283354",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 635177016,
            "range": "± 12272642",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5204266324,
            "range": "± 96491350",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5320761859,
            "range": "± 100036964",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 150190477881,
            "range": "± 4105101210",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 152540868481,
            "range": "± 3709454742",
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
        "date": 1796668221027,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13586939,
            "range": "± 1876010",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42008130,
            "range": "± 1052597",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65199071,
            "range": "± 1431059",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 188022067,
            "range": "± 10662863",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 739928184,
            "range": "± 25065127",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 279797340,
            "range": "± 3721494",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3610919,
            "range": "± 70501",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 437554949,
            "range": "± 25608937",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2200705,
            "range": "± 24191",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6759,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7435,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2054307,
            "range": "± 64531",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2326518,
            "range": "± 53369",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 242744269,
            "range": "± 1648229",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13362647634,
            "range": "± 240031170",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37563570,
            "range": "± 150183",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14868744,
            "range": "± 61196",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 305389,
            "range": "± 9750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37493931,
            "range": "± 105400",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15334068,
            "range": "± 1760753",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 290069,
            "range": "± 6649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22323754,
            "range": "± 341668",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87697,
            "range": "± 914",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 371,
            "range": "± 2",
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
            "value": 993383,
            "range": "± 13155",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1458390846,
            "range": "± 88892324",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 354124,
            "range": "± 4195",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 213970,
            "range": "± 3464",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90272,
            "range": "± 4061",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 354245,
            "range": "± 6010",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 230277,
            "range": "± 2646",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 90053,
            "range": "± 1825",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 263267,
            "range": "± 4086",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86981,
            "range": "± 1283",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 430,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 489,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 336316,
            "range": "± 8938",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9298313,
            "range": "± 75575",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1025750,
            "range": "± 46478",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1163847196,
            "range": "± 41178644",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1160287183,
            "range": "± 41631868",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10067948131,
            "range": "± 163485004",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10078988806,
            "range": "± 156597630",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 291010084889,
            "range": "± 957391708",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 290531482778,
            "range": "± 2041619709",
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
        "date": 1796684294281,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10096521,
            "range": "± 490331",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31771994,
            "range": "± 572848",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49244151,
            "range": "± 963873",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 141643099,
            "range": "± 2434600",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629176424,
            "range": "± 7593591",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 228252750,
            "range": "± 2657756",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2831169,
            "range": "± 68771",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328570808,
            "range": "± 4005349",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1768449,
            "range": "± 11280",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4904,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5469,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1702600,
            "range": "± 29579",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817632,
            "range": "± 14202",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 193639859,
            "range": "± 1604332",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10478233065,
            "range": "± 313055719",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29867979,
            "range": "± 374125",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11449269,
            "range": "± 89304",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 250831,
            "range": "± 19126",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36854001,
            "range": "± 347061",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11759266,
            "range": "± 90185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 241768,
            "range": "± 12003",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17297732,
            "range": "± 139361",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 66254,
            "range": "± 481",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 306,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 351,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 806867,
            "range": "± 9486",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 969901424,
            "range": "± 5253315",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 267177,
            "range": "± 10854",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 170211,
            "range": "± 14158",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 64924,
            "range": "± 507",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266926,
            "range": "± 5208",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 186629,
            "range": "± 2321",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 63239,
            "range": "± 1204",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 193352,
            "range": "± 3577",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 60659,
            "range": "± 613",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 346,
            "range": "± 2",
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
            "value": 252614,
            "range": "± 6233",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6248926,
            "range": "± 244615",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831257,
            "range": "± 44657",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 883624932,
            "range": "± 13613592",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 889761101,
            "range": "± 17939889",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8036750546,
            "range": "± 30287492",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8043597937,
            "range": "± 47723533",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 225940975605,
            "range": "± 3300641702",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 220493476507,
            "range": "± 1995745564",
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
        "date": 1796754512917,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10095384,
            "range": "± 137853",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31672149,
            "range": "± 550702",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49362454,
            "range": "± 790458",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142048886,
            "range": "± 3097861",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 633181159,
            "range": "± 8364381",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 228442620,
            "range": "± 3015587",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3138144,
            "range": "± 55339",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 331556478,
            "range": "± 9029280",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1779175,
            "range": "± 6210",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5110,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5665,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1700125,
            "range": "± 58518",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817732,
            "range": "± 30819",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 194181636,
            "range": "± 2166936",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10657254053,
            "range": "± 573044593",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29822551,
            "range": "± 29887",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11453790,
            "range": "± 71526",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 420595,
            "range": "± 20936",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29855350,
            "range": "± 48038",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11747604,
            "range": "± 174388",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 417849,
            "range": "± 32398",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17120923,
            "range": "± 491637",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64328,
            "range": "± 620",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 302,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 349,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 793044,
            "range": "± 7497",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 977728223,
            "range": "± 9864993",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265359,
            "range": "± 6575",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 161312,
            "range": "± 1600",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 63352,
            "range": "± 1647",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 265509,
            "range": "± 9303",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 175958,
            "range": "± 4492",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 63793,
            "range": "± 866",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189728,
            "range": "± 4826",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 59721,
            "range": "± 1219",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 251683,
            "range": "± 20941",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6252320,
            "range": "± 286547",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831917,
            "range": "± 27691",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 928508956,
            "range": "± 28497697",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 926061990,
            "range": "± 23207452",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8092913922,
            "range": "± 81828179",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8110183511,
            "range": "± 123181080",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230554806666,
            "range": "± 4848678470",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 233844283746,
            "range": "± 7352968025",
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
        "date": 1796755972494,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13199618,
            "range": "± 194352",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41398736,
            "range": "± 519425",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63926862,
            "range": "± 2176942",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 185219107,
            "range": "± 4401812",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 832403075,
            "range": "± 18210073",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 279989047,
            "range": "± 3184550",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3271982,
            "range": "± 215038",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 394282471,
            "range": "± 21685510",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2198615,
            "range": "± 13382",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6971,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7665,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2055122,
            "range": "± 61992",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2314585,
            "range": "± 22949",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 242158093,
            "range": "± 14248807",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13487083293,
            "range": "± 403121097",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38071468,
            "range": "± 376530",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14945736,
            "range": "± 153685",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 249667,
            "range": "± 5897",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38108954,
            "range": "± 241059",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15290765,
            "range": "± 110766",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 253233,
            "range": "± 3921",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 22562949,
            "range": "± 1346502",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 88239,
            "range": "± 1720",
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
            "value": 430,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 995433,
            "range": "± 8130",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1468445995,
            "range": "± 5307236",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 352771,
            "range": "± 9610",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 212794,
            "range": "± 2322",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88234,
            "range": "± 1986",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 352756,
            "range": "± 11333",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 227495,
            "range": "± 2877",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87322,
            "range": "± 1892",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 262012,
            "range": "± 7769",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86616,
            "range": "± 7170",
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
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 333113,
            "range": "± 9562",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9318171,
            "range": "± 120540",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1024565,
            "range": "± 46455",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1140338463,
            "range": "± 41846915",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1140212894,
            "range": "± 38029422",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9887641704,
            "range": "± 149324902",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9886142347,
            "range": "± 164378351",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 273992653924,
            "range": "± 1479889825",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 273334314466,
            "range": "± 1363962769",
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
        "date": 1796770030872,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9857174,
            "range": "± 145237",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29208276,
            "range": "± 1031314",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46019762,
            "range": "± 1059890",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 127791657,
            "range": "± 3693365",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 578506330,
            "range": "± 3954926",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 176905599,
            "range": "± 26782975",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2385906,
            "range": "± 65490",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 290789158,
            "range": "± 5447880",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1806576,
            "range": "± 8810",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6075,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6380,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1704320,
            "range": "± 14841",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2192073,
            "range": "± 36208",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 216002721,
            "range": "± 849786",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9211506911,
            "range": "± 192077950",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28986555,
            "range": "± 504671",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8914192,
            "range": "± 54218",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 188335,
            "range": "± 4067",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29019349,
            "range": "± 432405",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9314721,
            "range": "± 43515",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 185032,
            "range": "± 2969",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17573431,
            "range": "± 756612",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48853,
            "range": "± 675",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 255,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 259,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 700336,
            "range": "± 3029",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1093258991,
            "range": "± 3254379",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 214784,
            "range": "± 4687",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 148598,
            "range": "± 1572",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 48217,
            "range": "± 767",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 215344,
            "range": "± 5546",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 159620,
            "range": "± 2164",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 47393,
            "range": "± 1072",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 143344,
            "range": "± 2701",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 46465,
            "range": "± 779",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 318,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 322,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 255168,
            "range": "± 10568",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7066217,
            "range": "± 61608",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 747025,
            "range": "± 55323",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 804511902,
            "range": "± 13454230",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 805134381,
            "range": "± 10955915",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9804420293,
            "range": "± 690719235",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9695396781,
            "range": "± 395108863",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 363429085998,
            "range": "± 10712849444",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 384050646870,
            "range": "± 13370628127",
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
        "date": 1796859786706,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 7647405,
            "range": "± 418164",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 24757624,
            "range": "± 523042",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 37903736,
            "range": "± 932975",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 110478456,
            "range": "± 4449445",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 386852964,
            "range": "± 2350654",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 161256569,
            "range": "± 3525756",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2176481,
            "range": "± 34533",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 267914270,
            "range": "± 10693589",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1376386,
            "range": "± 10704",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3410,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3716,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1312348,
            "range": "± 20064",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1548594,
            "range": "± 33204",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 158804856,
            "range": "± 1321157",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8056917399,
            "range": "± 978844751",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 19768967,
            "range": "± 380896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7271192,
            "range": "± 101269",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 148339,
            "range": "± 3064",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 19681438,
            "range": "± 133098",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7430734,
            "range": "± 131649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 148980,
            "range": "± 1947",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 11484634,
            "range": "± 515387",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 45480,
            "range": "± 289",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 201,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 207,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 585162,
            "range": "± 6158",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 772255663,
            "range": "± 4171840",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 181896,
            "range": "± 6452",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 114769,
            "range": "± 3857",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 48253,
            "range": "± 869",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 175769,
            "range": "± 4507",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 123952,
            "range": "± 2214",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 47815,
            "range": "± 486",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 140426,
            "range": "± 4461",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 46590,
            "range": "± 1186",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 200,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 205,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 179838,
            "range": "± 4464",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 4999035,
            "range": "± 164645",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 581529,
            "range": "± 30117",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 579103816,
            "range": "± 6210170",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 574779611,
            "range": "± 6884471",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 4826376997,
            "range": "± 45650107",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4980919522,
            "range": "± 94887915",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 137043607037,
            "range": "± 1137427467",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 137342663584,
            "range": "± 2420339883",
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
        "date": 1796957471477,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13272346,
            "range": "± 770705",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41277846,
            "range": "± 661951",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63553899,
            "range": "± 1178626",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 183517768,
            "range": "± 3868081",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 767657042,
            "range": "± 34408243",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 301066462,
            "range": "± 2361969",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3302440,
            "range": "± 36043",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 482287274,
            "range": "± 15319110",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2165109,
            "range": "± 10358",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7781,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8488,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2081215,
            "range": "± 25232",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2338207,
            "range": "± 30716",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231492045,
            "range": "± 14233549",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14387352599,
            "range": "± 560938124",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 36769157,
            "range": "± 223743",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13853770,
            "range": "± 145980",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 253199,
            "range": "± 3461",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 36593562,
            "range": "± 321318",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 14107554,
            "range": "± 109882",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 255813,
            "range": "± 6981",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21557183,
            "range": "± 521783",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86815,
            "range": "± 7025",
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
            "value": 504,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1052323,
            "range": "± 14073",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1450999581,
            "range": "± 8029223",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 351186,
            "range": "± 7210",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 212851,
            "range": "± 4392",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89144,
            "range": "± 1493",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 357878,
            "range": "± 8832",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 228413,
            "range": "± 4358",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88525,
            "range": "± 2035",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 266892,
            "range": "± 8813",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86762,
            "range": "± 3130",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 382,
            "range": "± 6",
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
            "value": 329359,
            "range": "± 8284",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9178530,
            "range": "± 204351",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1104000,
            "range": "± 116623",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1143921749,
            "range": "± 37823709",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143062417,
            "range": "± 38307664",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10026978537,
            "range": "± 162761421",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10014825974,
            "range": "± 167009580",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 290646343663,
            "range": "± 1641580489",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 291341453872,
            "range": "± 1304954208",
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
        "date": 1797043215544,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10100200,
            "range": "± 550369",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31828550,
            "range": "± 1117705",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49229963,
            "range": "± 520384",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142165974,
            "range": "± 2515050",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 619265819,
            "range": "± 2520364",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 226593018,
            "range": "± 1799705",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2788199,
            "range": "± 34596",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 315588006,
            "range": "± 1941504",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1775112,
            "range": "± 5865",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6181,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6735,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1699319,
            "range": "± 69554",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817440,
            "range": "± 13458",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 196010558,
            "range": "± 4030694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10414508502,
            "range": "± 285345555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29531099,
            "range": "± 144653",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10922486,
            "range": "± 63822",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 195993,
            "range": "± 2705",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29481197,
            "range": "± 128792",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11238721,
            "range": "± 93246",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 194083,
            "range": "± 5210",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17101666,
            "range": "± 26455",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64195,
            "range": "± 2603",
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
            "value": 407,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795214,
            "range": "± 14179",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 961792653,
            "range": "± 3960178",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265900,
            "range": "± 2744",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162917,
            "range": "± 3421",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 63534,
            "range": "± 752",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266390,
            "range": "± 3396",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177051,
            "range": "± 4478",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64551,
            "range": "± 978",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 193922,
            "range": "± 6042",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61885,
            "range": "± 603",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 391,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 248431,
            "range": "± 6423",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6185803,
            "range": "± 66174",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826507,
            "range": "± 42576",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 869724446,
            "range": "± 7791093",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 869484145,
            "range": "± 6273419",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8026031969,
            "range": "± 27401097",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8024854519,
            "range": "± 36443067",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 228271117438,
            "range": "± 1894215274",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 229133852620,
            "range": "± 1948813677",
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
        "date": 1797067019457,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10155433,
            "range": "± 571336",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31902348,
            "range": "± 1276012",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49276840,
            "range": "± 588725",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142467484,
            "range": "± 2880473",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617490663,
            "range": "± 4893999",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 226040270,
            "range": "± 1865741",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2838844,
            "range": "± 45333",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 316516875,
            "range": "± 232093",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1772474,
            "range": "± 5923",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6139,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6711,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1698256,
            "range": "± 33642",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1816206,
            "range": "± 17641",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 196964073,
            "range": "± 2966411",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10541366838,
            "range": "± 409443988",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30038506,
            "range": "± 66992",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11389098,
            "range": "± 76757",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 234760,
            "range": "± 6323",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30028006,
            "range": "± 61251",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11706925,
            "range": "± 28893",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 242571,
            "range": "± 6956",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19896475,
            "range": "± 91793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62480,
            "range": "± 1006",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 365,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 412,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 813302,
            "range": "± 10573",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 968751005,
            "range": "± 29806260",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265570,
            "range": "± 4820",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 161922,
            "range": "± 5933",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62429,
            "range": "± 1827",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 265958,
            "range": "± 5546",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 176151,
            "range": "± 1510",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 62479,
            "range": "± 2016",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 191455,
            "range": "± 2168",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 62352,
            "range": "± 5384",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 347,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 247907,
            "range": "± 6563",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6186551,
            "range": "± 58187",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826000,
            "range": "± 31354",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 873079202,
            "range": "± 10393398",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 876334106,
            "range": "± 9003775",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8059298146,
            "range": "± 32809807",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8056452096,
            "range": "± 38881522",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 231467238941,
            "range": "± 5250081355",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 225334011856,
            "range": "± 2612744856",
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
        "date": 1797125076722,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10194147,
            "range": "± 495590",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31998801,
            "range": "± 601015",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49960142,
            "range": "± 1199096",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 141707028,
            "range": "± 2800294",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 660936280,
            "range": "± 8049760",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 236943528,
            "range": "± 2896696",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2802733,
            "range": "± 48099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 344875993,
            "range": "± 3611491",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1914102,
            "range": "± 31590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6501,
            "range": "± 46",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7246,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1825654,
            "range": "± 44100",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1971033,
            "range": "± 37293",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 210159877,
            "range": "± 4814363",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10934652502,
            "range": "± 181382610",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29632900,
            "range": "± 280813",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11224723,
            "range": "± 68457",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 198917,
            "range": "± 2984",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29729083,
            "range": "± 352560",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11430107,
            "range": "± 202721",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 195189,
            "range": "± 4419",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17913167,
            "range": "± 98135",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65882,
            "range": "± 1071",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 377,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 418,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 863041,
            "range": "± 13579",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1010073193,
            "range": "± 23500654",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 279833,
            "range": "± 5248",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 164014,
            "range": "± 4994",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 63123,
            "range": "± 1399",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 265110,
            "range": "± 2483",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 176134,
            "range": "± 3511",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64974,
            "range": "± 1981",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 193657,
            "range": "± 3556",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 63380,
            "range": "± 1501",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 357,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 264224,
            "range": "± 7230",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6374037,
            "range": "± 284382",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 871546,
            "range": "± 74582",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 888930514,
            "range": "± 15921569",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 920368905,
            "range": "± 17884896",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8460436521,
            "range": "± 216202201",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8462658190,
            "range": "± 172966227",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 230881231583,
            "range": "± 4194045082",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 232197267145,
            "range": "± 6398551556",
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
        "date": 1797151914767,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9808072,
            "range": "± 510170",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28894614,
            "range": "± 619447",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 45934090,
            "range": "± 693087",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 125592350,
            "range": "± 5022389",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 591549595,
            "range": "± 3420099",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 176885917,
            "range": "± 897264",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2730854,
            "range": "± 27719",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 270877475,
            "range": "± 5573151",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1830151,
            "range": "± 6392",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7060,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7352,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1722711,
            "range": "± 19994",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2167626,
            "range": "± 17208",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 217071396,
            "range": "± 1016365",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9787045996,
            "range": "± 686232222",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 26572863,
            "range": "± 185797",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9051199,
            "range": "± 18921",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 259278,
            "range": "± 4691",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 26783519,
            "range": "± 172390",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9395439,
            "range": "± 35282",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 260307,
            "range": "± 2301",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17264430,
            "range": "± 719942",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 47629,
            "range": "± 482",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 325,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 327,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 740192,
            "range": "± 2986",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1111245779,
            "range": "± 2232166",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 212441,
            "range": "± 6650",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 163817,
            "range": "± 5305",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50661,
            "range": "± 1219",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 209520,
            "range": "± 4529",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 173568,
            "range": "± 5513",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50548,
            "range": "± 1009",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 142700,
            "range": "± 2522",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49799,
            "range": "± 797",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 320,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 322,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 258055,
            "range": "± 8059",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7128869,
            "range": "± 122049",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 725698,
            "range": "± 79543",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 802391223,
            "range": "± 10573821",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 798089299,
            "range": "± 10500186",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9520885536,
            "range": "± 603062016",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8277363196,
            "range": "± 1046201464",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 355550544389,
            "range": "± 7825243754",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 355291034134,
            "range": "± 1232374459",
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
        "date": 1797210223056,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10129064,
            "range": "± 576096",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32048006,
            "range": "± 1213482",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49308105,
            "range": "± 521883",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142108361,
            "range": "± 2747177",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 616744989,
            "range": "± 1663798",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 222818535,
            "range": "± 1686038",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2649177,
            "range": "± 14993",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 317337363,
            "range": "± 2636994",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1780692,
            "range": "± 7469",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6165,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6723,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1699969,
            "range": "± 70751",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1817371,
            "range": "± 8763",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 195792406,
            "range": "± 1338617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10529576518,
            "range": "± 166533805",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29600014,
            "range": "± 96535",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11001603,
            "range": "± 33428",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 197162,
            "range": "± 3246",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29606102,
            "range": "± 22632",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11301258,
            "range": "± 60640",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 197134,
            "range": "± 3427",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17136955,
            "range": "± 65472",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62115,
            "range": "± 1165",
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
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 803705,
            "range": "± 7308",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 969520364,
            "range": "± 2152643",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265098,
            "range": "± 3953",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162983,
            "range": "± 2279",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 61953,
            "range": "± 1468",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266324,
            "range": "± 7395",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 174184,
            "range": "± 1669",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 61613,
            "range": "± 429",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194285,
            "range": "± 3104",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61639,
            "range": "± 767",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 350,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 391,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 249357,
            "range": "± 5588",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6370205,
            "range": "± 122186",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826267,
            "range": "± 35055",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 870989284,
            "range": "± 5343437",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 871236391,
            "range": "± 4555698",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 7967194461,
            "range": "± 20749111",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7966179868,
            "range": "± 23106693",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226518475692,
            "range": "± 1006849965",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227348604308,
            "range": "± 2269798388",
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
        "date": 1797315190136,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14138194,
            "range": "± 177006",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44235238,
            "range": "± 704482",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 69042547,
            "range": "± 1619168",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 200999521,
            "range": "± 11242383",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 835810898,
            "range": "± 16569138",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 285352533,
            "range": "± 3857940",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3426383,
            "range": "± 49911",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 490430254,
            "range": "± 9686109",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2198622,
            "range": "± 110368",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7872,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8600,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2077848,
            "range": "± 56185",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2330483,
            "range": "± 22365",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231606212,
            "range": "± 14869073",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13603155095,
            "range": "± 554024754",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 41568990,
            "range": "± 1637215",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15401810,
            "range": "± 1816065",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 315616,
            "range": "± 15347",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 41554220,
            "range": "± 1360551",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15582308,
            "range": "± 103477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 305985,
            "range": "± 6605",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26820589,
            "range": "± 1462328",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87166,
            "range": "± 571",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 365,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 427,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 991362,
            "range": "± 12226",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1427543259,
            "range": "± 6951965",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 345690,
            "range": "± 8542",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 208697,
            "range": "± 4905",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88390,
            "range": "± 1400",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 344209,
            "range": "± 8210",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 222543,
            "range": "± 4171",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 87710,
            "range": "± 1773",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 253006,
            "range": "± 6081",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86321,
            "range": "± 1327",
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
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 331543,
            "range": "± 10343",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9201595,
            "range": "± 103552",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1098650,
            "range": "± 79366",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1063584286,
            "range": "± 40124849",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1069785474,
            "range": "± 29853705",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9452385544,
            "range": "± 185393575",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9438377161,
            "range": "± 160563474",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 276832029742,
            "range": "± 1246423494",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 276950147423,
            "range": "± 1276544974",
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
        "date": 1797401320961,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10263283,
            "range": "± 546427",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30159114,
            "range": "± 755853",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 48300249,
            "range": "± 1182149",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 133476759,
            "range": "± 4795018",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 615584615,
            "range": "± 3065589",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 177883063,
            "range": "± 2083152",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2778669,
            "range": "± 46428",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 313408035,
            "range": "± 62471905",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1863628,
            "range": "± 31319",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6938,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7292,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1734841,
            "range": "± 54947",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2151122,
            "range": "± 17728",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 217108208,
            "range": "± 1073064",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9307732188,
            "range": "± 197397131",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 28907882,
            "range": "± 155785",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9310850,
            "range": "± 51344",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 222582,
            "range": "± 3042",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29232070,
            "range": "± 170370",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9665953,
            "range": "± 82823",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 220809,
            "range": "± 2364",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18548502,
            "range": "± 251692",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 49457,
            "range": "± 301",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 253,
            "range": "± 1",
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
            "value": 707328,
            "range": "± 2963",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1101067435,
            "range": "± 9720952",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 212570,
            "range": "± 5806",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 148800,
            "range": "± 6662",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 48959,
            "range": "± 1960",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 214484,
            "range": "± 7311",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 161642,
            "range": "± 2364",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 49672,
            "range": "± 1106",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 140055,
            "range": "± 3864",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 48374,
            "range": "± 900",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 273,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 281,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 255332,
            "range": "± 8799",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7112932,
            "range": "± 108625",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 811717,
            "range": "± 55165",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 804585400,
            "range": "± 11264129",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 808121768,
            "range": "± 9600039",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9069292966,
            "range": "± 560498818",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9632803122,
            "range": "± 919974043",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 358130855765,
            "range": "± 8106617502",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 356284908973,
            "range": "± 5158738290",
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
        "date": 1797454305516,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 14176435,
            "range": "± 236058",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 44620837,
            "range": "± 4490310",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 69004477,
            "range": "± 1655215",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 201345739,
            "range": "± 3603739",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 801974762,
            "range": "± 41751219",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 284492344,
            "range": "± 28074324",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3558709,
            "range": "± 132424",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 488440264,
            "range": "± 13519070",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2194430,
            "range": "± 13483",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7633,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8304,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2081464,
            "range": "± 15778",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2340974,
            "range": "± 146116",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231424561,
            "range": "± 5407333",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13677168625,
            "range": "± 412862072",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 39080239,
            "range": "± 1536020",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14786674,
            "range": "± 152420",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 288332,
            "range": "± 7639",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38515732,
            "range": "± 1696190",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15087038,
            "range": "± 157030",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 286971,
            "range": "± 12694",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 26520763,
            "range": "± 1231829",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87721,
            "range": "± 1503",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 371,
            "range": "± 0",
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
            "value": 1002988,
            "range": "± 16278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1462721444,
            "range": "± 8647282",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 339418,
            "range": "± 11452",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 207802,
            "range": "± 5936",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 88117,
            "range": "± 2035",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 337667,
            "range": "± 6172",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 222407,
            "range": "± 4347",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88261,
            "range": "± 4460",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 253020,
            "range": "± 16697",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 86942,
            "range": "± 1277",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 383,
            "range": "± 4",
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
            "value": 328429,
            "range": "± 13372",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9221550,
            "range": "± 840061",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1091226,
            "range": "± 73506",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1064957454,
            "range": "± 46597091",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1056737227,
            "range": "± 43426660",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9695217319,
            "range": "± 181533519",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9728637842,
            "range": "± 182411206",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 295750850865,
            "range": "± 866536581",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 296258804965,
            "range": "± 790976134",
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
        "date": 1797530094197,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13530012,
            "range": "± 708492",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42561122,
            "range": "± 805401",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 63870219,
            "range": "± 1484240",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 189775055,
            "range": "± 6455368",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 635319152,
            "range": "± 5251871",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223913713,
            "range": "± 1702972",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3182843,
            "range": "± 51955",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 367479820,
            "range": "± 4644570",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2414211,
            "range": "± 17718",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7299,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7739,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2303890,
            "range": "± 72525",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2840767,
            "range": "± 77432",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 287364000,
            "range": "± 1444958",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 11740211321,
            "range": "± 442591373",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30532800,
            "range": "± 89802",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11531152,
            "range": "± 58472",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 223878,
            "range": "± 5333",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30397892,
            "range": "± 89403",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11981716,
            "range": "± 40912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 226328,
            "range": "± 10127",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 21171691,
            "range": "± 145994",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 78900,
            "range": "± 1503",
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
            "value": 326,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 939373,
            "range": "± 9049",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1450295240,
            "range": "± 3656973",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 273801,
            "range": "± 16738",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 189875,
            "range": "± 2866",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 83037,
            "range": "± 2419",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 275089,
            "range": "± 15697",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 207619,
            "range": "± 5745",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 83082,
            "range": "± 3190",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202903,
            "range": "± 15437",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 79971,
            "range": "± 1042",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 330,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 332,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 346419,
            "range": "± 9821",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9366312,
            "range": "± 176940",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1036785,
            "range": "± 52341",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1048958787,
            "range": "± 20623503",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1049167067,
            "range": "± 15353963",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 11429221408,
            "range": "± 109902193",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 11663014103,
            "range": "± 114177629",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 411903994455,
            "range": "± 4535808451",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 410008848761,
            "range": "± 5325921163",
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
        "date": 1797613270519,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 9995088,
            "range": "± 142489",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 30251607,
            "range": "± 430413",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47802106,
            "range": "± 994892",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 131965198,
            "range": "± 4015434",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 578073279,
            "range": "± 1049320",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 196854753,
            "range": "± 8763280",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2171830,
            "range": "± 18960",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 359818036,
            "range": "± 312926",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1784094,
            "range": "± 6708",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6131,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6428,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1683542,
            "range": "± 12252",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2163972,
            "range": "± 29433",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 214206631,
            "range": "± 873408",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9144106501,
            "range": "± 1288595896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 24590309,
            "range": "± 56350",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8735947,
            "range": "± 24615",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 154016,
            "range": "± 2506",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 24530196,
            "range": "± 28821",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9094140,
            "range": "± 50456",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 154283,
            "range": "± 1244",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13072726,
            "range": "± 52538",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 47616,
            "range": "± 311",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 251,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 257,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 686728,
            "range": "± 3552",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1103398054,
            "range": "± 1720450",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 212562,
            "range": "± 2777",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 151018,
            "range": "± 1350",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 49111,
            "range": "± 855",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 213465,
            "range": "± 4265",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 163267,
            "range": "± 2263",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 49042,
            "range": "± 734",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 152070,
            "range": "± 3853",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 48158,
            "range": "± 801",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 254,
            "range": "± 0",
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
            "value": 254859,
            "range": "± 7111",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7739603,
            "range": "± 87650",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 761769,
            "range": "± 51999",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 802434355,
            "range": "± 9855957",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 801435000,
            "range": "± 9605102",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9490504185,
            "range": "± 425141469",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 7297358275,
            "range": "± 974502501",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 370944293950,
            "range": "± 15777359104",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 361139706561,
            "range": "± 10328697202",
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
        "date": 1797693991527,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10282375,
            "range": "± 504392",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32571424,
            "range": "± 476894",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50916599,
            "range": "± 2208141",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 145868013,
            "range": "± 2548927",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 618898079,
            "range": "± 4334124",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223463663,
            "range": "± 1450815",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2919096,
            "range": "± 68662",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 315828702,
            "range": "± 3010032",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1777986,
            "range": "± 18787",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4958,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5512,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1707562,
            "range": "± 29157",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1818041,
            "range": "± 10066",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 194692080,
            "range": "± 930362",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10458180861,
            "range": "± 583464750",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29524444,
            "range": "± 52501",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10836111,
            "range": "± 42505",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 229876,
            "range": "± 12930",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29497822,
            "range": "± 97793",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11180379,
            "range": "± 36932",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 243305,
            "range": "± 5090",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17129732,
            "range": "± 142420",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65357,
            "range": "± 719",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 306,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 351,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 821056,
            "range": "± 7829",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 976147778,
            "range": "± 15391469",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 273973,
            "range": "± 7599",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 165704,
            "range": "± 3022",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 68063,
            "range": "± 1512",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 274171,
            "range": "± 4435",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 180003,
            "range": "± 3078",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67357,
            "range": "± 2487",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 202750,
            "range": "± 3516",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 65167,
            "range": "± 1081",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 393,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 251047,
            "range": "± 7100",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6181055,
            "range": "± 52380",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 826189,
            "range": "± 59569",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 887398261,
            "range": "± 15364125",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 907296460,
            "range": "± 17472130",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8137643098,
            "range": "± 89540192",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8140923927,
            "range": "± 32463714",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 240977826775,
            "range": "± 2407197975",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 231664716383,
            "range": "± 4846485925",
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
        "date": 1797782442288,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13314685,
            "range": "± 883539",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41471972,
            "range": "± 676622",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 64170416,
            "range": "± 1395933",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 186664025,
            "range": "± 4783590",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 762374753,
            "range": "± 1641153",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 274943774,
            "range": "± 2626752",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3450653,
            "range": "± 53202",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 414285060,
            "range": "± 4749291",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2174684,
            "range": "± 18901",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6861,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7557,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2054234,
            "range": "± 57734",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2345629,
            "range": "± 22941",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 243558740,
            "range": "± 15002704",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13802807343,
            "range": "± 683910277",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 37066064,
            "range": "± 517160",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 13484954,
            "range": "± 1278771",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 287368,
            "range": "± 4866",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 37028722,
            "range": "± 127002",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 13781258,
            "range": "± 67382",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 274627,
            "range": "± 6085",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20780122,
            "range": "± 245012",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 85707,
            "range": "± 1160",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 380,
            "range": "± 5",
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
            "value": 1034533,
            "range": "± 126185",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1365809492,
            "range": "± 9285036",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 344390,
            "range": "± 8566",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 209105,
            "range": "± 5371",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89823,
            "range": "± 1425",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 344583,
            "range": "± 15869",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 224405,
            "range": "± 5707",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 90970,
            "range": "± 1473",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 258138,
            "range": "± 6465",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87787,
            "range": "± 2000",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 430,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 488,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 327783,
            "range": "± 86319",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8817586,
            "range": "± 235609",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1005564,
            "range": "± 136370",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1058267119,
            "range": "± 40516910",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1055466598,
            "range": "± 31219186",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9627233423,
            "range": "± 199352630",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9652411552,
            "range": "± 209956458",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 281227675708,
            "range": "± 2228395399",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 281828453151,
            "range": "± 2563473163",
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
        "date": 1797879866840,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10108470,
            "range": "± 481571",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31599925,
            "range": "± 540025",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49158891,
            "range": "± 625721",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 142654211,
            "range": "± 3119115",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617667161,
            "range": "± 667511",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 224830174,
            "range": "± 2696636",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2799647,
            "range": "± 69360",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 315734211,
            "range": "± 208998",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1769220,
            "range": "± 27117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4820,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5377,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1700470,
            "range": "± 16576",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1815290,
            "range": "± 12571",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 196401781,
            "range": "± 3078490",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10599141352,
            "range": "± 107796662",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29350892,
            "range": "± 163646",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10663367,
            "range": "± 57381",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 226788,
            "range": "± 1802",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29376004,
            "range": "± 52564",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11037527,
            "range": "± 137775",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 228495,
            "range": "± 3421",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16219969,
            "range": "± 44137",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62959,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 306,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 352,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 791097,
            "range": "± 6569",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 974735631,
            "range": "± 4941853",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 268121,
            "range": "± 2883",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 164754,
            "range": "± 3291",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 68156,
            "range": "± 1076",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 268208,
            "range": "± 2096",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 178524,
            "range": "± 2680",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 68377,
            "range": "± 1331",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194944,
            "range": "± 4408",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 64302,
            "range": "± 2174",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 347,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 391,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 251540,
            "range": "± 7102",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6190950,
            "range": "± 213403",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 824156,
            "range": "± 25089",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 878764064,
            "range": "± 4314345",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 878183554,
            "range": "± 13838475",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8054417408,
            "range": "± 30950563",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8049294315,
            "range": "± 31628735",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 224443516427,
            "range": "± 2771060086",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 223860656546,
            "range": "± 2836749765",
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
        "date": 1797959575569,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10134627,
            "range": "± 510811",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 31768142,
            "range": "± 636197",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 49215219,
            "range": "± 566339",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 141724741,
            "range": "± 3414161",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 617656256,
            "range": "± 539787",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223498261,
            "range": "± 2968480",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2828494,
            "range": "± 57185",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 315793969,
            "range": "± 1693538",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1767189,
            "range": "± 16819",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4878,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5435,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1701227,
            "range": "± 58932",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1816929,
            "range": "± 12594",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 197064725,
            "range": "± 1450771",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10607550224,
            "range": "± 88748873",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 30025029,
            "range": "± 30173",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10940155,
            "range": "± 49772",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 329992,
            "range": "± 26979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 30031696,
            "range": "± 25981",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11295496,
            "range": "± 52557",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 363794,
            "range": "± 48739",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 16909985,
            "range": "± 108422",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 62282,
            "range": "± 385",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 309,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 354,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 795654,
            "range": "± 6115",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 957602157,
            "range": "± 5711603",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 268788,
            "range": "± 3376",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162923,
            "range": "± 2097",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 66621,
            "range": "± 3053",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 269460,
            "range": "± 3867",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 177164,
            "range": "± 1630",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 67051,
            "range": "± 1089",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 194429,
            "range": "± 3256",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 64217,
            "range": "± 6546",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 348,
            "range": "± 5",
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
            "value": 247693,
            "range": "± 6503",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6189286,
            "range": "± 64326",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 832226,
            "range": "± 43042",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 908436549,
            "range": "± 23203503",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 879425459,
            "range": "± 10004845",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8042003675,
            "range": "± 34218912",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8048195344,
            "range": "± 31411513",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226698182775,
            "range": "± 4515768056",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 222927220863,
            "range": "± 3646327386",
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
        "date": 1798049064301,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10434438,
            "range": "± 198101",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32281124,
            "range": "± 958795",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 47974277,
            "range": "± 846515",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 140080798,
            "range": "± 3989326",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 510171525,
            "range": "± 1413971",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 187179735,
            "range": "± 1944307",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2502753,
            "range": "± 55105",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 277679844,
            "range": "± 2009198",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2050540,
            "range": "± 5405",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5777,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6116,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1958932,
            "range": "± 55819",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2411394,
            "range": "± 27827",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 244751226,
            "range": "± 1384617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10638174733,
            "range": "± 184074843",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 27485046,
            "range": "± 51947",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9422649,
            "range": "± 371189",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 207745,
            "range": "± 4112",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 27535936,
            "range": "± 36975",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9870234,
            "range": "± 59627",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 209669,
            "range": "± 5759",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 14481748,
            "range": "± 74419",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 68344,
            "range": "± 912",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 274,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 277,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 758240,
            "range": "± 74666",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1257688925,
            "range": "± 9774817",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 247921,
            "range": "± 7217",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 165958,
            "range": "± 1535",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 71932,
            "range": "± 393",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 248843,
            "range": "± 9541",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 183040,
            "range": "± 3034",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 72086,
            "range": "± 711",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 181604,
            "range": "± 10098",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 69438,
            "range": "± 603",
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
            "value": 341,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 296812,
            "range": "± 9349",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8053619,
            "range": "± 149124",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 837092,
            "range": "± 97972",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 922426683,
            "range": "± 17416154",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 918752299,
            "range": "± 17638468",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8663318065,
            "range": "± 353397811",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8746378184,
            "range": "± 504051505",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 364646333103,
            "range": "± 5104791750",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 367206493433,
            "range": "± 6535444411",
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
        "date": 1798131921139,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10600770,
            "range": "± 200292",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32873641,
            "range": "± 413742",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 51160656,
            "range": "± 962692",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 146108280,
            "range": "± 4432446",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 630926014,
            "range": "± 7136975",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227501780,
            "range": "± 2081910",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2681463,
            "range": "± 58927",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 328829796,
            "range": "± 1561297",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1783643,
            "range": "± 6494",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5016,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5579,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1693949,
            "range": "± 29570",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1839656,
            "range": "± 27735",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 193784894,
            "range": "± 3488612",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10359819926,
            "range": "± 321221555",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 29781909,
            "range": "± 36488",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 10482593,
            "range": "± 35969",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 186053,
            "range": "± 5525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 29783594,
            "range": "± 97023",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 10888077,
            "range": "± 48300",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 184197,
            "range": "± 6168",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 17034139,
            "range": "± 97457",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 64839,
            "range": "± 795",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 307,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 352,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 790057,
            "range": "± 4016",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 989053716,
            "range": "± 38498750",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 266796,
            "range": "± 3862",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 159054,
            "range": "± 3279",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62572,
            "range": "± 722",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266300,
            "range": "± 2229",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 173374,
            "range": "± 2464",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64103,
            "range": "± 982",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189502,
            "range": "± 2879",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61613,
            "range": "± 1239",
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
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 254412,
            "range": "± 7454",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6202150,
            "range": "± 85516",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 831836,
            "range": "± 38765",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 872511124,
            "range": "± 9236535",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 873297777,
            "range": "± 5073257",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8083572208,
            "range": "± 37204352",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8077907105,
            "range": "± 29217072",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 227784900799,
            "range": "± 2013612575",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 227206492954,
            "range": "± 2045009565",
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
        "date": 1798214916698,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8165000,
            "range": "± 359052",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 25891236,
            "range": "± 469488",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 40592472,
            "range": "± 818332",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 116631861,
            "range": "± 3670256",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 381604419,
            "range": "± 15513522",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 147648208,
            "range": "± 3293261",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 1936566,
            "range": "± 148212",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 217725249,
            "range": "± 1487900",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1373158,
            "range": "± 18852",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3132,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3398,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1291785,
            "range": "± 40896",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1517628,
            "range": "± 88008",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 157865062,
            "range": "± 1483187",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8197971461,
            "range": "± 1035205570",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 18374232,
            "range": "± 800919",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 7803912,
            "range": "± 364463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 153741,
            "range": "± 9410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 18308456,
            "range": "± 479853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 7848783,
            "range": "± 100713",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 158155,
            "range": "± 4932",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 11752655,
            "range": "± 265084",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 46418,
            "range": "± 718",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 208,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 214,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 580863,
            "range": "± 5414",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 794951372,
            "range": "± 13836486",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 178454,
            "range": "± 10909",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 118247,
            "range": "± 3651",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 47266,
            "range": "± 1133",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 178262,
            "range": "± 4081",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 127994,
            "range": "± 4063",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 47656,
            "range": "± 769",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 136282,
            "range": "± 4173",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 46486,
            "range": "± 619",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 200,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 204,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 194476,
            "range": "± 10363",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5151820,
            "range": "± 200603",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 672166,
            "range": "± 82924",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 601804779,
            "range": "± 11553410",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 593132325,
            "range": "± 8200744",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5146427697,
            "range": "± 160695699",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 4930693085,
            "range": "± 135433521",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 139811649498,
            "range": "± 1765739717",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 138408464286,
            "range": "± 835467696",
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
        "date": 1798302198786,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10622062,
            "range": "± 131150",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32894094,
            "range": "± 427875",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50915428,
            "range": "± 906726",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 147677089,
            "range": "± 4139680",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 620772101,
            "range": "± 1275858",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 223580836,
            "range": "± 1518064",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3002146,
            "range": "± 44551",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 321132938,
            "range": "± 3803807",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1770668,
            "range": "± 67719",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6074,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6685,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1794514,
            "range": "± 58490",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1838444,
            "range": "± 18395",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 194030662,
            "range": "± 3701436",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10448296168,
            "range": "± 315841702",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31116572,
            "range": "± 54047",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11359869,
            "range": "± 163134",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 274456,
            "range": "± 26879",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31072898,
            "range": "± 175463",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11602018,
            "range": "± 101262",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 273483,
            "range": "± 36309",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 18539949,
            "range": "± 70088",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 65583,
            "range": "± 1054",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 304,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 350,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 779925,
            "range": "± 5844",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 972057703,
            "range": "± 7583651",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 268564,
            "range": "± 4861",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 162490,
            "range": "± 2170",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 63266,
            "range": "± 1940",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 268576,
            "range": "± 3498",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 175415,
            "range": "± 2321",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64698,
            "range": "± 883",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 192542,
            "range": "± 4221",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 62010,
            "range": "± 675",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 303,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 349,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 253453,
            "range": "± 8085",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6220018,
            "range": "± 108225",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 830908,
            "range": "± 52974",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 901937797,
            "range": "± 17839176",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 895756053,
            "range": "± 14710898",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8027988169,
            "range": "± 58004409",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8036437346,
            "range": "± 59642419",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 229329876208,
            "range": "± 5090341304",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 226300918514,
            "range": "± 3417134543",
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
        "date": 1798387401006,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 8764924,
            "range": "± 154327",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 28140527,
            "range": "± 666258",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 44189647,
            "range": "± 938372",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 128587934,
            "range": "± 4191420",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 421473205,
            "range": "± 3076015",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 162587921,
            "range": "± 2573489",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2330799,
            "range": "± 58769",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 238101196,
            "range": "± 3001062",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1499098,
            "range": "± 10096",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 3426,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 3684,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1417827,
            "range": "± 36121",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1661298,
            "range": "± 19356",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 175072446,
            "range": "± 2396382",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 8763672353,
            "range": "± 877560360",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 22164448,
            "range": "± 305322",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 8209283,
            "range": "± 66031",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 166956,
            "range": "± 12047",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 22751412,
            "range": "± 306232",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 8333133,
            "range": "± 53029",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 156355,
            "range": "± 9451",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 13476002,
            "range": "± 335827",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 52499,
            "range": "± 636",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 219,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 227,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 612958,
            "range": "± 5023",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 855761088,
            "range": "± 9496441",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 195169,
            "range": "± 20074",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 128686,
            "range": "± 2410",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 53277,
            "range": "± 1476",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 196041,
            "range": "± 5719",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 136230,
            "range": "± 2904",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 54158,
            "range": "± 660",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 154794,
            "range": "± 4273",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 52618,
            "range": "± 4997",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 215,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 227,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 204824,
            "range": "± 8703",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 5509224,
            "range": "± 102688",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 745447,
            "range": "± 47984",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 734034836,
            "range": "± 8679177",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 734005957,
            "range": "± 8784544",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 5810686788,
            "range": "± 106582171",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 5828161210,
            "range": "± 94926722",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 161448158354,
            "range": "± 2321102357",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 159046249031,
            "range": "± 4452686820",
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
        "date": 1798490820147,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15103978,
            "range": "± 785892",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 47008357,
            "range": "± 1013753",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 72152303,
            "range": "± 1764329",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 209121658,
            "range": "± 12328305",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 834813200,
            "range": "± 18000391",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 310217138,
            "range": "± 4816618",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 4118559,
            "range": "± 57406",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 490882059,
            "range": "± 13929792",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2327450,
            "range": "± 36335",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7128,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7850,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2178486,
            "range": "± 94716",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2442895,
            "range": "± 61499",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 253923508,
            "range": "± 5303979",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 14357214463,
            "range": "± 535779086",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43161206,
            "range": "± 1507143",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 16475768,
            "range": "± 1087357",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 269739,
            "range": "± 12264",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 41299780,
            "range": "± 2039159",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 16834681,
            "range": "± 426525",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 262439,
            "range": "± 7517",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 28639046,
            "range": "± 1132014",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 90730,
            "range": "± 1477",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 450,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 522,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1097418,
            "range": "± 87965",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1430179302,
            "range": "± 39726463",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 364660,
            "range": "± 12692",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 220727,
            "range": "± 4318",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 96237,
            "range": "± 3135",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 366310,
            "range": "± 14172",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 240153,
            "range": "± 4945",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 97213,
            "range": "± 2305",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 269339,
            "range": "± 11725",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 90928,
            "range": "± 1855",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 388,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 457,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 341677,
            "range": "± 14558",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 9301365,
            "range": "± 454648",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1428840,
            "range": "± 151694",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1125060443,
            "range": "± 49924126",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1121847557,
            "range": "± 35639026",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 10256585940,
            "range": "± 254941184",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10533635311,
            "range": "± 249334720",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 309368023311,
            "range": "± 4277712488",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 312428061451,
            "range": "± 5462769923",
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
        "date": 1798572684648,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 15310408,
            "range": "± 329954",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 48113945,
            "range": "± 1026341",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 75992464,
            "range": "± 2216088",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 211988498,
            "range": "± 4639526",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 806836656,
            "range": "± 2558718",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 320078940,
            "range": "± 3540117",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3585290,
            "range": "± 36201",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 378547452,
            "range": "± 9133284",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2334014,
            "range": "± 27288",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 8140,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 8915,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2226539,
            "range": "± 116678",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2866672,
            "range": "± 45558",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 306050089,
            "range": "± 3954033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 15622007694,
            "range": "± 121722863",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 38280400,
            "range": "± 88033",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15623038,
            "range": "± 29483",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 425476,
            "range": "± 32181",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 38395522,
            "range": "± 108692",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15910027,
            "range": "± 78317",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 404434,
            "range": "± 32170",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20963233,
            "range": "± 86907",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 83146,
            "range": "± 682",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 473,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 552,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 1167549,
            "range": "± 6596",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1685787610,
            "range": "± 13501189",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 323176,
            "range": "± 17658",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 222638,
            "range": "± 4049",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 84558,
            "range": "± 2320",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 325175,
            "range": "± 16497",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 237753,
            "range": "± 6050",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 85132,
            "range": "± 1921",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 218853,
            "range": "± 8050",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 83956,
            "range": "± 1613",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 400,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 479,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 400455,
            "range": "± 38074",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 10842694,
            "range": "± 275266",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1223766,
            "range": "± 71212",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1549062452,
            "range": "± 16885227",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1556035040,
            "range": "± 15068812",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 12856287391,
            "range": "± 122707083",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 12922436848,
            "range": "± 173621111",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 383449377957,
            "range": "± 3778581291",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 384676669999,
            "range": "± 2055891194",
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
        "date": 1798651091443,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10590790,
            "range": "± 734996",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 32665658,
            "range": "± 401835",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 50857513,
            "range": "± 842556",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 145521481,
            "range": "± 3046906",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 629671046,
            "range": "± 2257172",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 227258804,
            "range": "± 1986494",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2657362,
            "range": "± 25271",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 327829433,
            "range": "± 3202046",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1767913,
            "range": "± 12860",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 4900,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 5458,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1698861,
            "range": "± 12562",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 1819779,
            "range": "± 51320",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 193734733,
            "range": "± 1949853",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 10542941349,
            "range": "± 293503607",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 31657496,
            "range": "± 89896",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 11493971,
            "range": "± 43700",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 179959,
            "range": "± 2803",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 31641341,
            "range": "± 99649",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 11742163,
            "range": "± 28939",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 180707,
            "range": "± 1648",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 19006148,
            "range": "± 62316",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 60020,
            "range": "± 588",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 356,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 395,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 808615,
            "range": "± 10268",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 983833035,
            "range": "± 5199670",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 265988,
            "range": "± 1638",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 160738,
            "range": "± 2206",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 62664,
            "range": "± 2052",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 266171,
            "range": "± 2071",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 173967,
            "range": "± 2674",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 64173,
            "range": "± 1930",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 189393,
            "range": "± 2644",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 61170,
            "range": "± 2026",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 305,
            "range": "± 6",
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
            "value": 255925,
            "range": "± 8557",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 6202723,
            "range": "± 155395",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 835720,
            "range": "± 114805",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 880193453,
            "range": "± 7031229",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 880640138,
            "range": "± 9695836",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 8047167764,
            "range": "± 23548135",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 8049381018,
            "range": "± 31662715",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 226851318477,
            "range": "± 2204888741",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 225059865045,
            "range": "± 3520223904",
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
        "date": 1798742024813,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 10038895,
            "range": "± 546586",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 29371847,
            "range": "± 691287",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 46814129,
            "range": "± 1145244",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 127325791,
            "range": "± 5089040",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 582684483,
            "range": "± 1858162",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 171967163,
            "range": "± 2096273",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2571603,
            "range": "± 41720",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 360235866,
            "range": "± 13098151",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 1812658,
            "range": "± 12710",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 5974,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 6310,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 1715119,
            "range": "± 46241",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2148429,
            "range": "± 15905",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 216563157,
            "range": "± 925597",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 9749563206,
            "range": "± 959127056",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 32383573,
            "range": "± 243849",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 9009316,
            "range": "± 62630",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 178113,
            "range": "± 2732",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 32313204,
            "range": "± 91278",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 9853361,
            "range": "± 209107",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 176590,
            "range": "± 1439",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 20184112,
            "range": "± 92410",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 48695,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 259,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 264,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 735327,
            "range": "± 5290",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1099930291,
            "range": "± 4329007",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 222870,
            "range": "± 3846",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 151471,
            "range": "± 1384",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 50395,
            "range": "± 1035",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 222744,
            "range": "± 3336",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 163130,
            "range": "± 3274",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 50393,
            "range": "± 1205",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 156729,
            "range": "± 4147",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 49067,
            "range": "± 943",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 322,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 334,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 259963,
            "range": "± 7446",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 7110653,
            "range": "± 134207",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 740013,
            "range": "± 49729",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 786913049,
            "range": "± 8339906",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 788010085,
            "range": "± 8428388",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9780819706,
            "range": "± 207793676",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9729032746,
            "range": "± 280965652",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 388023639731,
            "range": "± 4943574359",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 357399020810,
            "range": "± 8221355656",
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
        "date": 1798828436204,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13830681,
            "range": "± 1566867",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 42018030,
            "range": "± 568482",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 65826112,
            "range": "± 1251835",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 193824663,
            "range": "± 9019040",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 770887270,
            "range": "± 25298893",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 275797111,
            "range": "± 2697180",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 2970850,
            "range": "± 115562",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 433691040,
            "range": "± 23959602",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2173328,
            "range": "± 26042",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 6859,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7576,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2079325,
            "range": "± 62239",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2328174,
            "range": "± 32813",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 231806298,
            "range": "± 13885122",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13483373002,
            "range": "± 352440587",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43678468,
            "range": "± 543224",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 14919381,
            "range": "± 102561",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 258505,
            "range": "± 5454",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 43681064,
            "range": "± 903957",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15506765,
            "range": "± 192689",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 255864,
            "range": "± 6519",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 28175576,
            "range": "± 175795",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 86860,
            "range": "± 462",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 375,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "scale/rayleigh_quotient",
            "value": 437,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build_spectral_laplacian/80000x64",
            "value": 983068,
            "range": "± 17182",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1442956410,
            "range": "± 8577823",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 340721,
            "range": "± 5346",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 209699,
            "range": "± 2870",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 89034,
            "range": "± 2083",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 341269,
            "range": "± 6982",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 224810,
            "range": "± 2163",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 88865,
            "range": "± 1558",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 254642,
            "range": "± 5325",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 87556,
            "range": "± 1688",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/multiply_vector",
            "value": 377,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/rayleigh_quotient",
            "value": 436,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 329639,
            "range": "± 12272",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8763846,
            "range": "± 223239",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1114055,
            "range": "± 113914",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1212309494,
            "range": "± 43657528",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1194416395,
            "range": "± 39916341",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9979354745,
            "range": "± 170235909",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 10001597201,
            "range": "± 172934438",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 273902280926,
            "range": "± 3103179578",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 276355001365,
            "range": "± 3649355721",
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
        "date": 1798909802351,
        "tool": "cargo",
        "benches": [
          {
            "name": "build/builder/200x16",
            "value": 13867246,
            "range": "± 224635",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/200x64",
            "value": 41935397,
            "range": "± 553560",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x16",
            "value": 66153367,
            "range": "± 1069295",
            "unit": "ns/iter"
          },
          {
            "name": "build/builder/500x64",
            "value": 187680881,
            "range": "± 11165027",
            "unit": "ns/iter"
          },
          {
            "name": "cve/lambda_aware/20",
            "value": 792491114,
            "range": "± 34744624",
            "unit": "ns/iter"
          },
          {
            "name": "cve/hybrid/20",
            "value": 277601706,
            "range": "± 3512919",
            "unit": "ns/iter"
          },
          {
            "name": "cve/linear_sorted/20",
            "value": 3398899,
            "range": "± 72848",
            "unit": "ns/iter"
          },
          {
            "name": "cve/range_search",
            "value": 448030342,
            "range": "± 32877879",
            "unit": "ns/iter"
          },
          {
            "name": "cve/prepare_query_item",
            "value": 2160447,
            "range": "± 10917",
            "unit": "ns/iter"
          },
          {
            "name": "cve/multiply_vector",
            "value": 7011,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "cve/rayleigh_quotient",
            "value": 7700,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/sparse_csr_path",
            "value": 2081667,
            "range": "± 71737",
            "unit": "ns/iter"
          },
          {
            "name": "dispersion/compute_synthetic_lambda/dense_lookup_path",
            "value": 2332804,
            "range": "± 26387",
            "unit": "ns/iter"
          },
          {
            "name": "taumode_readout/300x384_topk15",
            "value": 232252136,
            "range": "± 13608552",
            "unit": "ns/iter"
          },
          {
            "name": "scale/build/80000x64",
            "value": 13578932081,
            "range": "± 494737142",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/10",
            "value": 43566146,
            "range": "± 1455023",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/10",
            "value": 15534207,
            "range": "± 139825",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/10",
            "value": 255925,
            "range": "± 4392",
            "unit": "ns/iter"
          },
          {
            "name": "scale/lambda_aware/50",
            "value": 43681071,
            "range": "± 581617",
            "unit": "ns/iter"
          },
          {
            "name": "scale/hybrid/50",
            "value": 15848162,
            "range": "± 94783",
            "unit": "ns/iter"
          },
          {
            "name": "scale/linear_sorted/50",
            "value": 253015,
            "range": "± 4049",
            "unit": "ns/iter"
          },
          {
            "name": "scale/range_search",
            "value": 25389173,
            "range": "± 1373845",
            "unit": "ns/iter"
          },
          {
            "name": "scale/prepare_query_item",
            "value": 87616,
            "range": "± 400",
            "unit": "ns/iter"
          },
          {
            "name": "scale/multiply_vector",
            "value": 382,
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
            "value": 976661,
            "range": "± 11902",
            "unit": "ns/iter"
          },
          {
            "name": "scale/taumode_lambdas_parallel/80000x64",
            "value": 1463113462,
            "range": "± 7517607",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/10",
            "value": 342159,
            "range": "± 5954",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/10",
            "value": 221959,
            "range": "± 4204",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/10",
            "value": 90424,
            "range": "± 2046",
            "unit": "ns/iter"
          },
          {
            "name": "search/lambda_aware/50",
            "value": 341681,
            "range": "± 4295",
            "unit": "ns/iter"
          },
          {
            "name": "search/hybrid/50",
            "value": 237906,
            "range": "± 4221",
            "unit": "ns/iter"
          },
          {
            "name": "search/linear_sorted/50",
            "value": 91696,
            "range": "± 1880",
            "unit": "ns/iter"
          },
          {
            "name": "search/range_search",
            "value": 254668,
            "range": "± 4219",
            "unit": "ns/iter"
          },
          {
            "name": "search/prepare_query_item",
            "value": 89005,
            "range": "± 1888",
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
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/200x16",
            "value": 327876,
            "range": "± 8031",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/taumode_lambdas_parallel/500x64",
            "value": 8714344,
            "range": "± 243156",
            "unit": "ns/iter"
          },
          {
            "name": "spectral/build_spectral_laplacian",
            "value": 1088731,
            "range": "± 141011",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/baseline_sort",
            "value": 1142870908,
            "range": "± 36371249",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n2000/estimate_intrinsic_dimension/library",
            "value": 1143004428,
            "range": "± 38201627",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/baseline_sort",
            "value": 9851620533,
            "range": "± 181010245",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n16000/estimate_intrinsic_dimension/library",
            "value": 9851817958,
            "range": "± 166366360",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/baseline_sort",
            "value": 271959232030,
            "range": "± 1027922175",
            "unit": "ns/iter"
          },
          {
            "name": "twonn_selection/n335k/estimate_intrinsic_dimension/library",
            "value": 270470935741,
            "range": "± 1040888749",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}