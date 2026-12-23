import { BellOff, BellRing, ShieldAlert, Milk, ShoppingBag, CheckCircle2, AlertTriangle, ShieldCheck, Leaf, Lock } from 'lucide-react';
import { PolicyTooltip } from '@/components/PolicyTooltip';

export type DeliveryMethodPref = 'Silent bag drop – No bell' | 'Ring bell / Direct handover' | 'Leave with security' | string;

interface DeliveryInstructionsAndRefundCardProps {
  deliveryMethod?: DeliveryMethodPref;
  dairyQtyLabel?: string;
  compact?: boolean;
}

export function getSavedSurveyDeliveryMethod(): DeliveryMethodPref {
  try {
    const raw = localStorage.getItem('jvlsd_survey_draft');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.doorstepDropPref) return parsed.doorstepDropPref;
    }
  } catch {
    // ignore storage errors
  }
  return 'Silent bag drop – No bell';
}

export function DeliveryInstructionsAndRefundCard({
  deliveryMethod,
  dairyQtyLabel,
  compact = false,
}: DeliveryInstructionsAndRefundCardProps) {
  const method = deliveryMethod || getSavedSurveyDeliveryMethod();
  const isSilent = method.toLowerCase().includes('silent');
  const isSecurity = method.toLowerCase().includes('security');

  if (compact) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-[#FAF8F2] p-4 space-y-3 text-xs">
        <div className="flex items-start gap-2.5">
          {isSilent ? (
            <BellOff className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
          ) : (
            <BellRing className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
          )}
          <div>
            <p className="font-extrabold text-[#064E35]">
              {isSilent
                ? 'Your Delivery Preference: Silent Drop (No Bell)'
                : isSecurity
                ? 'Your Delivery Preference: Leave with Security'
                : 'Your Delivery Preference: Doorstep Handover'}
            </p>
            <p className="mt-0.5 text-ink-700 leading-relaxed">
              {isSilent
                ? 'Our delivery partner will not ring your doorbell and will place your order at your doorstep or designated bag. Please collect promptly and protect from pets & weather.'
                : isSecurity
                ? 'Our delivery partner will hand over your order at the security gate as instructed.'
                : 'Our delivery partner will ring your doorbell and hand over your order at your doorstep.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-emerald-100">
          <div className="flex items-center gap-2 text-[11px] text-ink-700">
            <Milk className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span>
              <strong>Dairy Container:</strong>{' '}
              {dairyQtyLabel ? `Keep ${dairyQtyLabel} clean container ready` : 'Keep clean, suitable container ready'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-ink-700">
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span>
              <strong>Produce Bag:</strong> Keep clean, spacious collection bag ready
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 text-[11px] text-amber-950 flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
          <span>
            <strong>Pet Safety &amp; Refund Care:</strong> Damage caused by pets, weather, or external factors after successful delivery is not eligible for a refund.
          </span>
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-emerald-200/90 bg-[#FAF8F2] p-6 sm:p-8 shadow-soft space-y-6">
      <div className="border-b border-emerald-100 pb-4">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
          JVLSD-FD · Delivery Care &amp; Policy
        </span>
        <h3 className="mt-1 font-display text-2xl font-extrabold text-[#064E35]">
          Delivery &amp; Collection Instructions
        </h3>
      </div>

      {/* Delivery Method Card */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-2">
        <div className="flex items-center gap-2.5">
          {isSilent ? (
            <BellOff className="h-5 w-5 text-emerald-700" />
          ) : (
            <BellRing className="h-5 w-5 text-emerald-700" />
          )}
          <h4 className="font-bold text-base text-[#064E35] flex items-center gap-1.5">
            {isSilent
              ? 'Your Delivery Preference: Silent Drop'
              : isSecurity
              ? 'Your Delivery Preference: Leave with Security'
              : 'Your Delivery Preference: Doorstep Handover'}
            <PolicyTooltip topic={isSilent ? 'silentDrop' : 'doorstepHandover'} />
          </h4>
        </div>
        <p className="text-sm text-ink-700 leading-relaxed">
          {isSilent
            ? 'As requested, our delivery partner will not ring your doorbell. Your order will be placed carefully at your doorstep or in your designated delivery bag kept outside. Please collect your order promptly and keep it safe from pets, weather and other external damage.'
            : isSecurity
            ? 'As requested, our delivery partner will hand over your order at your society/building security desk.'
            : 'Our delivery partner will ring your doorbell and hand over your order at your doorstep. Please ensure someone is available to receive and collect the products.'}
        </p>
      </div>

      {/* Customer Preparation: Dairy Containers & Produce Bags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#064E35] font-bold text-sm">
            <Milk className="h-4 w-4 text-emerald-700" /> Keep Your Dairy Containers Ready
          </div>
          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
            To help us deliver your dairy requirements conveniently and responsibly, please keep a clean, suitable container ready according to the quantity ordered (e.g., 500 ml, 1 L, 2 L, or 3 L).
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 text-[#064E35] font-bold text-sm">
            <ShoppingBag className="h-4 w-4 text-emerald-700" /> Keep Your Produce Collection Bag Ready
          </div>
          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
            Please keep a clean, spacious and suitable vegetable/fruit collection bag ready according to your selected order quantity, placed accessibly for Silent Drop orders.
          </p>
        </div>
      </div>

      {/* Pet Safety & Prompt Collection */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 space-y-2">
        <div className="flex items-center gap-2 font-bold text-sm text-amber-950">
          <AlertTriangle className="h-4 w-4 text-amber-700" /> Please Collect Your Order Promptly · Pet Safety Notice
        </div>
        <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
          Once an order has been successfully delivered to the designated doorstep or delivery bag, the customer is responsible for collecting and safeguarding the products. Damage caused by pets, weather, insects or other external factors after successful delivery is not eligible for a refund or replacement.
        </p>
      </div>

      {/* Refunds, Replacements & Delivery Care */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-4">
        <div className="flex items-center gap-2 font-bold text-base text-[#064E35]">
          <ShieldCheck className="h-5 w-5 text-emerald-700" /> Refunds, Replacements &amp; Delivery Care
          <PolicyTooltip topic="refundPolicy" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <p className="font-bold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" /> Eligible for Refund / Replacement
            </p>
            <ul className="list-disc pl-5 space-y-1 text-ink-700">
              <li>Product damaged or spoiled before or at delivery.</li>
              <li>Wrong product supplied or ordered item missing.</li>
              <li>Delivered quantity does not match confirmed order.</li>
            </ul>
          </div>
          <div className="space-y-1.5">
            <p className="font-bold text-amber-800 flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4" /> Not Eligible
            </p>
            <ul className="list-disc pl-5 space-y-1 text-ink-700">
              <li>Damage caused by pets or external factors after delivery.</li>
              <li>Products left uncollected for an extended period.</li>
              <li>Improper storage or mishandling after receipt.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Eco-Friendly Packaging & Locked-Door SOP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-emerald-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-[#064E35]">
            <Leaf className="h-4 w-4 text-emerald-700" /> Freshness Delivered with Care · No Additional Charge for Packing Materials
            <PolicyTooltip topic="noPackagingCharge" />
          </div>
          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
            Your order is packed with care using suitable eco-friendly, biodegradable and reusable packaging materials, including appropriate cool bags. <strong>No separate additional packing-material charge will be collected.</strong>
          </p>
          <p className="text-xs font-extrabold text-emerald-800 pt-1">
            Delivered as Promised &amp; Expected.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-white p-5 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-950">
            <Lock className="h-4 w-4 text-amber-700" /> Locked Door / Unavailable SOP
            <PolicyTooltip topic="lockedDoor" />
          </div>
          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
            If the door is locked and safe placement is unavailable, our partner places a <strong>JVLSD-FD Delivery Attempted</strong> sticker, captures timestamped photo proof, and returns goods to our dispatch office.
          </p>
        </div>
      </div>
    </section>
  );
}
