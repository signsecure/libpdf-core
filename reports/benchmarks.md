# Benchmark Report

> Generated on 2026-11-23 at 17:44:23 UTC
>
> System: linux | AMD EPYC 9V74 80-Core Processor (4 cores) | 16GB RAM | Bun 1.4.5
>
> Libraries: @signsecure/libpdf-core 0.5.3-signsecure.1 (this repo), pdf-lib 1.17.1, @cantoo/pdf-lib 2.9.1

---

## Contents

- [Comparison](#comparison)
- [Copying](#copying)
- [Drawing](#drawing)
- [Forms](#forms)
- [Loading](#loading)
- [Saving](#saving)
- [Splitting](#splitting)

## Comparison

### Load PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    66.3 |  15.09ms |  21.82ms | ±5.29% |      34 |
| @cantoo/pdf-lib |     5.2 | 192.87ms | 197.17ms | ±1.07% |      10 |
| pdf-lib         |     5.0 | 198.74ms | 205.76ms | ±1.54% |      10 |

- **libpdf** is 12.79x faster than @cantoo/pdf-lib
- **libpdf** is 13.17x faster than pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   18.4K |  54us |  198us | ±6.66% |   9,211 |
| pdf-lib         |    3.4K | 296us | 1.69ms | ±5.73% |   1,691 |
| @cantoo/pdf-lib |    3.1K | 322us | 1.65ms | ±5.85% |   1,552 |

- **libpdf** is 5.45x faster than pdf-lib
- **libpdf** is 5.94x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   12.5K |  80us |  146us | ±0.94% |   6,234 |
| @cantoo/pdf-lib |    2.4K | 409us | 1.82ms | ±5.32% |   1,222 |
| pdf-lib         |    2.4K | 410us | 1.82ms | ±5.83% |   1,222 |

- **libpdf** is 5.10x faster than @cantoo/pdf-lib
- **libpdf** is 5.10x faster than pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |   Mean |    p99 |    RME | Samples |
| :-------------- | ------: | -----: | -----: | -----: | ------: |
| libpdf          |    4.0K |  249us |  503us | ±0.90% |   2,005 |
| pdf-lib         |   950.9 | 1.05ms | 5.54ms | ±6.10% |     476 |
| @cantoo/pdf-lib |   885.9 | 1.13ms | 7.94ms | ±8.31% |     443 |

- **libpdf** is 4.22x faster than pdf-lib
- **libpdf** is 4.53x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    70.5 |  14.17ms |  24.83ms | ±5.13% |      36 |
| pdf-lib         |     3.6 | 279.99ms | 293.48ms | ±2.70% |      10 |
| @cantoo/pdf-lib |     1.9 | 526.26ms | 532.13ms | ±0.51% |      10 |

- **libpdf** is 19.75x faster than pdf-lib
- **libpdf** is 37.13x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     3.8 | 261.46ms | 267.33ms | ±1.30% |      10 |
| pdf-lib         |     3.6 | 279.76ms | 296.00ms | ±2.93% |      10 |
| @cantoo/pdf-lib |     1.9 | 520.73ms | 540.40ms | ±1.59% |      10 |

- **libpdf** is 1.07x faster than pdf-lib
- **libpdf** is 1.99x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   383.1 | 2.61ms |  3.24ms | ±0.79% |     192 |
| pdf-lib         |   130.6 | 7.66ms | 12.94ms | ±3.41% |      66 |
| @cantoo/pdf-lib |   123.3 | 8.11ms | 14.06ms | ±4.52% |      62 |

- **libpdf** is 2.93x faster than pdf-lib
- **libpdf** is 3.11x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    36.8 | 27.20ms | 30.54ms |  ±1.88% |      19 |
| pdf-lib         |    15.4 | 64.82ms | 85.97ms | ±17.50% |       8 |
| @cantoo/pdf-lib |    15.0 | 66.87ms | 84.02ms | ±14.86% |       8 |

- **libpdf** is 2.38x faster than pdf-lib
- **libpdf** is 2.46x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     1.9 | 522.98ms | 522.98ms | ±0.00% |       1 |
| pdf-lib         |   0.856 |    1.17s |    1.17s | ±0.00% |       1 |
| @cantoo/pdf-lib |   0.718 |    1.39s |    1.39s | ±0.00% |       1 |

- **libpdf** is 2.23x faster than pdf-lib
- **libpdf** is 2.66x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   254.7 |  3.93ms |  6.85ms | ±4.84% |     128 |
| pdf-lib         |    96.4 | 10.37ms | 14.95ms | ±3.44% |      49 |
| @cantoo/pdf-lib |    84.9 | 11.78ms | 17.27ms | ±3.71% |      43 |

- **libpdf** is 2.64x faster than pdf-lib
- **libpdf** is 3.00x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    88.9 | 11.25ms | 16.23ms | ±2.55% |      45 |
| pdf-lib         |    20.6 | 48.62ms | 51.58ms | ±2.57% |      11 |
| @cantoo/pdf-lib |    17.0 | 58.79ms | 64.09ms | ±3.81% |       9 |

- **libpdf** is 4.32x faster than pdf-lib
- **libpdf** is 5.23x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    62.5 | 15.99ms | 31.20ms | ±12.62% |      32 |
| pdf-lib         |    43.9 | 22.77ms | 32.23ms |  ±5.72% |      22 |
| @cantoo/pdf-lib |    42.9 | 23.29ms | 28.77ms |  ±4.48% |      22 |

- **libpdf** is 1.42x faster than pdf-lib
- **libpdf** is 1.46x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    89.2 | 11.21ms | 13.75ms | ±2.39% |      45 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    39.1 | 25.58ms | 34.46ms | ±4.91% |      20 |

- **libpdf** is 2.28x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |    1.4K |  715us | 1.31ms | ±1.53% |     700 |
| copy 10 pages from 100-page PDF |   293.1 | 3.41ms | 5.88ms | ±2.46% |     147 |
| copy all 100 pages              |   170.7 | 5.86ms | 8.49ms | ±1.69% |      86 |

- **copy 1 page** is 4.77x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 8.19x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | -----: | -----: | ------: |
| duplicate all pages (double the document) |    1.4K | 714us | 1.06ms | ±0.75% |     700 |
| duplicate page 0                          |    1.4K | 723us | 1.31ms | ±0.95% |     692 |

- **duplicate all pages (double the document)** is 1.01x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |    Mean |     p99 |    RME | Samples |
| :---------------------- | ------: | ------: | ------: | -----: | ------: |
| merge 2 small PDFs      |   883.9 |  1.13ms |  1.76ms | ±0.92% |     442 |
| merge 10 small PDFs     |   177.0 |  5.65ms |  6.16ms | ±0.72% |      89 |
| merge 2 x 100-page PDFs |    93.2 | 10.73ms | 12.12ms | ±1.06% |      47 |

- **merge 2 small PDFs** is 4.99x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 9.49x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | -----: | -----: | -----: | ------: |
| draw 100 lines                      |    2.5K |  405us |  811us | ±1.08% |   1,235 |
| draw 100 rectangles                 |    2.3K |  439us |  837us | ±1.11% |   1,140 |
| draw 100 circles                    |    1.6K |  637us | 1.30ms | ±1.54% |     787 |
| create 10 pages with mixed content  |   949.6 | 1.05ms | 1.79ms | ±1.11% |     475 |
| draw 100 text lines (standard font) |   795.0 | 1.26ms | 2.20ms | ±1.45% |     398 |

- **draw 100 lines** is 1.08x faster than draw 100 rectangles
- **draw 100 lines** is 1.57x faster than draw 100 circles
- **draw 100 lines** is 2.60x faster than create 10 pages with mixed content
- **draw 100 lines** is 3.11x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |   Mean |     p99 |    RME | Samples |
| :---------------- | ------: | -----: | ------: | -----: | ------: |
| read field values |   497.4 | 2.01ms |  3.50ms | ±2.02% |     249 |
| get form fields   |   472.7 | 2.12ms |  3.39ms | ±2.12% |     237 |
| flatten form      |   175.4 | 5.70ms | 11.73ms | ±2.59% |      88 |
| fill text fields  |   121.9 | 8.20ms | 10.89ms | ±2.71% |      61 |

- **read field values** is 1.05x faster than get form fields
- **read field values** is 2.84x faster than flatten form
- **read field values** is 4.08x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------- | ------: | ------: | ------: | -----: | ------: |
| load small PDF (888B)  |   24.7K |    41us |    79us | ±0.78% |  12,345 |
| load medium PDF (19KB) |   15.8K |    63us |    91us | ±0.38% |   7,899 |
| load form PDF (116KB)  |   995.4 |  1.00ms |  1.75ms | ±2.82% |     498 |
| load heavy PDF (2.0MB) |    63.8 | 15.68ms | 18.79ms | ±4.01% |      32 |

- **load small PDF (888B)** is 1.56x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 24.80x faster than load form PDF (116KB)
- **load small PDF (888B)** is 387.20x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |   14.3K |    70us |   143us | ±0.88% |   7,170 |
| incremental save (19KB)            |   10.0K |   100us |   213us | ±1.32% |   4,998 |
| save with modifications (19KB)     |    1.8K |   553us |  1.03ms | ±1.18% |     904 |
| save heavy PDF (2.0MB)             |    69.2 | 14.45ms | 19.82ms | ±2.81% |      35 |
| incremental save heavy PDF (2.0MB) |    66.7 | 14.99ms | 18.18ms | ±2.01% |      34 |

- **save unmodified (19KB)** is 1.43x faster than incremental save (19KB)
- **save unmodified (19KB)** is 7.94x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 207.27x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 214.91x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |    1.4K |   717us |  1.35ms | ±1.74% |     698 |
| extractPages (1 page from 100-page PDF)  |   402.2 |  2.49ms |  4.48ms | ±1.66% |     202 |
| extractPages (1 page from 2000-page PDF) |    25.7 | 38.97ms | 40.38ms | ±1.07% |      13 |

- **extractPages (1 page from small PDF)** is 3.47x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 54.34x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------------------- | ------: | -------: | -------: | -----: | ------: |
| split 100-page PDF (0.1MB)  |    36.3 |  27.52ms |  35.77ms | ±5.76% |      19 |
| split 2000-page PDF (0.9MB) |     1.9 | 530.25ms | 530.25ms | ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 19.27x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    25.2 | 39.66ms | 41.51ms | ±1.25% |      13 |
| extract first 100 pages from 2000-page PDF             |    23.2 | 43.08ms | 44.92ms | ±1.49% |      12 |
| extract every 10th page from 2000-page PDF (200 pages) |    21.4 | 46.81ms | 51.39ms | ±2.98% |      11 |

- **extract first 10 pages from 2000-page PDF** is 1.09x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.18x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
