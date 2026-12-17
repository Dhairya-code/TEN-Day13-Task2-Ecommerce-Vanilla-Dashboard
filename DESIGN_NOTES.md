# Design Notes & Trade-offs — Day 13 Task 2

- **Single-Pass Aggregation Trade-off:** `filterCatalogue()` computes matched items, in-stock count, and average price in a single `for` loop over 5,000 records, avoiding multiple `.filter()`/`.reduce()` passes.
- **Windowed DOM Cap:** Caps rendered DOM cards to 40 items (`matched.slice(0, 40)`) while reporting full 5,000-record metrics.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
