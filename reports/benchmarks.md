# Benchmark Report

> Generated on 2026-12-07 at 18:51:52 UTC
>
> System: linux | AMD EPYC 9V45 96-Core Processor (4 cores) | 16GB RAM | Bun 1.4.5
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
| libpdf          |   103.0 |   9.71ms |  12.06ms | ±1.87% |      52 |
| @cantoo/pdf-lib |     6.0 | 165.61ms | 168.90ms | ±0.69% |      10 |
| pdf-lib         |     5.9 | 170.19ms | 173.50ms | ±0.82% |      10 |

- **libpdf** is 17.05x faster than @cantoo/pdf-lib
- **libpdf** is 17.52x faster than pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   24.6K |  41us |  149us | ±5.98% |  12,316 |
| pdf-lib         |    4.7K | 212us | 1.31ms | ±5.59% |   2,360 |
| @cantoo/pdf-lib |    4.5K | 221us | 1.26ms | ±5.49% |   2,260 |

- **libpdf** is 5.22x faster than pdf-lib
- **libpdf** is 5.45x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   18.3K |  55us |   98us | ±0.56% |   9,130 |
| @cantoo/pdf-lib |    3.6K | 280us | 1.43ms | ±5.37% |   1,789 |
| pdf-lib         |    3.5K | 286us | 1.45ms | ±5.71% |   1,760 |

- **libpdf** is 5.10x faster than @cantoo/pdf-lib
- **libpdf** is 5.21x faster than pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |    6.0K | 168us |  301us | ±0.55% |   2,977 |
| pdf-lib         |    1.4K | 720us | 4.43ms | ±6.15% |     695 |
| @cantoo/pdf-lib |    1.3K | 766us | 7.13ms | ±8.83% |     653 |

- **libpdf** is 4.28x faster than pdf-lib
- **libpdf** is 4.56x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |   102.2 |   9.78ms |  11.28ms | ±1.71% |      52 |
| pdf-lib         |     4.3 | 230.57ms | 240.92ms | ±2.83% |      10 |
| @cantoo/pdf-lib |     2.5 | 403.95ms | 423.63ms | ±2.11% |      10 |

- **libpdf** is 23.57x faster than pdf-lib
- **libpdf** is 41.29x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     5.3 | 188.38ms | 210.40ms | ±3.24% |      10 |
| pdf-lib         |     4.4 | 229.07ms | 239.93ms | ±2.30% |      10 |
| @cantoo/pdf-lib |     2.5 | 404.85ms | 416.29ms | ±1.01% |      10 |

- **libpdf** is 1.22x faster than pdf-lib
- **libpdf** is 2.15x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   517.2 | 1.93ms |  3.51ms | ±1.66% |     259 |
| pdf-lib         |   151.6 | 6.60ms |  9.45ms | ±2.06% |      76 |
| @cantoo/pdf-lib |   144.3 | 6.93ms | 10.44ms | ±3.11% |      73 |

- **libpdf** is 3.41x faster than pdf-lib
- **libpdf** is 3.58x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    56.2 | 17.80ms | 19.37ms |  ±1.04% |      29 |
| pdf-lib         |    22.1 | 45.28ms | 67.76ms | ±14.33% |      12 |
| @cantoo/pdf-lib |    20.7 | 48.23ms | 68.08ms | ±13.28% |      11 |

- **libpdf** is 2.54x faster than pdf-lib
- **libpdf** is 2.71x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     2.8 | 353.09ms | 353.09ms | ±0.00% |       1 |
| pdf-lib         |     1.2 | 852.03ms | 852.03ms | ±0.00% |       1 |
| @cantoo/pdf-lib |     1.1 | 883.39ms | 883.39ms | ±0.00% |       1 |

- **libpdf** is 2.41x faster than pdf-lib
- **libpdf** is 2.50x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   423.9 |  2.36ms |  2.70ms | ±0.69% |     212 |
| pdf-lib         |   111.2 |  8.99ms | 11.44ms | ±1.93% |      56 |
| @cantoo/pdf-lib |    96.6 | 10.35ms | 14.14ms | ±2.58% |      49 |

- **libpdf** is 3.81x faster than pdf-lib
- **libpdf** is 4.39x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   127.5 |  7.84ms |  8.41ms | ±0.82% |      64 |
| pdf-lib         |    23.3 | 42.89ms | 44.83ms | ±1.31% |      12 |
| @cantoo/pdf-lib |    19.1 | 52.38ms | 54.74ms | ±1.64% |      10 |

- **libpdf** is 5.47x faster than pdf-lib
- **libpdf** is 6.68x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    84.7 | 11.81ms | 24.32ms | ±11.93% |      43 |
| pdf-lib         |    56.4 | 17.72ms | 24.41ms |  ±3.82% |      29 |
| @cantoo/pdf-lib |    53.2 | 18.79ms | 25.75ms |  ±4.35% |      27 |

- **libpdf** is 1.50x faster than pdf-lib
- **libpdf** is 1.59x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   125.9 |  7.94ms | 10.15ms | ±2.05% |      63 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    49.9 | 20.04ms | 26.48ms | ±4.67% |      25 |

- **libpdf** is 2.52x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |    2.2K |  454us |  893us | ±1.34% |   1,101 |
| copy 10 pages from 100-page PDF |   443.6 | 2.25ms | 2.74ms | ±0.69% |     222 |
| copy all 100 pages              |   243.1 | 4.11ms | 5.42ms | ±1.36% |     122 |

- **copy 1 page** is 4.96x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 9.05x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |   p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | ----: | -----: | ------: |
| duplicate all pages (double the document) |    2.1K | 471us | 652us | ±0.44% |   1,063 |
| duplicate page 0                          |    2.1K | 480us | 903us | ±0.82% |   1,043 |

- **duplicate all pages (double the document)** is 1.02x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |   Mean |     p99 |    RME | Samples |
| :---------------------- | ------: | -----: | ------: | -----: | ------: |
| merge 2 small PDFs      |    1.4K |  736us |   972us | ±0.65% |     680 |
| merge 10 small PDFs     |   254.3 | 3.93ms |  4.24ms | ±0.54% |     128 |
| merge 2 x 100-page PDFs |   129.3 | 7.73ms | 10.88ms | ±2.14% |      65 |

- **merge 2 small PDFs** is 5.34x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 10.51x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | ----: | -----: | -----: | ------: |
| draw 100 lines                      |    3.8K | 264us |  467us | ±0.74% |   1,896 |
| draw 100 rectangles                 |    3.5K | 286us |  548us | ±1.07% |   1,750 |
| draw 100 circles                    |    2.4K | 418us |  752us | ±1.14% |   1,198 |
| create 10 pages with mixed content  |    1.4K | 699us | 1.16ms | ±0.92% |     716 |
| draw 100 text lines (standard font) |    1.2K | 838us | 1.27ms | ±0.84% |     597 |

- **draw 100 lines** is 1.08x faster than draw 100 rectangles
- **draw 100 lines** is 1.58x faster than draw 100 circles
- **draw 100 lines** is 2.65x faster than create 10 pages with mixed content
- **draw 100 lines** is 3.18x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------- | ------: | -----: | -----: | -----: | ------: |
| read field values |   738.5 | 1.35ms | 2.35ms | ±1.03% |     370 |
| get form fields   |   672.3 | 1.49ms | 2.75ms | ±3.67% |     337 |
| flatten form      |   249.1 | 4.02ms | 4.51ms | ±0.73% |     125 |
| fill text fields  |   175.3 | 5.70ms | 7.93ms | ±1.98% |      88 |

- **read field values** is 1.10x faster than get form fields
- **read field values** is 2.97x faster than flatten form
- **read field values** is 4.21x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |     RME | Samples |
| :--------------------- | ------: | ------: | ------: | ------: | ------: |
| load small PDF (888B)  |   36.4K |    27us |    51us |  ±0.35% |  18,186 |
| load medium PDF (19KB) |   20.5K |    49us |    94us |  ±0.50% |  10,275 |
| load form PDF (116KB)  |    1.5K |   666us |  1.13ms |  ±2.57% |     751 |
| load heavy PDF (2.0MB) |    90.0 | 11.11ms | 31.39ms | ±11.11% |      45 |

- **load small PDF (888B)** is 1.77x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 24.23x faster than load form PDF (116KB)
- **load small PDF (888B)** is 404.16x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |   20.5K |    49us |    93us | ±0.39% |  10,265 |
| incremental save (19KB)            |   14.3K |    70us |   138us | ±1.16% |   7,128 |
| save with modifications (19KB)     |    2.7K |   377us |   707us | ±0.83% |   1,326 |
| save heavy PDF (2.0MB)             |   102.0 |  9.81ms | 11.18ms | ±1.31% |      51 |
| incremental save heavy PDF (2.0MB) |    90.5 | 11.05ms | 19.09ms | ±5.39% |      46 |

- **save unmodified (19KB)** is 1.44x faster than incremental save (19KB)
- **save unmodified (19KB)** is 7.74x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 201.31x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 226.94x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |    2.1K |   469us |   914us | ±1.42% |   1,067 |
| extractPages (1 page from 100-page PDF)  |   552.1 |  1.81ms |  2.60ms | ±0.84% |     277 |
| extractPages (1 page from 2000-page PDF) |    32.6 | 30.64ms | 38.64ms | ±3.93% |      17 |

- **extractPages (1 page from small PDF)** is 3.86x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 65.38x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------------------- | ------: | -------: | -------: | -----: | ------: |
| split 100-page PDF (0.1MB)  |    56.4 |  17.74ms |  24.54ms | ±3.21% |      29 |
| split 2000-page PDF (0.9MB) |     2.9 | 349.08ms | 349.08ms | ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 19.68x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    32.7 | 30.56ms | 35.90ms | ±3.06% |      17 |
| extract first 100 pages from 2000-page PDF             |    31.7 | 31.56ms | 32.74ms | ±0.81% |      16 |
| extract every 10th page from 2000-page PDF (200 pages) |    29.2 | 34.23ms | 36.14ms | ±1.40% |      15 |

- **extract first 10 pages from 2000-page PDF** is 1.03x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.12x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
