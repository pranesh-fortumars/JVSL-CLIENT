export const LOYALTY_SAVER_CONFIG = {
  monthlyAnchorThreshold: 500,
  anchorDiscountRate: 0.1,
  maxAnchorDiscount: 50,
  subsequentOrderThreshold: 250,
  subsequentCashbackRate: 0.1,
  standardMonthlyCap: 250,
  superSaverSpendThreshold: 3500,
  superSaverMonthlyCap: 500,
  maxRewardRedemptionPerOrder: 100,
  rewardExpiryDays: 45,
  minFailedDeliveryCharge: 40,
  timezone: 'Asia/Kolkata',
} as const;

export type RewardLotStatus = 'ACTIVE' | 'PARTIALLY_REDEEMED' | 'FULLY_REDEEMED' | 'EXPIRED' | 'REVERSED';

export interface RewardCreditLot {
  id: string;
  sourceOrderId: string;
  originalAmount: number;
  remainingAmount: number;
  creditedAt: string;
  expiresAt: string;
  status: RewardLotStatus;
}

export interface MonthlyLoyaltyState {
  monthly_saver_unlocked: boolean;
  monthly_produce_spend: number;
  monthly_savings_earned: number;
  monthly_cap: number;
  super_saver_unlocked: boolean;
}

export function isProductLoyaltyEligible(category?: string): boolean {
  if (!category) return false;
  const c = category.toLowerCase();
  if (c.includes('milk') || c.includes('dairy') || c.includes('curd') || c.includes('paneer') || c.includes('ghee')) {
    return false;
  }
  return (
    c.includes('veg') ||
    c.includes('fruit') ||
    c.includes('cut') ||
    c.includes('salad') ||
    c.includes('recipe') ||
    c.includes('produce')
  );
}

export function redeemRewardsFIFO(
  lots: RewardCreditLot[],
  eligibleProduceAfterAnchor: number,
  now: Date = new Date()
): { redeemedTotal: number; updatedLots: RewardCreditLot[] } {
  const activeLots = lots
    .filter((l) => l.remainingAmount > 0 && new Date(l.expiresAt) > now && l.status !== 'EXPIRED' && l.status !== 'REVERSED')
    .sort((a, b) => new Date(a.creditedAt).getTime() - new Date(b.creditedAt).getTime());

  const maxRedeemable = Math.min(
    LOYALTY_SAVER_CONFIG.maxRewardRedemptionPerOrder,
    Math.max(0, eligibleProduceAfterAnchor),
    activeLots.reduce((s, l) => s + l.remainingAmount, 0)
  );

  let remainingToRedeem = maxRedeemable;
  const consumedById: Record<string, number> = {};

  for (const lot of activeLots) {
    if (remainingToRedeem <= 0) break;
    const take = Math.min(lot.remainingAmount, remainingToRedeem);
    consumedById[lot.id] = take;
    remainingToRedeem -= take;
  }

  const updatedLots = lots.map((lot) => {
    const taken = consumedById[lot.id] || 0;
    if (taken <= 0) return lot;
    const nextRem = lot.remainingAmount - taken;
    return {
      ...lot,
      remainingAmount: nextRem,
      status: (nextRem === 0 ? 'FULLY_REDEEMED' : 'PARTIALLY_REDEEMED') as RewardLotStatus,
    };
  });

  return { redeemedTotal: maxRedeemable - remainingToRedeem, updatedLots };
}

export function calculateCheckoutLoyalty(params: {
  eligibleProduceSubtotal: number;
  nonEligibleSubtotal: number;
  monthlyState: MonthlyLoyaltyState;
  rewardLots: RewardCreditLot[];
  now?: Date;
}) {
  const { eligibleProduceSubtotal, nonEligibleSubtotal, monthlyState, rewardLots, now = new Date() } = params;

  const isAnchorOrder =
    !monthlyState.monthly_saver_unlocked && eligibleProduceSubtotal >= LOYALTY_SAVER_CONFIG.monthlyAnchorThreshold;

  const anchorDiscount = isAnchorOrder
    ? Math.min(
        Math.round(eligibleProduceSubtotal * LOYALTY_SAVER_CONFIG.anchorDiscountRate),
        LOYALTY_SAVER_CONFIG.maxAnchorDiscount
      )
    : 0;

  const produceAfterAnchor = Math.max(0, eligibleProduceSubtotal - anchorDiscount);

  const canRedeemRewards = eligibleProduceSubtotal >= LOYALTY_SAVER_CONFIG.subsequentOrderThreshold;
  const { redeemedTotal: loyaltyRedemption } = canRedeemRewards
    ? redeemRewardsFIFO(rewardLots, produceAfterAnchor, now)
    : { redeemedTotal: 0 };

  const netPayableProduce = Math.max(0, produceAfterAnchor - loyaltyRedemption);

  const projectedProduceSpend = monthlyState.monthly_produce_spend + netPayableProduce;
  const superSaverUnlocked =
    monthlyState.super_saver_unlocked || projectedProduceSpend >= LOYALTY_SAVER_CONFIG.superSaverSpendThreshold;
  const activeMonthlyCap = superSaverUnlocked
    ? LOYALTY_SAVER_CONFIG.superSaverMonthlyCap
    : LOYALTY_SAVER_CONFIG.standardMonthlyCap;

  const remainingAllowance = Math.max(0, activeMonthlyCap - (monthlyState.monthly_savings_earned + anchorDiscount));

  const qualifiesForCashback =
    monthlyState.monthly_saver_unlocked &&
    !isAnchorOrder &&
    eligibleProduceSubtotal >= LOYALTY_SAVER_CONFIG.subsequentOrderThreshold;

  const expectedCashback = qualifiesForCashback
    ? Math.min(Math.round(netPayableProduce * LOYALTY_SAVER_CONFIG.subsequentCashbackRate), remainingAllowance)
    : 0;

  return {
    eligibleProduceSubtotal,
    nonEligibleSubtotal,
    isAnchorOrder,
    anchorDiscount,
    loyaltyRedemption,
    netPayableProduce,
    expectedCashback,
    superSaverUnlocked,
    activeMonthlyCap,
    remainingAllowance,
  };
}
