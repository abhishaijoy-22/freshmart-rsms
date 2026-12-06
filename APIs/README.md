# APIs and Libraries Used

RSMS is a client-side web app. It has no custom backend REST API in this version;
it uses the following libraries and browser APIs.

| API / Library | Purpose |
| --- | --- |
| Web Storage API (localStorage) | Stores products, bills, customers and users in the browser; JSON backup/restore |
| jsPDF | Downloads reports and bills as PDF |
| qrcode-generator (MIT) | Generates the UPI payment QR code |
| Service Worker API + Web App Manifest | Offline use and installable app |
| Barcode Detection API (Chrome) | Camera-based barcode scanning at billing |
| WhatsApp click-to-chat link (wa.me) | Shares the bill with the customer |
| Playwright | Automated browser testing of the final website (26 test cases) |

## Planned for Production Version
A REST API (Python Django/Flask + MySQL) for products, inventory, sales and reports,
as described in the project report (Planning and Deployment phases).
