# rsmsDB API Reference

Defined in `database.js` as `window.rsmsDB = new RSMSDatabase()`.
Methods that fail (for example, not enough stock) throw an `Error` with a readable message.

## Users and login
| Method | What it does |
| --- | --- |
| `login(username, password)` | Checks the hashed password and account status. Returns `{ success, user }` or `{ success:false, message }` |
| `getUsers()` | List all users |
| `addUser(userData)` | Administrator adds a user |
| `registerUser({ name, username, password })` | New staff sign-up, waits for approval |
| `getPendingUserCount()` | Number of accounts waiting for approval |
| `setUserStatus(userId, status)` | Approve or deactivate a user |
| `changePassword(userId, oldPassword, newPassword)` | Change own password |
| `updateUserRole(userId, newRole)` | Change role |
| `deleteUser(userId)` | Remove a user |

## Categories and products
| Method | What it does |
| --- | --- |
| `getCategories()`, `getCategoryById(id)` | Read categories |
| `addCategory(d)`, `updateCategory(id, d)`, `deleteCategory(id)` | Manage categories |
| `getProducts()`, `getProductById(id)` | Read products |
| `getProductByBarcode(barcode)` | Find a product by barcode |
| `searchProducts(query, categoryId)` | Search by name and category |
| `addProduct(d)`, `updateProduct(id, d)`, `deleteProduct(id)` | Manage products |
| `importProducts(rows)` | Add or update products from a CSV |

## Stock and inventory
| Method | What it does |
| --- | --- |
| `adjustStock(productId, quantity, reason, note)` | Reduce stock (damage, expiry, etc.) with a record |
| `getLowStockProducts()` | Products at or below minimum level |
| `getExpiringProducts(days = 30)` | Expired or expiring soon |
| `applyStockCount(entries, note)` | Apply a physical shelf count |
| `suggestedOrderQty(product)` | Suggested reorder quantity |

## Billing and sales
| Method | What it does |
| --- | --- |
| `calculateBill(cartItems, discount, taxRate)` | Returns subtotal, tax, total and item lines |
| `processSale({ customerId, userId, cashierName, cartItems, discountAmount, paymentMode })` | Checks stock, deducts stock, saves the bill, returns `{ sale, lowStockAlerts }` |
| `getSales()`, `getSaleById(id)`, `getSaleByBillNo(billNo)` | Read bills |
| `returnItems(saleId, lines, reason)` | Return and refund items |
| `voidSale(saleId, reason)` | Cancel a bill and restore stock |
| `holdBill()`, `takeHeldBill(id)`, `deleteHeldBill(id)` | Hold and resume bills |

## Customers
| Method | What it does |
| --- | --- |
| `getCustomers()`, `getCustomerById(id)` | Read customers |
| `addCustomer(d)`, `updateCustomer(id, d)`, `deleteCustomer(id)` | Manage customers |
| `getCustomerDue(id)` | Pending credit amount |
| `receiveCustomerPayment(customerId, amount, mode, note)` | Record a payment against credit |
| `getCustomerPayments(id)` | Payment history |

## Suppliers and purchases
| Method | What it does |
| --- | --- |
| `getSuppliers()`, `getSupplierById(id)`, `getSupplierDue(id)` | Read suppliers |
| `addSupplier(d)`, `updateSupplier(id, d)`, `deleteSupplier(id)` | Manage suppliers |
| `receiveStock(purchaseData)` | Record goods received and add to stock |
| `markPurchasePaid(purchaseId)` | Mark a purchase as paid |
| `createPurchaseOrder({ supplierId, items, note })` | Create a purchase order |
| `receivePurchaseOrder(poId, paymentStatus)` | Receive a purchase order into stock |
| `cancelPurchaseOrder(poId)` | Cancel a purchase order |

## Reports, backup, settings
| Method | What it does |
| --- | --- |
| `getSalesReport({ startDate, endDate, period })` | Revenue, tax, discount, cost and profit totals |
| `exportBackup()`, `importBackup(json)` | Download and restore all data as JSON |
| `autoBackupIfDue()`, `getAutoBackups()`, `restoreAutoBackup(id)` | Automatic backups |
| `getSettings()`, `updateSettings(s)` | Store name, tax rate, invoice prefix |
| `getActivityLog()` | Audit trail of who did what |
| `resetToDefaults()` | Reset to demo data |
