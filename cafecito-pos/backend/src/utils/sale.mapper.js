import { mapDocument } from "./mapDocument.js";

export function mapSale(sale) {
  const obj = mapDocument(sale);

  return {
    ...obj,
    customer: obj.customerSnapshot,
    items: obj.items.map((item) => ({
      productId: item.productId?.toString(),
      productName: item.productNameSnapshot,
      quantity: item.quantity,
      unitPrice: item.unitPriceSnapshot,
      lineTotal: item.lineTotal,
    })),
  };
}