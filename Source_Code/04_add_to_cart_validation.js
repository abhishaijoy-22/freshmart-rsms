/*
 * 4. Add to cart with stock validation
 * Project : FreshMart RSMS (Retail Store Management System)
 * Source  : app.js -> addToCart()
 * Purpose : Blocks out-of-stock items and quantities above available stock at the billing counter
 */

function addToCart(productId) {
  const product = window.rsmsDB.getProductById(productId);
  if (!product) return;

  // Check if product is already out of stock
  if (product.stockQuantity <= 0) {
    showToast(`Cannot add "${product.name}": Product is OUT OF STOCK.`, "error");
    return;
  }

  const existingItem = state.pos.cart.find(item => item.productId === productId);
  const currentQtyInCart = existingItem ? existingItem.quantity : 0;

  // Stock check: requested quantity cannot exceed available stock
  if (currentQtyInCart + 1 > product.stockQuantity) {
    showToast(`Stock warning: Only ${product.stockQuantity} unit(s) of "${product.name}" available in store.`, "warning");
    return;
  }

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.pos.cart.push({
      productId: product.productId,
      productName: product.name,
      price: product.price,
      costPrice: product.costPrice,
      quantity: 1
    });
  }

  updateCartUI();
  showToast(`Added "${product.name}" to bill`, "success");
}
