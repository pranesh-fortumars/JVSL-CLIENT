import { useState } from 'react';
import { BellOff, BellRing, Shield, Clock, Edit3, CheckSquare, Square, FileText } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

export interface DeliveryPreferenceSnapshot {
  method: string;
  timing: string;
  instructions: string;
}

export function getSavedSurveyDeliverySnapshot(): DeliveryPreferenceSnapshot {
  try {
    const raw = localStorage.getItem('jvlsd_survey_draft');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        method: parsed?.doorstepDropPref || 'Silent bag drop – No bell',
        timing: parsed?.morningSlotPref || '7:00 AM – 8:00 AM',
        instructions: parsed?.info?.notes || '',
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    method: 'Silent bag drop – No bell',
    timing: '7:00 AM – 8:00 AM',
    instructions: '',
  };
}

interface CheckoutDeliveryPreferenceCardProps {
  onConfirmChange?: (confirmed: boolean, snapshot: DeliveryPreferenceSnapshot) => void;
}

export function CheckoutDeliveryPreferenceCard({ onConfirmChange }: CheckoutDeliveryPreferenceCardProps) {
  const [snapshot, setSnapshot] = useState<DeliveryPreferenceSnapshot>(() => getSavedSurveyDeliverySnapshot());
  const [editing, setEditing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [saveToProfile, setSaveToProfile] = useState(true);

  const isSilent = snapshot.method.toLowerCase().includes('silent');
  const isSecurity = snapshot.method.toLowerCase().includes('security');

  const handleUpdateField = (patch: Partial<DeliveryPreferenceSnapshot>) => {
    const next = { ...snapshot, ...patch };
    setSnapshot(next);
    setConfirmed(false);
    onConfirmChange?.(false, next);
  };

  const handleSaveEdit = () => {
    setEditing(false);
    if (saveToProfile) {
      try {
        const raw = localStorage.getItem('jvlsd_survey_draft');
        const parsed = raw ? JSON.parse(raw) : {};
        localStorage.setItem(
          'jvlsd_survey_draft',
          JSON.stringify({
            ...parsed,
            doorstepDropPref: snapshot.method,
            morningSlotPref: snapshot.timing,
            info: { ...(parsed.info || {}), notes: snapshot.instructions },
          })
        );
      } catch {
        // ignore storage errors
      }
    }
  };

  const toggleConfirm = () => {
    const next = !confirmed;
    setConfirmed(next);
    onConfirmChange?.(next, snapshot);
  };

  return (
    <div className="rounded-3xl border-2 border-emerald-300 bg-white p-5 sm:p-6 shadow-lift space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-3">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700">
            YOUR DELIVERY PREFERENCE
          </span>
          <h3 className="font-display text-lg font-extrabold text-[#064E35]">
            Confirmed from Your Survey &amp; Profile
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100 transition-colors"
        >
          <Edit3 className="h-3.5 w-3.5" /> {editing ? 'Cancel Edit' : 'Change / Edit Delivery Preference'}
        </button>
      </div>

      {!editing ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">DELIVERY METHOD</p>
            <p className="font-extrabold text-sm text-[#064E35] flex items-center gap-1.5">
              {isSilent ? (
                <BellOff className="h-4 w-4 text-emerald-700" />
              ) : isSecurity ? (
                <Shield className="h-4 w-4 text-emerald-700" />
              ) : (
                <BellRing className="h-4 w-4 text-emerald-700" />
              )}
              {isSilent
                ? 'Silent Drop – Do Not Ring the Bell'
                : isSecurity
                ? 'Leave with Security'
                : 'Ring Bell / Handover'}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">PREFERRED DELIVERY TIME</p>
            <p className="font-extrabold text-sm text-[#064E35] flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-emerald-700" />
              {snapshot.timing}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-1">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">SPECIAL INSTRUCTIONS</p>
            <p className="font-semibold text-ink-800">
              {snapshot.instructions ? snapshot.instructions : 'No special instructions added'}
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-stone-50 p-4 space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-ink-700 mb-1">Delivery Method</label>
              <select
                value={snapshot.method}
                onChange={(e) => handleUpdateField({ method: e.target.value })}
                className="input w-full text-xs"
              >
                <option value="Silent bag drop – No bell">Silent Drop – Do Not Ring the Bell</option>
                <option value="Ring bell / Direct handover">Ring Bell / Handover</option>
                <option value="Leave with security">Leave with Security</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-ink-700 mb-1">Preferred Delivery Time</label>
              <select
                value={snapshot.timing}
                onChange={(e) => handleUpdateField({ timing: e.target.value })}
                className="input w-full text-xs"
              >
                <option>5:00 AM – 6:00 AM</option>
                <option>6:00 AM – 7:00 AM</option>
                <option>7:00 AM – 8:00 AM</option>
                <option>8:00 AM – 9:00 AM</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-bold text-ink-700 mb-1">Special Delivery Instructions</label>
            <input
              type="text"
              value={snapshot.instructions}
              onChange={(e) => handleUpdateField({ instructions: e.target.value })}
              placeholder="e.g. Keep in green bag outside door, call on arrival..."
              className="input w-full text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label className="inline-flex items-center gap-2 font-semibold text-ink-700 cursor-pointer">
              <input
                type="checkbox"
                checked={saveToProfile}
                onChange={(e) => setSaveToProfile(e.target.checked)}
                className="rounded border-emerald-400 text-emerald-700"
              />
              Save this preference to my profile for future orders
            </label>
            <button
              type="button"
              onClick={handleSaveEdit}
              className="rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-800"
            >
              Apply Changes
            </button>
          </div>
        </div>
      )}

      {/* Pre-payment confirmation */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-4 space-y-2.5">
        <p className="text-xs font-extrabold uppercase tracking-wider text-amber-950">
          IMPORTANT – PLEASE CONFIRM YOUR DELIVERY INSTRUCTIONS
        </p>
        <p className="text-xs text-amber-900 leading-relaxed">
          Your order will be delivered according to the delivery method (<strong>{snapshot.method}</strong>) and preferred timing (<strong>{snapshot.timing}</strong>) selected above. Please review these details before confirming your order.
        </p>
        <button
          type="button"
          onClick={toggleConfirm}
          className="flex items-start gap-2.5 text-left text-xs font-bold text-[#064E35]"
        >
          {confirmed ? (
            <CheckSquare className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
          ) : (
            <Square className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
          )}
          <span>I confirm that my delivery method, preferred delivery time and special instructions are correct.</span>
        </button>
        <div className="pt-1">
          <button
            type="button"
            onClick={() => navigate(PATHS.terms)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 underline hover:text-emerald-950"
          >
            <FileText className="h-3 w-3" /> Read Delivery Preferences, Timing &amp; Handover Rules in Terms &amp; Conditions
          </button>
        </div>
      </div>
    </div>
  );
}
