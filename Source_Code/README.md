# Source Code Snippets

Key pieces of the FreshMart RSMS source code, each copied from the real files of this repository
(`database.js`, `app.js`, `sw.js`, `tests/`). The complete working code is in the repository root.

| File | What it shows | Original location |
| --- | --- | --- |
| `01_billing_calculation.js` | Subtotal, 5% tax, discount and total | `database.js` · `calculateBill()` |
| `02_process_sale_and_stock_update.js` | Stock check, stock deduction, bill saving, low-stock alert | `database.js` · `processSale()` |
| `03_login_authentication.js` | Hashed-password login with account status checks | `database.js` · `login()` |
| `04_add_to_cart_validation.js` | Blocks out-of-stock and over-stock items at the counter | `app.js` · `addToCart()` |
| `05_stock_and_expiry_alerts.js` | Low-stock and expiry alert logic | `database.js`, `app.js` |
| `06_service_worker_offline.js` | Offline use of the website | `sw.js` |
| `07_test_harness.js` | Playwright helper used for the 26 test cases | `tests/harness.js` |

**Worked example (matches Section 4.3 of the report):** 2 items at 320 = subtotal 640, tax 5% = 32,
discount 10 → total **662**.
