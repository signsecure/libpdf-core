# Benchmark Report

> Generated on 2026-12-21 at 14:40:47 UTC
>
> System: linux | Intel(R) Xeon(R) 6975P-C (4 cores) | 15GB RAM | Bun 1.5.0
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
| libpdf          |    80.0 |  12.50ms |  18.46ms | ±3.86% |      41 |
| pdf-lib         |     5.3 | 188.09ms | 192.54ms | ±1.19% |      10 |
| @cantoo/pdf-lib |     5.3 | 188.18ms | 207.36ms | ±3.20% |      10 |

- **libpdf** is 15.05x faster than pdf-lib
- **libpdf** is 15.06x faster than @cantoo/pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   18.0K |  56us |  200us | ±6.64% |   8,994 |
| pdf-lib         |    2.8K | 352us | 1.76ms | ±7.77% |   1,420 |
| @cantoo/pdf-lib |    2.8K | 358us | 1.70ms | ±6.59% |   1,395 |

- **libpdf** is 6.33x faster than pdf-lib
- **libpdf** is 6.45x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   13.3K |  75us |  109us | ±0.50% |   6,654 |
| @cantoo/pdf-lib |    2.5K | 393us | 1.72ms | ±5.61% |   1,272 |
| pdf-lib         |    2.4K | 417us | 1.92ms | ±5.62% |   1,200 |

- **libpdf** is 5.24x faster than @cantoo/pdf-lib
- **libpdf** is 5.54x faster than pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |   Mean |    p99 |    RME | Samples |
| :-------------- | ------: | -----: | -----: | -----: | ------: |
| libpdf          |    4.8K |  209us |  425us | ±0.80% |   2,389 |
| pdf-lib         |    1.0K |  974us | 4.16ms | ±5.79% |     514 |
| @cantoo/pdf-lib |   850.7 | 1.18ms | 7.33ms | ±7.09% |     426 |

- **libpdf** is 4.65x faster than pdf-lib
- **libpdf** is 5.61x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    82.8 |  12.07ms |  14.05ms | ±1.35% |      42 |
| pdf-lib         |     3.8 | 264.40ms | 279.63ms | ±3.44% |      10 |
| @cantoo/pdf-lib |     1.6 | 628.96ms | 642.81ms | ±1.42% |      10 |

- **libpdf** is 21.90x faster than pdf-lib
- **libpdf** is 52.11x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     4.2 | 238.22ms | 252.65ms | ±2.30% |      10 |
| pdf-lib         |     3.8 | 260.95ms | 269.83ms | ±1.55% |      10 |
| @cantoo/pdf-lib |     1.6 | 610.65ms | 623.99ms | ±1.21% |      10 |

- **libpdf** is 1.10x faster than pdf-lib
- **libpdf** is 2.56x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   452.1 | 2.21ms |  2.78ms | ±0.63% |     227 |
| pdf-lib         |   137.3 | 7.28ms | 10.73ms | ±2.60% |      69 |
| @cantoo/pdf-lib |   129.4 | 7.73ms | 11.65ms | ±3.20% |      65 |

- **libpdf** is 3.29x faster than pdf-lib
- **libpdf** is 3.49x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    45.5 | 21.96ms | 22.91ms |  ±0.89% |      23 |
| pdf-lib         |    15.9 | 63.05ms | 79.17ms | ±17.40% |       8 |
| @cantoo/pdf-lib |    15.3 | 65.53ms | 83.51ms | ±15.46% |       8 |

- **libpdf** is 2.87x faster than pdf-lib
- **libpdf** is 2.98x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     2.3 | 436.47ms | 436.47ms | ±0.00% |       1 |
| pdf-lib         |   0.877 |    1.14s |    1.14s | ±0.00% |       1 |
| @cantoo/pdf-lib |   0.809 |    1.24s |    1.24s | ±0.00% |       1 |

- **libpdf** is 2.61x faster than pdf-lib
- **libpdf** is 2.83x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   351.7 |  2.84ms |  3.74ms | ±0.80% |     176 |
| pdf-lib         |   103.0 |  9.71ms | 14.22ms | ±2.75% |      52 |
| @cantoo/pdf-lib |    88.3 | 11.32ms | 15.90ms | ±2.93% |      45 |

- **libpdf** is 3.42x faster than pdf-lib
- **libpdf** is 3.98x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   101.0 |  9.91ms | 10.83ms | ±0.75% |      51 |
| pdf-lib         |    21.5 | 46.44ms | 49.10ms | ±1.87% |      11 |
| @cantoo/pdf-lib |    17.9 | 55.82ms | 59.50ms | ±2.52% |       9 |

- **libpdf** is 4.69x faster than pdf-lib
- **libpdf** is 5.64x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    62.6 | 15.99ms | 30.33ms | ±11.24% |      32 |
| pdf-lib         |    46.8 | 21.36ms | 26.66ms |  ±4.56% |      24 |
| @cantoo/pdf-lib |    43.8 | 22.84ms | 33.32ms |  ±5.30% |      22 |

- **libpdf** is 1.34x faster than pdf-lib
- **libpdf** is 1.43x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    86.7 | 11.53ms | 14.93ms | ±2.59% |      44 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    41.3 | 24.22ms | 34.10ms | ±5.86% |      21 |

- **libpdf** is 2.10x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |    1.7K |  593us | 1.08ms | ±1.41% |     844 |
| copy 10 pages from 100-page PDF |   349.4 | 2.86ms | 4.50ms | ±1.35% |     175 |
| copy all 100 pages              |   199.9 | 5.00ms | 6.00ms | ±1.50% |     100 |

- **copy 1 page** is 4.83x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 8.44x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | -----: | -----: | ------: |
| duplicate all pages (double the document) |    1.7K | 592us |  817us | ±0.47% |     846 |
| duplicate page 0                          |    1.7K | 603us | 1.04ms | ±0.85% |     830 |

- **duplicate all pages (double the document)** is 1.02x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------------- | ------: | -----: | -----: | -----: | ------: |
| merge 2 small PDFs      |    1.1K |  928us | 1.19ms | ±0.51% |     539 |
| merge 10 small PDFs     |   197.6 | 5.06ms | 6.02ms | ±0.68% |      99 |
| merge 2 x 100-page PDFs |   108.7 | 9.20ms | 9.83ms | ±0.67% |      55 |

- **merge 2 small PDFs** is 5.45x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 9.91x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | -----: | -----: | -----: | ------: |
| draw 100 lines                      |    3.1K |  322us |  606us | ±0.88% |   1,555 |
| draw 100 rectangles                 |    2.8K |  355us |  653us | ±1.03% |   1,407 |
| draw 100 circles                    |    1.8K |  564us | 1.10ms | ±1.47% |     886 |
| create 10 pages with mixed content  |    1.1K |  904us | 1.56ms | ±1.30% |     554 |
| draw 100 text lines (standard font) |   996.7 | 1.00ms | 1.54ms | ±0.95% |     499 |

- **draw 100 lines** is 1.11x faster than draw 100 rectangles
- **draw 100 lines** is 1.76x faster than draw 100 circles
- **draw 100 lines** is 2.81x faster than create 10 pages with mixed content
- **draw 100 lines** is 3.12x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |   Mean |     p99 |    RME | Samples |
| :---------------- | ------: | -----: | ------: | -----: | ------: |
| read field values |   546.9 | 1.83ms |  2.58ms | ±0.96% |     274 |
| get form fields   |   517.6 | 1.93ms |  3.00ms | ±1.87% |     259 |
| flatten form      |   180.8 | 5.53ms | 11.85ms | ±3.22% |      91 |
| fill text fields  |   137.0 | 7.30ms |  9.35ms | ±1.76% |      69 |

- **read field values** is 1.06x faster than get form fields
- **read field values** is 3.03x faster than flatten form
- **read field values** is 3.99x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------- | ------: | ------: | ------: | -----: | ------: |
| load small PDF (888B)  |   29.0K |    34us |    57us | ±0.46% |  14,504 |
| load medium PDF (19KB) |   16.6K |    60us |    75us | ±0.39% |   8,300 |
| load form PDF (116KB)  |    1.1K |   925us |  1.52ms | ±2.84% |     541 |
| load heavy PDF (2.0MB) |    78.2 | 12.79ms | 14.79ms | ±1.21% |      40 |

- **load small PDF (888B)** is 1.75x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 26.82x faster than load form PDF (116KB)
- **load small PDF (888B)** is 371.14x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |   17.3K |    58us |   102us | ±0.48% |   8,655 |
| incremental save (19KB)            |   11.2K |    89us |   164us | ±1.72% |   5,625 |
| save with modifications (19KB)     |    2.1K |   487us |   837us | ±1.14% |   1,027 |
| save heavy PDF (2.0MB)             |    81.5 | 12.27ms | 18.16ms | ±2.88% |      41 |
| incremental save heavy PDF (2.0MB) |    71.1 | 14.06ms | 21.56ms | ±5.24% |      36 |

- **save unmodified (19KB)** is 1.54x faster than incremental save (19KB)
- **save unmodified (19KB)** is 8.43x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 212.40x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 243.32x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |    1.6K |   610us |  1.06ms | ±1.41% |     820 |
| extractPages (1 page from 100-page PDF)  |   447.3 |  2.24ms |  3.49ms | ±1.49% |     224 |
| extractPages (1 page from 2000-page PDF) |    29.9 | 33.46ms | 35.61ms | ±1.35% |      15 |

- **extractPages (1 page from small PDF)** is 3.66x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 54.86x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------------------- | ------: | -------: | -------: | -----: | ------: |
| split 100-page PDF (0.1MB)  |    43.8 |  22.82ms |  29.56ms | ±3.52% |      22 |
| split 2000-page PDF (0.9MB) |     2.3 | 440.44ms | 440.44ms | ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 19.30x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    28.2 | 35.45ms | 46.76ms | ±5.59% |      15 |
| extract first 100 pages from 2000-page PDF             |    27.5 | 36.34ms | 37.19ms | ±1.00% |      14 |
| extract every 10th page from 2000-page PDF (200 pages) |    24.8 | 40.34ms | 45.08ms | ±2.87% |      13 |

- **extract first 10 pages from 2000-page PDF** is 1.03x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.14x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
