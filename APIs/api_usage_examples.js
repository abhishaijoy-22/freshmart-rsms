/*
 * FreshMart RSMS - examples of using the internal JavaScript API (window.rsmsDB)
 * The API is defined in database.js. On the live website it is available in the
 * browser console as: window.rsmsDB
 *
 * Run these lines in the browser console of
 * https://abhishaijoy-22.github.io/freshmart-rsms/  (after signing in).
 */

// 1. Login (returns { success, user } or { success:false, message })
const login = window.rsmsDB.login('admin', 'your-password');
console.log(login);

// 2. Read products and search
const all = window.rsmsDB.getProducts();
const found = window.rsmsDB.searchProducts('rice');
console.log(all.length, 'products;', found.length, 'match "rice"');

// 3. Calculate a bill (subtotal + 5% tax - discount)
const first = all[0];
const bill = window.rsmsDB.calculateBill(
  [{ productId: first.productId, quantity: 2 }],  // cart items
  10,                                              // discount amount
  5.0                                              // tax rate (%)
);
console.log(bill.subtotal, bill.taxAmount, bill.totalAmount);

// 4. Complete a sale (checks stock, deducts stock, saves the bill)
const sale = window.rsmsDB.processSale({
  customerId: 1,                                   // 1 = walk-in customer
  userId: 3,
  cashierName: 'Cashier',
  cartItems: [{ productId: first.productId, quantity: 1 }],
  discountAmount: 0,
  paymentMode: 'Cash'                              // Cash | Card | UPI | Credit
});
console.log(sale.sale.billNo, sale.lowStockAlerts);

// 5. Alerts
console.log(window.rsmsDB.getLowStockProducts());
console.log(window.rsmsDB.getExpiringProducts(30));

// 6. Sales report and backup
console.log(window.rsmsDB.getSalesReport({ period: 'all' }));
const backupJson = window.rsmsDB.exportBackup();  // JSON text, can be restored later
