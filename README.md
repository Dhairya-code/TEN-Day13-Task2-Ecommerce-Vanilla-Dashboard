# Day 13 · Task 2 — E-commerce Product Catalogue (Interactivity with Vanilla JS)

Production-ready **NovaCart Inventory Dashboard** filtering **5,000 product records** in real time with zero external JS libraries.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3014`.

## Measured 5,000-Record Performance
- **Test Suite (`npm test`, 2 tests):** `1,213.06 ms`
- **5,000-Record Single-Pass Filter + Metrics:** `1.65 ms`

## Trade-offs & Security
- **Trade-off:** Single-pass `for` loop computes matched items, in-stock count, and average price in one pass; DOM rendering is capped at 40 cards.
- **Security:** `server.js` normalizes paths and sets `X-Content-Type-Options: nosniff` and `X-Frame-Options: DENY`.
