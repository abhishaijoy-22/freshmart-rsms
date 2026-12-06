/*
 * 5. Low-stock and expiry alerts
 * Project : FreshMart RSMS (Retail Store Management System)
 * Source  : database.js -> getLowStockProducts(), getExpiringProducts(); app.js -> stockStatus()
 * Purpose : Finds products at or below minimum level, and items expired / expiring within 30 days
 */

// (excerpt: the method below belongs to class RSMSDatabase in database.js)
class RSMSDatabase {
  getLowStockProducts() {
    return this.data.products.filter(p => p.stockQuantity <= p.minimumLevel);
  }

  // Items Expired or Expiring in 30 days
  getExpiringProducts(daysThreshold = 30) {
    const now = new Date();
    const futureLimit = new Date();
    futureLimit.setDate(now.getDate() + daysThreshold);

    return this.data.products.filter(p => {
      if (!p.expiryDate) return false;
      const exp = new Date(p.expiryDate);
      return exp <= futureLimit;
    }).map(p => {
      const exp = new Date(p.expiryDate);
      const isExpired = exp < now;
      const diffTime = exp - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return {
        ...p,
        isExpired: isExpired,
        daysRemaining: diffDays
      };
    });
  }
}

function stockStatus(p) {
  if (p.stockQuantity <= 0) return 'Out of stock';
  if (p.stockQuantity <= p.minimumLevel) return 'Low stock';
  return 'OK';
}

