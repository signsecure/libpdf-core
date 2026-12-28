# Benchmark Report

> Generated on 2026-12-28 at 15:57:40 UTC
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
| libpdf          |    81.1 |  12.33ms |  19.37ms | ±4.61% |      41 |
| pdf-lib         |     5.5 | 183.22ms | 189.67ms | ±1.63% |      10 |
| @cantoo/pdf-lib |     5.4 | 183.57ms | 185.19ms | ±0.34% |      10 |

- **libpdf** is 14.86x faster than pdf-lib
- **libpdf** is 14.89x faster than @cantoo/pdf-lib

### Create blank PDF

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   19.6K |  51us |  185us | ±4.75% |   9,803 |
| pdf-lib         |    3.2K | 309us | 1.57ms | ±6.46% |   1,620 |
| @cantoo/pdf-lib |    3.1K | 322us | 1.69ms | ±5.72% |   1,551 |

- **libpdf** is 6.05x faster than pdf-lib
- **libpdf** is 6.32x faster than @cantoo/pdf-lib

### Add 10 pages

| Benchmark       | ops/sec |  Mean |    p99 |    RME | Samples |
| :-------------- | ------: | ----: | -----: | -----: | ------: |
| libpdf          |   13.4K |  74us |  106us | ±0.49% |   6,715 |
| pdf-lib         |    2.4K | 418us | 1.88ms | ±6.49% |   1,201 |
| @cantoo/pdf-lib |    2.3K | 434us | 2.62ms | ±6.75% |   1,151 |

- **libpdf** is 5.61x faster than pdf-lib
- **libpdf** is 5.84x faster than @cantoo/pdf-lib

### Draw 50 rectangles

| Benchmark       | ops/sec |   Mean |    p99 |    RME | Samples |
| :-------------- | ------: | -----: | -----: | -----: | ------: |
| libpdf          |    4.5K |  224us |  445us | ±0.99% |   2,233 |
| pdf-lib         |   883.1 | 1.13ms | 8.33ms | ±8.79% |     442 |
| @cantoo/pdf-lib |   812.9 | 1.23ms | 8.38ms | ±8.42% |     412 |

- **libpdf** is 5.06x faster than pdf-lib
- **libpdf** is 5.49x faster than @cantoo/pdf-lib

### Load and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |    81.9 |  12.21ms |  17.59ms | ±3.31% |      41 |
| pdf-lib         |     3.7 | 271.95ms | 286.49ms | ±3.20% |      10 |
| @cantoo/pdf-lib |     1.4 | 720.18ms | 798.72ms | ±5.47% |      10 |

- **libpdf** is 22.27x faster than pdf-lib
- **libpdf** is 58.97x faster than @cantoo/pdf-lib

### Load, modify, and save PDF

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     4.2 | 238.01ms | 253.39ms | ±1.95% |      10 |
| pdf-lib         |     3.8 | 262.30ms | 272.99ms | ±1.67% |      10 |
| @cantoo/pdf-lib |     1.4 | 706.27ms | 751.95ms | ±3.90% |      10 |

- **libpdf** is 1.10x faster than pdf-lib
- **libpdf** is 2.97x faster than @cantoo/pdf-lib

### Extract single page from 100-page PDF

| Benchmark       | ops/sec |   Mean |     p99 |    RME | Samples |
| :-------------- | ------: | -----: | ------: | -----: | ------: |
| libpdf          |   448.5 | 2.23ms |  3.62ms | ±1.27% |     225 |
| pdf-lib         |   137.5 | 7.27ms | 10.24ms | ±2.28% |      69 |
| @cantoo/pdf-lib |   127.0 | 7.87ms | 14.18ms | ±4.27% |      64 |

- **libpdf** is 3.26x faster than pdf-lib
- **libpdf** is 3.53x faster than @cantoo/pdf-lib

### Split 100-page PDF into single-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    44.5 | 22.46ms | 23.34ms |  ±0.93% |      23 |
| pdf-lib         |    15.5 | 64.44ms | 86.20ms | ±19.62% |       8 |
| @cantoo/pdf-lib |    14.7 | 67.86ms | 86.56ms | ±18.85% |       8 |

- **libpdf** is 2.87x faster than pdf-lib
- **libpdf** is 3.02x faster than @cantoo/pdf-lib

### Split 2000-page PDF into single-page PDFs (0.9MB)

| Benchmark       | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------- | ------: | -------: | -------: | -----: | ------: |
| libpdf          |     2.3 | 442.68ms | 442.68ms | ±0.00% |       1 |
| pdf-lib         |   0.845 |    1.18s |    1.18s | ±0.00% |       1 |
| @cantoo/pdf-lib |   0.803 |    1.24s |    1.24s | ±0.00% |       1 |

- **libpdf** is 2.67x faster than pdf-lib
- **libpdf** is 2.81x faster than @cantoo/pdf-lib

### Copy 10 pages between documents

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |   353.3 |  2.83ms |  3.98ms | ±1.02% |     177 |
| pdf-lib         |   101.8 |  9.82ms | 13.49ms | ±2.55% |      51 |
| @cantoo/pdf-lib |    88.4 | 11.32ms | 15.61ms | ±2.87% |      45 |

- **libpdf** is 3.47x faster than pdf-lib
- **libpdf** is 4.00x faster than @cantoo/pdf-lib

### Merge 2 x 100-page PDFs

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    98.6 | 10.14ms | 13.06ms | ±1.42% |      50 |
| pdf-lib         |    20.6 | 48.62ms | 51.06ms | ±2.85% |      11 |
| @cantoo/pdf-lib |    16.2 | 61.78ms | 65.16ms | ±3.03% |       9 |

- **libpdf** is 4.79x faster than pdf-lib
- **libpdf** is 6.09x faster than @cantoo/pdf-lib

### Fill FINTRAC form fields

| Benchmark       | ops/sec |    Mean |     p99 |     RME | Samples |
| :-------------- | ------: | ------: | ------: | ------: | ------: |
| libpdf          |    60.0 | 16.68ms | 32.19ms | ±12.97% |      31 |
| pdf-lib         |    45.8 | 21.83ms | 28.14ms |  ±5.10% |      23 |
| @cantoo/pdf-lib |    42.3 | 23.63ms | 33.57ms |  ±5.97% |      22 |

- **libpdf** is 1.31x faster than pdf-lib
- **libpdf** is 1.42x faster than @cantoo/pdf-lib

### Fill and flatten FINTRAC form

| Benchmark       | ops/sec |    Mean |     p99 |    RME | Samples |
| :-------------- | ------: | ------: | ------: | -----: | ------: |
| libpdf          |    80.9 | 12.35ms | 26.81ms | ±7.28% |      41 |
| pdf-lib         |  FAILED |       - |       - |      - |       0 |
| @cantoo/pdf-lib |    40.1 | 24.94ms | 32.72ms | ±5.29% |      21 |

- **libpdf** is 2.02x faster than @cantoo/pdf-lib

## Copying

### Copy pages between documents

| Benchmark                       | ops/sec |   Mean |    p99 |    RME | Samples |
| :------------------------------ | ------: | -----: | -----: | -----: | ------: |
| copy 1 page                     |    1.6K |  624us | 1.15ms | ±1.67% |     802 |
| copy 10 pages from 100-page PDF |   338.5 | 2.95ms | 4.51ms | ±1.34% |     170 |
| copy all 100 pages              |   190.5 | 5.25ms | 6.78ms | ±1.02% |      96 |

- **copy 1 page** is 4.74x faster than copy 10 pages from 100-page PDF
- **copy 1 page** is 8.42x faster than copy all 100 pages

### Duplicate pages within same document

| Benchmark                                 | ops/sec |  Mean |    p99 |    RME | Samples |
| :---------------------------------------- | ------: | ----: | -----: | -----: | ------: |
| duplicate all pages (double the document) |    1.6K | 612us |  908us | ±0.53% |     818 |
| duplicate page 0                          |    1.6K | 628us | 1.10ms | ±1.05% |     797 |

- **duplicate all pages (double the document)** is 1.03x faster than duplicate page 0

### Merge PDFs

| Benchmark               | ops/sec |   Mean |     p99 |    RME | Samples |
| :---------------------- | ------: | -----: | ------: | -----: | ------: |
| merge 2 small PDFs      |    1.0K |  965us |  1.34ms | ±0.64% |     519 |
| merge 10 small PDFs     |   193.7 | 5.16ms |  5.72ms | ±0.69% |      97 |
| merge 2 x 100-page PDFs |   101.9 | 9.81ms | 10.49ms | ±0.72% |      51 |

- **merge 2 small PDFs** is 5.35x faster than merge 10 small PDFs
- **merge 2 small PDFs** is 10.17x faster than merge 2 x 100-page PDFs

## Drawing

| Benchmark                           | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------------------------- | ------: | -----: | -----: | -----: | ------: |
| draw 100 lines                      |    3.0K |  331us |  640us | ±1.02% |   1,511 |
| draw 100 rectangles                 |    2.7K |  367us |  686us | ±1.27% |   1,363 |
| draw 100 circles                    |    1.8K |  559us | 1.11ms | ±1.40% |     895 |
| create 10 pages with mixed content  |    1.1K |  931us | 1.62ms | ±1.35% |     537 |
| draw 100 text lines (standard font) |   983.1 | 1.02ms | 1.66ms | ±1.36% |     492 |

- **draw 100 lines** is 1.11x faster than draw 100 rectangles
- **draw 100 lines** is 1.69x faster than draw 100 circles
- **draw 100 lines** is 2.81x faster than create 10 pages with mixed content
- **draw 100 lines** is 3.07x faster than draw 100 text lines (standard font)

## Forms

| Benchmark         | ops/sec |   Mean |    p99 |    RME | Samples |
| :---------------- | ------: | -----: | -----: | -----: | ------: |
| get form fields   |   537.6 | 1.86ms | 2.90ms | ±1.75% |     269 |
| read field values |   534.5 | 1.87ms | 3.48ms | ±3.97% |     268 |
| flatten form      |   188.5 | 5.31ms | 6.23ms | ±0.99% |      95 |
| fill text fields  |   136.2 | 7.34ms | 9.44ms | ±1.94% |      69 |

- **get form fields** is 1.01x faster than read field values
- **get form fields** is 2.85x faster than flatten form
- **get form fields** is 3.95x faster than fill text fields

## Loading

| Benchmark              | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------- | ------: | ------: | ------: | -----: | ------: |
| load small PDF (888B)  |   29.9K |    33us |    56us | ±0.70% |  14,944 |
| load medium PDF (19KB) |   17.3K |    58us |    73us | ±0.35% |   8,647 |
| load form PDF (116KB)  |    1.1K |   890us |  1.53ms | ±2.66% |     562 |
| load heavy PDF (2.0MB) |    79.2 | 12.62ms | 15.39ms | ±2.89% |      40 |

- **load small PDF (888B)** is 1.73x faster than load medium PDF (19KB)
- **load small PDF (888B)** is 26.60x faster than load form PDF (116KB)
- **load small PDF (888B)** is 377.28x faster than load heavy PDF (2.0MB)

## Saving

| Benchmark                          | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------- | ------: | ------: | ------: | -----: | ------: |
| save unmodified (19KB)             |   17.0K |    59us |    98us | ±0.79% |   8,499 |
| incremental save (19KB)            |   11.6K |    86us |   144us | ±0.59% |   5,824 |
| save with modifications (19KB)     |    2.0K |   497us |   855us | ±1.29% |   1,007 |
| save heavy PDF (2.0MB)             |    81.3 | 12.30ms | 14.41ms | ±1.59% |      41 |
| incremental save heavy PDF (2.0MB) |    71.2 | 14.05ms | 21.83ms | ±4.54% |      36 |

- **save unmodified (19KB)** is 1.46x faster than incremental save (19KB)
- **save unmodified (19KB)** is 8.44x faster than save with modifications (19KB)
- **save unmodified (19KB)** is 209.12x faster than save heavy PDF (2.0MB)
- **save unmodified (19KB)** is 238.87x faster than incremental save heavy PDF (2.0MB)

## Splitting

### Extract single page

| Benchmark                                | ops/sec |    Mean |     p99 |    RME | Samples |
| :--------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extractPages (1 page from small PDF)     |    1.7K |   603us |  1.08ms | ±1.47% |     829 |
| extractPages (1 page from 100-page PDF)  |   437.2 |  2.29ms |  3.59ms | ±1.55% |     219 |
| extractPages (1 page from 2000-page PDF) |    29.0 | 34.52ms | 36.82ms | ±1.34% |      15 |

- **extractPages (1 page from small PDF)** is 3.79x faster than extractPages (1 page from 100-page PDF)
- **extractPages (1 page from small PDF)** is 57.21x faster than extractPages (1 page from 2000-page PDF)

### Split into single-page PDFs

| Benchmark                   | ops/sec |     Mean |      p99 |    RME | Samples |
| :-------------------------- | ------: | -------: | -------: | -----: | ------: |
| split 100-page PDF (0.1MB)  |    44.0 |  22.73ms |  34.64ms | ±5.34% |      22 |
| split 2000-page PDF (0.9MB) |     2.3 | 432.78ms | 432.78ms | ±0.00% |       1 |

- **split 100-page PDF (0.1MB)** is 19.04x faster than split 2000-page PDF (0.9MB)

### Batch page extraction

| Benchmark                                              | ops/sec |    Mean |     p99 |    RME | Samples |
| :----------------------------------------------------- | ------: | ------: | ------: | -----: | ------: |
| extract first 10 pages from 2000-page PDF              |    28.9 | 34.61ms | 35.89ms | ±1.26% |      15 |
| extract first 100 pages from 2000-page PDF             |    26.0 | 38.47ms | 44.26ms | ±3.45% |      13 |
| extract every 10th page from 2000-page PDF (200 pages) |    24.5 | 40.83ms | 41.94ms | ±1.06% |      13 |

- **extract first 10 pages from 2000-page PDF** is 1.11x faster than extract first 100 pages from 2000-page PDF
- **extract first 10 pages from 2000-page PDF** is 1.18x faster than extract every 10th page from 2000-page PDF (200 pages)

---

_Results are machine-dependent. Use for relative comparison only._
