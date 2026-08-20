# ShopGrid — Pagination Baseline

## Before — Unpaginated `GET /api/products`

- **Response size:** 4,259,854 bytes (approximately 4.26 MB)
- **Response time:** 378.338 ms measured locally with `curl`
- **Records returned:** 10,000
- **Database row count:** 10,000
- **HTTP status:** 200

Measurement command:

```bash
curl -o /dev/null -s -w "Size: %{size_download} bytes\nTime: %{time_total}s\n" \
  http://localhost:3001/api/products
```

This baseline was captured against the seeded 10,000-row database before any pagination implementation changes.

## After — Paginated `GET /api/products?page=1&limit=20`

- **Response size:** 8,641 bytes (approximately 8.64 KB)
- **Response time:** 71.019 ms measured locally with `curl`
- **Records returned:** 20
- **Total pages:** 500
- **HTTP status:** 200

Measurement command:

```bash
curl -o /dev/null -s -w "Size: %{size_download} bytes\nTime: %{time_total}s\n" \
  "http://localhost:3001/api/products?page=1&limit=20"
```

## Improvement

- **Size reduction:** 99.7972% smaller
- **Time reduction:** 81.2287% faster
- **Payload ratio:** approximately 493× smaller on page 1

## Boundary Tests

All boundary requests returned HTTP 200 and included the complete six-field pagination metadata object: `currentPage`, `limit`, `total`, `totalPages`, `hasNextPage`, and `hasPrevPage`.

| Input | HTTP Status | `data.length` | `hasNextPage` | Notes |
|---|---:|---:|---:|---|
| `page=0` | 200 | 20 | `true` | Clamped to page 1; `hasPrevPage` is `false`. |
| `page=-5` | 200 | 20 | `true` | Clamped to page 1; `hasPrevPage` is `false`. |
| `page=99999` | 200 | 0 | `false` | Empty page is valid; `currentPage` remains 99999 and `hasPrevPage` is `true`. |
| `page=500&limit=20` | 200 | 20 | `false` | Final page of 10,000 records; `hasPrevPage` is `true`. |
| `page=hello` | 200 | 20 | `true` | Invalid page defaults to page 1. |
| `page=2.5` | 200 | 20 | `true` | Non-integer page defaults to page 1. |

Verification command:

```bash
python3 scripts/verify_pagination.py
```
