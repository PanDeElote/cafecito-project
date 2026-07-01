export function getDiscountPercent(purchasesCount = 0) {
  if (purchasesCount >= 8) {return 15;}

  if (purchasesCount >= 4) { return 10;}

  if (purchasesCount >= 1) { return 5;}

  return 0;
}

export function calculateDiscount( subtotal, purchasesCount = 0){
  const discountPercent = getDiscountPercent(purchasesCount);

  const discountAmount =Number((subtotal * (discountPercent/100)).toFixed(2));

  const total = Number((subtotal - discountAmount).toFixed(2));

  return {
    discountPercent,
    discountAmount,
    total,
  };
}