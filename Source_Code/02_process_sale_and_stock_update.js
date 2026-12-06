/*
 * 2. Checkout: stock check, stock deduction, bill saved
 * Project : FreshMart RSMS (Retail Store Management System)
 * Source  : database.js -> RSMSDatabase.processSale()
 * Purpose : Validates stock (TC08), deducts stock (TC07), records the sale, raises low-stock alerts
 */

// (excerpt: the method below belongs to class RSMSDatabase in database.js)
class RSMSDatabase {
  processSale({
    customerId = 1,
    userId,
    cashierName,
    cartItems,
    discountAmount = 0,
    paymentMode = "Cash", // Cash, Card, UPI
    notes = ""
  }) {
    if (!cartItems || cartItems.length === 0) {
      throw new Error("Cannot checkout an empty bill.");
    }
    if (paymentMode === 'Credit') {
      const creditCustomer = this.getCustomerById(customerId);
      if (!creditCustomer || creditCustomer.customerId === 1) {
        throw new Error("Credit (pay later) is only for registered customers. Choose a customer first.");
      }
    }

    // 1. Stock Availability Check (TC08 & Figure 7)
    for (const item of cartItems) {
      const product = this.getProductById(item.productId);
      if (!product) {
        throw new Error(`Product ID ${item.productId} not found.`);
      }
      if (item.quantity > product.stockQuantity) {
        throw new Error(
          `Insufficient stock for "${product.name}". Requested: ${item.quantity}, Available: ${product.stockQuantity}`
        );
      }
    }

    // 2. Calculate Totals
    const calculation = this.calculateBill(cartItems, discountAmount, this.data.settings.taxRate);

    // 3. Atomically Deduct Stock (TC07: "New Stock = Old Stock - Quantity Sold")
    const lowStockAlerts = [];
    for (const item of cartItems) {
      const product = this.getProductById(item.productId);
      product.stockQuantity -= item.quantity;
      if (product.stockQuantity <= product.minimumLevel) {
        lowStockAlerts.push(product.name);
      }
    }

    // 4. Record Sale
    const customer = this.getCustomerById(customerId) || { customerId: 1, name: "Walk-in Customer" };
    const billNumber = `${this.data.settings.invoicePrefix}${this.data.settings.nextInvoiceNumber}`;
    this.data.settings.nextInvoiceNumber += 1;

    const newSaleId = (this.data.sales.reduce((max, s) => Math.max(max, s.saleId), 0) || 1000) + 1;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;

    const newSale = {
      saleId: newSaleId,
      billNo: billNumber,
      customerId: customer.customerId,
      customerName: customer.name,
      userId: userId || 3,
      cashierName: cashierName || "Cashier",
      date: formattedDate,
      subtotal: calculation.subtotal,
      taxRate: calculation.taxRate,
      taxAmount: calculation.taxAmount,
      discountAmount: calculation.discountAmount,
      totalAmount: calculation.totalAmount,
      paymentMode: paymentMode,
      items: calculation.items,
      status: "Completed",
      amountDue: paymentMode === 'Credit' ? calculation.totalAmount : 0,
      notes: notes
    };
    if (paymentMode === 'Credit') {
      customer.balanceDue = (customer.balanceDue || 0) + calculation.totalAmount;
    }

    this.data.sales.unshift(newSale);
    this.saveData();
    this.logActivity('Sale completed', `${billNumber} total ${calculation.totalAmount.toFixed(2)} (${paymentMode})`);

    return {
      success: true,
      sale: newSale,
      lowStockAlerts: lowStockAlerts
    };
  }
}
