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

- **Response size:**
- **Response time:**
- **Records returned:**
- **Total pages:**

## Improvement

- **Size reduction:** % smaller
- **Time reduction:** % faster

## Boundary Tests

| Input | HTTP Status | `data.length` | `hasNextPage` | Notes |
|---|---:|---:|---:|---|
| `page=0` |  |  |  |  |
| `page=-5` |  |  |  |  |
| `page=99999` |  |  |  |  |
| `page=[last page]` |  |  |  |  |
| `page=hello` |  |  |  |  |
