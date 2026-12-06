# APIs Developed and Used

FreshMart RSMS is a client-side web app (no server). The team **developed an internal JavaScript API**
and the app also **uses** several libraries and browser APIs.

## 1. API developed: `window.rsmsDB` (file: `database.js`)

`rsmsDB` is the data and business-logic layer of the system. The screens in `app.js` never touch
stored data directly; they call these methods. It has about 90 methods in 10 groups.
Full list: [rsmsDB_API_reference.md](rsmsDB_API_reference.md) · Examples: [api_usage_examples.js](api_usage_examples.js)

| Group | Example methods |
| --- | --- |
| Users and login | `login()`, `addUser()`, `registerUser()`, `changePassword()`, `updateUserRole()` |
| Products | `getProducts()`, `searchProducts()`, `getProductByBarcode()`, `addProduct()`, `updateProduct()` |
| Stock | `adjustStock()`, `getLowStockProducts()`, `getExpiringProducts()`, `applyStockCount()` |
| Billing and sales | `calculateBill()`, `processSale()`, `returnItems()`, `voidSale()`, `holdBill()` |
| Customers | `getCustomers()`, `addCustomer()`, `receiveCustomerPayment()` |
| Suppliers and purchases | `addSupplier()`, `receiveStock()`, `createPurchaseOrder()`, `receivePurchaseOrder()` |
| Reports | `getSalesReport()` |
| Backup | `exportBackup()`, `importBackup()`, `autoBackupIfDue()`, `restoreAutoBackup()` |
| Settings and audit | `getSettings()`, `updateSettings()`, `getActivityLog()` |

## 2. APIs and libraries used

| API / Library | Purpose |
| --- | --- |
| Web Storage API (localStorage) | Stores products, bills, customers and users in the browser; JSON backup/restore |
| jsPDF | Downloads reports and bills as PDF |
| qrcode-generator (MIT) | Generates the UPI payment QR code |
| Service Worker API + Web App Manifest | Offline use and installable app |
| Barcode Detection API (Chrome) | Camera-based barcode scanning at billing |
| WhatsApp click-to-chat link (wa.me) | Shares the bill with the customer |
| Playwright | Automated browser testing of the final website (26 test cases) |

## 3. Planned for the production version
A REST API (Python Django/Flask + MySQL) for products, inventory, sales and reports,
as described in the project report (Planning and Deployment phases).
