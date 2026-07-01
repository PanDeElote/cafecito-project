export function buildTicket(sale) {
  return {
    saleId: sale.saleId,
    timestamp: sale.createdAt,
    storeName: "Cafecito Feliz",

    customer: sale.customer?.name ?? "Walk-in customer",
    contact: sale.customer?.phoneOrEmail ?? "",

    items: sale.items.map((item) => ({
      name: item.productName,
      qty: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
    })),

    subtotal: sale.subtotal,

    discount:
      sale.discountPercent > 0
        ? `${sale.discountPercent}% (-$${sale.discountAmount.toFixed(2)})`
        : "0% (-$0.00)",

    total: sale.total,

    paymentMethod: sale.paymentMethod,
  };
}