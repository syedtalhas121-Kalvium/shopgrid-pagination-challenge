# Verification Notes

The running ShopGrid frontend at `http://localhost:5173/` rendered exactly 20 product cards and displayed `Page 1 of 500 (10000 total)` on the initial load. The Prev button was disabled on page 1 and the Next button was enabled.

After clicking Next once, the UI displayed a new set of 20 products and `Page 2 of 500 (10000 total)`. The Prev button became enabled and the Next button remained enabled. The grid remained populated during navigation, with a page-loading status used during the fetch.

The API verification script also passed the initial response contract and all required boundary cases: page 0, negative page, out-of-range page 99999, last page, non-numeric page, and decimal page input.

Repeated Next clicks advanced the frontend to page 3 and then page 4, each showing a distinct set of 20 products with the page counter updated to `Page 3 of 500` and `Page 4 of 500`. The navigation controls remained usable and visually consistent.

A browser-driven bulk Next navigation was attempted. The UI advanced deep into the catalogue before the browser automation timeout, confirming the control remained active and page-by-page requests were occurring. A deterministic API test remains the authoritative last-page boundary check; the UI can be reset for the final demonstration.
