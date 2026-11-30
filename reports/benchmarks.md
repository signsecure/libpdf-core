# Benchmark Report

> Generated on 2026-11-30 at 18:47:22 UTC
>
> System: linux | AMD EPYC 7763 64-Core Processor (4 cores) | 16GB RAM | Bun 1.4.5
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
| libpdf          |    52.8 |  18.94ms |  28.63ms | ±6.26% |      27 |
| @cantoo/pdf-lib |     4.6 | 215.22ms | 229.51ms | ±2.37% |      10 |
| pdf-lib         |     4.6 | 216.27ms | 220.78ms | ±0.74% |      10 |

- **libpdf** is 11.36x faster than @cantoo/pdf-lib
- **libpdf** is 11.42x faster than pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   13.0K |  77us |  263us | ±4.88% |   6,496 |
| pdf-lib         |    2.5K | 399us | 1.95ms | ±5.86% |   1,254 |
| @cantoo/pdf-lib |    2.3K | 438us | 1.84ms | ±5.60% |   1,141 |

- **libpdf** is 5.19x faster than pdf-lib
- **libpdf** is 5.69x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |    8.4K | 119us |  248us | ±0.96% |   4,186 |
| @cantoo/pdf-lib |    1.8K | 571us | 2.21ms | ±5.25% |     877 |
| pdf-lib         |    1.7K | 572us | 2.46ms | ±6.37% |     874 |

- **libpdf** is 4.78x faster than @cantoo/pdf-lib
- **libpdf** is 4.79x faster than pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |    2.9K |  345us |   689us | ±1.01% |   1,450 |
| pdf-lib         |   681.0 | 1.47ms |  5.88ms | ±6.53% |     341 |
| @cantoo/pdf-lib |   608.5 | 1.64ms | 11.12ms | ±9.62% |     305 |

- **libpdf** is 4.26x faster than pdf-lib
- **libpdf** is 4.76x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    55.5 |  18.02ms |  20.58ms | ±3.06% |      28 |
| pdf-lib         |     3.1 | 324.15ms | 360.55ms | ±3.63% |      10 |
| @cantoo/pdf-lib |     1.6 | 634.03ms | 669.82ms | ±1.79% |      10 |

- **libpdf** is 17.98x faster than pdf-lib
- **libpdf** is 35.18x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| pdf-lib         |     3.1 | 320.36ms | 344.96ms | ±2.76% |      10 |
| libpdf          |     3.1 | 326.99ms | 339.43ms | ±1.52% |      10 |
| @cantoo/pdf-lib |     1.6 | 633.60ms | 651.72ms | ±1.45% |      10 |

- **pdf-lib** is 1.02x faster than libpdf
- **pdf-lib** is 1.98x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   270.1 | 3.70ms |  5.37ms | ±1.42% |     136 |
| pdf-lib         |   113.2 | 8.83ms | 12.57ms | ±3.36% |      57 |
| @cantoo/pdf-lib |   108.6 | 9.21ms | 14.44ms | ±4.00% |      55 |

- **libpdf** is 2.39x faster than pdf-lib
- **libpdf** is 2.49x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |      p99 |     RME | Samples |
| :-------------- | ------: | ------: | -------: | ------: | ------: |
| libpdf          |    26.9 | 37.11ms |  39.37ms |  ±1.45% |      14 |
| pdf-lib         |    12.5 | 80.31ms |  95.70ms | ±13.94% |       7 |
| @cantoo/pdf-lib |    11.5 | 87.21ms | 101.56ms | ±14.93% |       6 |

- **libpdf** is 2.16x faster than pdf-lib
- **libpdf** is 2.35x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     1.3 | 758.85ms | 758.85ms | ±0.00% |       1 |
| pdf-lib         |   0.674 |    1.48s |    1.48s | ±0.00% |       1 |
| @cantoo/pdf-lib |   0.616 |    1.62s |    1.62s | ±0.00% |       1 |

- **libpdf** is 1.95x faster than pdf-lib
- **libpdf** is 2.14x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   215.7 |  4.64ms |  5.25ms | ±0.72% |     108 |
| pdf-lib         |    87.3 | 11.45ms | 16.87ms | ±3.26% |      44 |
| @cantoo/pdf-lib |    77.1 | 12.96ms | 18.28ms | ±3.28% |      39 |

- **libpdf** is 2.47x faster than pdf-lib
- **libpdf** is 2.80x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    64.0 | 15.64ms | 16.79ms | ±0.91% |      33 |
| pdf-lib         |    19.1 | 52.27ms | 55.57ms | ±1.76% |      10 |
| @cantoo/pdf-lib |    16.0 | 62.57ms | 67.19ms | ±3.41% |       8 |

- **libpdf** is 3.34x faster than pdf-lib
- **libpdf** is 4.00x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    48.9 | 20.46ms | 37.12ms | ±10.72% |      25 |
| pdf-lib         |    36.6 | 27.31ms | 36.02ms |  ±6.28% |      19 |
| @cantoo/pdf-lib |    35.3 | 28.33ms | 39.64ms |  ±6.82% |      18 |

- **libpdf** is 1.33x faster than pdf-lib
- **libpdf** is 1.38x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    64.9 | 15.41ms | 18.68ms | ±2.58% |      33 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    33.0 | 30.34ms | 40.94ms | ±8.55% |      17 |

- **libpdf** is 1.97x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |   936.9 | 1.07ms | 2.05ms | ±2.39% |     470 |
| copy 10 pages from 100-page PDF |   218.2 | 4.58ms | 6.94ms | ±2.27% |     110 |
| copy all 100 pages              |   131.8 | 7.59ms | 8.71ms | ±0.77% |      66 |

- **copy 1 page** is 4.29x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 7.11x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | -----: | -----: | ------: |
| duplicate all pages (double the document) |    1.0K | 980us | 1.45ms | ±0.80% |     511 |
| duplicate page 0                          |    1.0K | 990us | 1.48ms | ±0.88% |     506 |

- **duplicate all pages (double the document)** is 1.01x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |    Mean |     p99 |    RME | Samples |
| :---------------------- | ------: | ------: | ------: | -----: | ------: |
| merge 2 small PDFs      |   671.0 |  1.49ms |  1.89ms | ±0.56% |     336 |
| merge 10 small PDFs     |   128.8 |  7.77ms | 10.38ms | ±1.29% |      65 |
| merge 2 x 100-page PDFs |    70.7 | 14.14ms | 14.72ms | ±0.62% |      36 |

- **merge 2 small PDFs** is 5.21x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 9.49x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | -----: | -----: | -----: | ------: |
| draw 100 lines                      |    1.9K |  526us |  964us | ±1.02% |     951 |
| draw 100 rectangles                 |    1.7K |  601us | 1.20ms | ±1.67% |     832 |
| draw 100 circles                    |    1.2K |  843us | 1.77ms | ±1.69% |     594 |
| create 10 pages with mixed content  |   736.9 | 1.36ms | 2.19ms | ±1.21% |     369 |
| draw 100 text lines (standard font) |   652.4 | 1.53ms | 2.57ms | ±1.56% |     327 |

- **draw 100 lines** is 1.14x faster than draw 100 rectangles
- **draw 100 lines** is 1.60x faster than draw 100 circles
- **draw 100 lines** is 2.58x faster than create 10 pages with mixed content
- **draw 100 lines** is 2.91x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |    Mean |     p99 |    RME | Samples |
| :---------------- | ------: | ------: | ------: | -----: | ------: |
| read field values |   370.3 |  2.70ms |  3.83ms | ±1.28% |     186 |
| get form fields   |   330.6 |  3.02ms |  5.29ms | ±3.25% |     166 |
| flatten form      |   122.5 |  8.17ms | 18.70ms | ±5.06% |      62 |
| fill text fields  |    88.4 | 11.31ms | 15.22ms | ±2.97% |      45 |

- **read field values** is 1.12x faster than get form fields
- **read field values** is 3.02x faster than flatten form
- **read field values** is 4.19x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------- | ------: | ------: | ------: | -----: | ------: |
| load small PDF (888B)  |   16.9K |    59us |   131us | ±0.95% |   8,430 |
| load medium PDF (19KB) |   11.4K |    88us |   167us | ±0.45% |   5,695 |
| load form PDF (116KB)  |   780.4 |  1.28ms |  2.49ms | ±3.29% |     391 |
| load heavy PDF (2.0MB) |    54.5 | 18.34ms | 24.85ms | ±4.69% |      28 |

- **load small PDF (888B)** is 1.48x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 21.60x faster than load form PDF (116KB)
- **load small PDF (888B)** is 309.21x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |    9.0K |   111us |   262us | ±1.22% |   4,492 |
| incremental save (19KB)            |    6.4K |   157us |   316us | ±3.22% |   3,190 |
| save with modifications (19KB)     |    1.2K |   858us |  1.56ms | ±1.58% |     583 |
| save heavy PDF (2.0MB)             |    53.4 | 18.74ms | 28.45ms | ±4.36% |      27 |
| incremental save heavy PDF (2.0MB) |    47.1 | 21.24ms | 25.75ms | ±4.76% |      24 |

- **save unmodified (19KB)** is 1.41x faster than incremental save (19KB)
- **save unmodified (19KB)** is 7.71x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 168.36x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 190.80x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |   959.1 |  1.04ms |  2.23ms | ±2.26% |     480 |
| extractPages (1 page from 100-page PDF)  |   283.1 |  3.53ms |  4.08ms | ±0.83% |     142 |
| extractPages (1 page from 2000-page PDF) |    18.3 | 54.65ms | 55.97ms | ±1.19% |      10 |

- **extractPages (1 page from small PDF)** is 3.39x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 52.42x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |     RME | Samples |
| :-------------------------- | ------: | -------: | -------: | ------: | ------: |
| split 100-page PDF (0.1MB)  |    23.7 |  42.14ms |  73.40ms | ±17.25% |      12 |
| split 2000-page PDF (0.9MB) |     1.4 | 715.64ms | 715.64ms |  ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 16.98x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    18.1 | 55.38ms | 56.67ms | ±1.25% |      10 |
| extract first 100 pages from 2000-page PDF             |    16.6 | 60.18ms | 66.40ms | ±3.78% |       9 |
| extract every 10th page from 2000-page PDF (200 pages) |    15.9 | 62.98ms | 64.38ms | ±1.41% |       8 |

- **extract first 10 pages from 2000-page PDF** is 1.09x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.14x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
