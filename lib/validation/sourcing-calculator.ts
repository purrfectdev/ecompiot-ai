// lib/validation/sourcing-calculator.ts
export type SourcingInput = {
  productPrice: number; // 建议售价（如 29.99）
  productCost: number; // 供应商单价（如 12.8）
  shippingCost: number; // 单件物流成本
  packagingCost: number; // 包装成本
  platformFeeRate: number; // 平台费率（0.1 = 10%）
  adCostPerOrder: number; // 单订单广告成本（CPA）
};

export type SourcingResult = {
  totalCost: number;
  platformFee: number;
  grossProfit: number;
  grossMargin: number; // %
  breakEvenCPA: number;
  isHealthy: boolean;
};

export function calculateSourcing(input: SourcingInput): SourcingResult {
  const {
    productPrice,
    productCost,
    shippingCost,
    packagingCost,
    platformFeeRate,
    adCostPerOrder,
  } = input;

  const totalCost = productCost + shippingCost + packagingCost;

  const platformFee = productPrice * platformFeeRate;

  const grossProfit = productPrice - totalCost - platformFee - adCostPerOrder;

  const grossMargin = (grossProfit / productPrice) * 100;

  const breakEvenCPA = productPrice - totalCost - platformFee;

  const isHealthy = grossMargin >= 30;

  return {
    totalCost,
    platformFee,
    grossProfit,
    grossMargin,
    breakEvenCPA,
    isHealthy,
  };
}
