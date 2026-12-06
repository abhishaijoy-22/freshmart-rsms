/*
 * 1. Billing calculation
 * Project : FreshMart RSMS (Retail Store Management System)
 * Source  : database.js -> RSMSDatabase.calculateBill()
 * Purpose : Subtotal + tax - discount = total (Construction phase, Section 4.3 of the report)
 */

// (excerpt: the method below belongs to class RSMSDatabase in database.js)
class RSMSDatabase {
  calculateBill(cartItems, discountAmount = 0, taxRate = 5.0) {
    let subtotal = 0;
    const processedItems = cartItems.map(item => {
      const product = this.getProductById(item.productId);
      const price = product ? product.price : item.price;
      const costPrice = product ? product.costPrice : 0;
      const qty = parseInt(item.quantity) || 1;
      const itemTotal = price * qty;
      subtotal += itemTotal;
      return {
        productId: item.productId,
        productName: product ? product.name : item.productName,
        quantity: qty,
        price: price,
        costPrice: costPrice,
        itemTotal: parseFloat(itemTotal.toFixed(2))
      };
    });

    subtotal = parseFloat(subtotal.toFixed(2));
    const taxAmount = parseFloat(((subtotal * taxRate) / 100).toFixed(2));
    const discount = parseFloat(discountAmount) || 0;
    const totalAmount = Math.max(0, parseFloat((subtotal + taxAmount - discount).toFixed(2)));

    return {
      subtotal,
      taxRate,
      taxAmount,
      discountAmount: discount,
      totalAmount,
      items: processedItems
    };
  }
}
