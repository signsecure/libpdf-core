# Benchmark Report

> Generated on 2026-12-15 at 01:02:58 UTC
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
| libpdf          |    88.0 |  11.36ms |  18.01ms | ±4.36% |      44 |
| @cantoo/pdf-lib |     5.7 | 176.10ms | 179.77ms | ±1.03% |      10 |
| pdf-lib         |     5.6 | 180.07ms | 183.34ms | ±0.86% |      10 |

- **libpdf** is 15.49x faster than @cantoo/pdf-lib
- **libpdf** is 15.84x faster than pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   22.8K |  44us |  168us | ±6.74% |  11,390 |
| pdf-lib         |    4.1K | 244us | 1.51ms | ±6.01% |   2,052 |
| @cantoo/pdf-lib |    3.6K | 274us | 1.60ms | ±6.47% |   1,824 |

- **libpdf** is 5.55x faster than pdf-lib
- **libpdf** is 6.25x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   16.3K |  61us |  101us | ±0.88% |   8,131 |
| pdf-lib         |    3.1K | 318us | 1.68ms | ±6.18% |   1,572 |
| @cantoo/pdf-lib |    3.1K | 321us | 2.12ms | ±6.29% |   1,558 |

- **libpdf** is 5.17x faster than pdf-lib
- **libpdf** is 5.22x faster than @cantoo/pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |  Mean |    p99 |     RME | Samples |
| :-------------- | ------: | ----: | -----: | ------: | ------: |
| libpdf          |    4.6K | 217us |  709us |  ±2.22% |   2,306 |
| pdf-lib         |    1.2K | 856us | 5.87ms |  ±7.39% |     584 |
| @cantoo/pdf-lib |    1.1K | 917us | 9.48ms | ±11.27% |     546 |

- **libpdf** is 3.95x faster than pdf-lib
- **libpdf** is 4.23x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    78.6 |  12.72ms |  26.06ms | ±7.41% |      40 |
| pdf-lib         |     3.9 | 254.68ms | 278.77ms | ±4.26% |      10 |
| @cantoo/pdf-lib |     2.2 | 447.23ms | 479.15ms | ±3.09% |      10 |

- **libpdf** is 20.02x faster than pdf-lib
- **libpdf** is 35.16x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     4.2 | 236.25ms | 298.01ms | ±6.87% |      10 |
| pdf-lib         |     3.9 | 254.72ms | 267.24ms | ±2.21% |      10 |
| @cantoo/pdf-lib |     2.3 | 432.37ms | 443.03ms | ±1.12% |      10 |

- **libpdf** is 1.08x faster than pdf-lib
- **libpdf** is 1.83x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   492.1 | 2.03ms |  3.16ms | ±1.29% |     247 |
| pdf-lib         |   140.3 | 7.13ms | 11.46ms | ±3.19% |      71 |
| @cantoo/pdf-lib |   126.5 | 7.90ms | 18.83ms | ±6.11% |      64 |

- **libpdf** is 3.51x faster than pdf-lib
- **libpdf** is 3.89x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    49.0 | 20.41ms | 22.99ms |  ±1.56% |      25 |
| pdf-lib         |    19.7 | 50.67ms | 74.96ms | ±20.36% |      10 |
| @cantoo/pdf-lib |    18.6 | 53.63ms | 60.72ms |  ±9.44% |      10 |

- **libpdf** is 2.48x faster than pdf-lib
- **libpdf** is 2.63x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     2.5 | 407.72ms | 407.72ms | ±0.00% |       1 |
| pdf-lib         |     1.1 | 922.87ms | 922.87ms | ±0.00% |       1 |
| @cantoo/pdf-lib |     1.0 | 970.40ms | 970.40ms | ±0.00% |       1 |

- **libpdf** is 2.26x faster than pdf-lib
- **libpdf** is 2.38x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   368.9 |  2.71ms |  6.15ms | ±3.62% |     185 |
| pdf-lib         |   107.2 |  9.33ms | 12.51ms | ±2.44% |      54 |
| @cantoo/pdf-lib |    93.6 | 10.69ms | 15.03ms | ±2.95% |      47 |

- **libpdf** is 3.44x faster than pdf-lib
- **libpdf** is 3.94x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   118.9 |  8.41ms | 11.90ms | ±1.90% |      60 |
| pdf-lib         |    21.7 | 46.05ms | 50.37ms | ±3.05% |      11 |
| @cantoo/pdf-lib |    18.0 | 55.68ms | 59.93ms | ±2.84% |       9 |

- **libpdf** is 5.48x faster than pdf-lib
- **libpdf** is 6.62x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    74.6 | 13.40ms | 33.27ms | ±14.90% |      38 |
| pdf-lib         |    49.3 | 20.29ms | 34.39ms |  ±7.53% |      25 |
| @cantoo/pdf-lib |    46.9 | 21.34ms | 36.51ms |  ±7.54% |      24 |

- **libpdf** is 1.51x faster than pdf-lib
- **libpdf** is 1.59x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    95.2 | 10.50ms | 23.90ms | ±8.18% |      48 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    43.8 | 22.81ms | 33.61ms | ±6.86% |      23 |

- **libpdf** is 2.17x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |    2.0K |  509us |  995us | ±1.67% |     984 |
| copy 10 pages from 100-page PDF |   403.4 | 2.48ms | 3.27ms | ±1.25% |     202 |
| copy all 100 pages              |   218.5 | 4.58ms | 6.75ms | ±2.35% |     110 |

- **copy 1 page** is 4.88x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 9.00x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |   p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | ----: | -----: | ------: |
| duplicate all pages (double the document) |    2.0K | 507us | 806us | ±0.63% |     986 |
| duplicate page 0                          |    1.9K | 524us | 961us | ±1.05% |     955 |

- **duplicate all pages (double the document)** is 1.03x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |   Mean |     p99 |    RME | Samples |
| :---------------------- | ------: | -----: | ------: | -----: | ------: |
| merge 2 small PDFs      |    1.2K |  866us |  2.54ms | ±3.07% |     578 |
| merge 10 small PDFs     |   242.4 | 4.13ms |  4.82ms | ±0.76% |     122 |
| merge 2 x 100-page PDFs |   113.4 | 8.82ms | 20.77ms | ±7.12% |      57 |

- **merge 2 small PDFs** is 4.77x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 10.19x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | ----: | -----: | -----: | ------: |
| draw 100 lines                      |    3.3K | 304us |  658us | ±1.12% |   1,643 |
| draw 100 rectangles                 |    3.1K | 320us |  655us | ±1.22% |   1,561 |
| draw 100 circles                    |    2.0K | 499us | 1.25ms | ±2.16% |   1,003 |
| create 10 pages with mixed content  |    1.2K | 822us | 1.48ms | ±1.35% |     608 |
| draw 100 text lines (standard font) |    1.0K | 957us | 1.87ms | ±1.69% |     523 |

- **draw 100 lines** is 1.05x faster than draw 100 rectangles
- **draw 100 lines** is 1.64x faster than draw 100 circles
- **draw 100 lines** is 2.70x faster than create 10 pages with mixed content
- **draw 100 lines** is 3.14x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------- | ------: | -----: | -----: | -----: | ------: |
| get form fields   |   646.3 | 1.55ms | 2.55ms | ±1.66% |     324 |
| read field values |   633.7 | 1.58ms | 2.87ms | ±3.85% |     317 |
| flatten form      |   223.6 | 4.47ms | 6.61ms | ±2.12% |     112 |
| fill text fields  |   155.5 | 6.43ms | 8.50ms | ±2.22% |      78 |

- **get form fields** is 1.02x faster than read field values
- **get form fields** is 2.89x faster than flatten form
- **get form fields** is 4.16x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------- | ------: | ------: | ------: | -----: | ------: |
| load small PDF (888B)  |   33.3K |    30us |    56us | ±0.49% |  16,629 |
| load medium PDF (19KB) |   20.3K |    49us |    67us | ±0.39% |  10,132 |
| load form PDF (116KB)  |    1.4K |   733us |  1.29ms | ±3.00% |     683 |
| load heavy PDF (2.0MB) |    87.7 | 11.40ms | 18.84ms | ±5.35% |      44 |

- **load small PDF (888B)** is 1.64x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 24.38x faster than load form PDF (116KB)
- **load small PDF (888B)** is 379.14x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |   18.7K |    54us |   100us | ±0.57% |   9,345 |
| incremental save (19KB)            |   13.4K |    74us |   147us | ±0.67% |   6,714 |
| save with modifications (19KB)     |    2.4K |   424us |   790us | ±1.42% |   1,180 |
| save heavy PDF (2.0MB)             |    87.8 | 11.39ms | 20.23ms | ±4.15% |      44 |
| incremental save heavy PDF (2.0MB) |    81.8 | 12.22ms | 19.30ms | ±4.35% |      41 |

- **save unmodified (19KB)** is 1.39x faster than incremental save (19KB)
- **save unmodified (19KB)** is 7.92x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 212.84x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 228.40x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |    1.9K |   519us |  1.05ms | ±1.75% |     963 |
| extractPages (1 page from 100-page PDF)  |   503.3 |  1.99ms |  3.73ms | ±1.83% |     252 |
| extractPages (1 page from 2000-page PDF) |    29.6 | 33.79ms | 39.66ms | ±3.37% |      15 |

- **extractPages (1 page from small PDF)** is 3.82x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 65.06x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------------------- | ------: | -------: | -------: | -----: | ------: |
| split 100-page PDF (0.1MB)  |    48.9 |  20.43ms |  29.09ms | ±5.78% |      25 |
| split 2000-page PDF (0.9MB) |     2.7 | 374.43ms | 374.43ms | ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 18.33x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    31.3 | 31.99ms | 33.15ms | ±1.05% |      16 |
| extract first 100 pages from 2000-page PDF             |    28.3 | 35.37ms | 41.30ms | ±3.17% |      15 |
| extract every 10th page from 2000-page PDF (200 pages) |    26.8 | 37.30ms | 38.95ms | ±1.19% |      14 |

- **extract first 10 pages from 2000-page PDF** is 1.11x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.17x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
