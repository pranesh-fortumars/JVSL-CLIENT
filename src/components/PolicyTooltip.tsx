import { useState } from 'react';
import { Info } from 'lucide-react';

export const POLICY_TOOLTIPS = {
  pincodeCoverage: 'Regular JVLSD-FD delivery operates in selected Ahmedabad PIN codes. Survey access is open everywhere.',
  fiveKmRadius: 'Delivery distance is measured from our Ahmedabad dispatch hub to your saved address coordinates.',
  freeDelivery: 'Free delivery up to 5 km on your ₹500+ monthly anchor order and subsequent ₹250+ produce orders.',
  monthlyAnchor: 'A single qualifying fresh vegetable & fruit order of ₹500+ each calendar month activates your 10% loyalty discount.',
  subsequentOrder: 'After completing the ₹500 monthly anchor, subsequent produce orders of ₹250+ qualify for 10% off.',
  loyaltyDiscount: 'Flat 10% instant checkout discount on eligible fresh vegetables & fruits (excludes delivery fees).',
  monthlyCap: 'Maximum ₹100 total loyalty discount can be redeemed per calendar month.',
  loyaltyPoints: 'Earned loyalty points carry forward across months; ₹300+ balance & ₹100 cashback unlock are configurable.',
  walletTopups: '₹1,000 initial recharge, plus optional ₹200 / ₹500 / ₹1,000 top-ups. Customer-funded wallet balances never expire.',
  beyondFiveKm: 'Orders beyond 5 km are welcome! Actual Porter delivery charges apply, subject to Porter availability.',
  quickPerishable: 'Items sensitive to longer transit beyond 5 km require your acknowledgment before checkout.',
  silentDrop: 'No doorbell! Your order is placed carefully at your doorstep or designated delivery bag.',
  doorstepHandover: 'Our delivery partner rings your bell and hands over the order directly at your doorstep.',
  deliveryCharges: 'Free within 5 km on qualifying orders; otherwise actual Porter charges apply without double charging.',
  refundPolicy: 'Pre-delivery damage, spoilage, missing or wrong items are covered. Post-delivery pet/weather damage is excluded.',
  dairyContainers: 'Keep a clean, suitable steel or food-grade container ready matching your ordered milk/dairy quantity.',
  produceBags: 'Keep a clean, spacious reusable produce bag ready at your doorstep for Silent Drop orders.',
  lockedDoor: 'If locked/unavailable, a Door Locked sticker is placed with timestamped photo proof and goods return to office.',
  rainSurge: 'A temporary surcharge may apply during heavy rainfall, shown transparently before order confirmation.',
  noPackagingCharge: 'Eco-friendly, biodegradable & reusable bags (with cool bags) are included at ₹0 extra charge.',
  upiZeroCharge: 'Eligible Standard Bank-to-Bank UPI payments carry ₹0 convenience charge.',
  platformFee: 'Any applicable platform fee is shown as a separate line item before payment confirmation (₹0 if not applicable).',
} as const;

export type PolicyTooltipKey = keyof typeof POLICY_TOOLTIPS;

interface PolicyTooltipProps {
  topic: PolicyTooltipKey;
  label?: string;
}

export function PolicyTooltip({ topic, label }: PolicyTooltipProps) {
  const [open, setOpen] = useState(false);
  const text = POLICY_TOOLTIPS[topic];

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label={label || `Info about ${topic}`}
        className="inline-flex items-center justify-center rounded-full p-0.5 text-emerald-700 hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-1.5 w-56 -translate-x-1/2 rounded-xl border border-emerald-200 bg-white p-2.5 text-[11px] font-medium leading-snug text-ink-800 shadow-lg"
        >
          {text}
        </span>
      )}
    </span>
  );
}
