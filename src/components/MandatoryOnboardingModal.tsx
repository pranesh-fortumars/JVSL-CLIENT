import { useState } from 'react';
import {
  MapPin,
  CheckCircle2,
  AlertCircle,
  Phone,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Navigation,
  Truck,
  Sparkles,
  X,
} from 'lucide-react';
import { checkDeliveryEligibility, type DeliveryEligibilityResult } from '@/lib/serviceability';
import {
  ADDRESS_LABELS,
  ADDRESS_LIMITS,
  sanitizeAddressInput,
  toUpperAddress,
  validateAddressField,
  type AddressLabel,
} from '@/lib/addressValidation';
import { navigate, PATHS } from '@/lib/router';

export const ONBOARDING_STORAGE_KEY = 'jvlsd_onboarding_v1';

export interface OnboardingRecord {
  completed: boolean;
  pincode: string;
  eligibility: DeliveryEligibilityResult;
  address: {
    label: AddressLabel;
    houseFlat: string;
    blockWing: string;
    floor: string;
    societyBldg: string;
    streetRoad: string;
    landmark: string;
    locality: string;
    town: string;
    city: string;
    taluka: string;
    district: string;
    state: string;
    country: string;
    lat?: number;
    lng?: number;
  };
  mobile: string;
  otpVerified: boolean;
  completedAt: string;
}

export function getSavedOnboardingRecord(): OnboardingRecord | null {
  try {
    const raw = localStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingRecord;
  } catch {
    return null;
  }
}

interface MandatoryOnboardingModalProps {
  onComplete: (record: OnboardingRecord) => void;
  onDismiss?: () => void;
}

export function MandatoryOnboardingModal({ onComplete, onDismiss }: MandatoryOnboardingModalProps) {
  const saved = getSavedOnboardingRecord();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: PIN Code
  const [pincode, setPincode] = useState(saved?.pincode ?? '');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    saved?.address?.lat && saved?.address?.lng
      ? { lat: saved.address.lat, lng: saved.address.lng }
      : null
  );
  const [eligibility, setEligibility] = useState<DeliveryEligibilityResult | null>(saved?.eligibility ?? null);
  const [pinError, setPinError] = useState<string | null>(null);

  // Step 2: Detailed Address (restored from saved record & always uppercase)
  const [addrLabel, setAddrLabel] = useState<AddressLabel>(saved?.address?.label ?? 'Home');
  const [houseFlat, setHouseFlat] = useState(toUpperAddress(saved?.address?.houseFlat ?? ''));
  const [blockWing, setBlockWing] = useState(toUpperAddress(saved?.address?.blockWing ?? ''));
  const [floor, setFloor] = useState(toUpperAddress(saved?.address?.floor ?? ''));
  const [societyBldg, setSocietyBldg] = useState(toUpperAddress(saved?.address?.societyBldg ?? ''));
  const [streetRoad, setStreetRoad] = useState(toUpperAddress(saved?.address?.streetRoad ?? ''));
  const [landmark, setLandmark] = useState(toUpperAddress(saved?.address?.landmark ?? ''));
  const [locality, setLocality] = useState(toUpperAddress(saved?.address?.locality ?? ''));
  const [city, setCity] = useState(toUpperAddress(saved?.address?.city ?? 'AHMEDABAD'));
  const [stateName, setStateName] = useState(toUpperAddress(saved?.address?.state ?? 'GUJARAT'));
  const [addrErrors, setAddrErrors] = useState<Record<string, string>>({});
  const [geoStatus, setGeoStatus] = useState<string | null>(null);

  // Step 3: Mobile OTP
  const [mobile, setMobile] = useState(saved?.mobile ?? '');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);

  const handleCheckPin = () => {
    const res = checkDeliveryEligibility(pincode, coords);
    if (!res.isValidFormat) {
      setPinError(res.statusMessage);
      setEligibility(null);
      return;
    }
    setPinError(null);
    setEligibility(res);
    if (res.geo) {
      setLocality(res.geo.locality || '');
      setCity(res.geo.city || 'Ahmedabad');
      setStateName(res.geo.state || 'Gujarat');
    }
  };

  const handleCaptureGeo = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported by your browser.');
      return;
    }
    setGeoStatus('Capturing location...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(nextCoords);
        setGeoStatus(`Pin captured (${nextCoords.lat.toFixed(4)}, ${nextCoords.lng.toFixed(4)})`);
        if (pincode.trim().length === 6) {
          setEligibility(checkDeliveryEligibility(pincode, nextCoords));
        }
      },
      () => {
        setGeoStatus('Location permission denied. You can still enter your address manually.');
      }
    );
  };

  const handleValidateAddressAndNext = () => {
    const errors: Record<string, string> = {};
    const e1 = validateAddressField(houseFlat, ADDRESS_LIMITS.flat_or_house);
    if (e1) errors.houseFlat = e1;
    const e2 = validateAddressField(blockWing, ADDRESS_LIMITS.block_or_wing);
    if (e2) errors.blockWing = e2;
    const e3 = validateAddressField(floor, ADDRESS_LIMITS.floor_no);
    if (e3) errors.floor = e3;
    const e4 = validateAddressField(societyBldg, ADDRESS_LIMITS.society_or_bldg);
    if (e4) errors.societyBldg = e4;
    const e5 = validateAddressField(streetRoad, ADDRESS_LIMITS.street_road);
    if (e5) errors.streetRoad = e5;

    setAddrErrors(errors);
    if (Object.keys(errors).length === 0) {
      setStep(3);
    }
  };

  const handleSendOtp = () => {
    const clean = mobile.replace(/\D/g, '');
    if (clean.length !== 10) {
      setOtpError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setOtpError(null);
    setOtpSent(true);
  };

  const handleVerifyAndComplete = (goToSurvey: boolean) => {
    if (otpCode.trim().length < 4) {
      setOtpError('Please enter the 4-6 digit OTP sent to your mobile.');
      return;
    }
    if (!eligibility) return;

    const record: OnboardingRecord = {
      completed: true,
      pincode: eligibility.pincode,
      eligibility,
      address: {
        label: addrLabel,
        houseFlat: toUpperAddress(houseFlat.trim()),
        blockWing: toUpperAddress(blockWing.trim()),
        floor: toUpperAddress(floor.trim()),
        societyBldg: toUpperAddress(societyBldg.trim()),
        streetRoad: toUpperAddress(streetRoad.trim()),
        landmark: toUpperAddress(landmark.trim()),
        locality: toUpperAddress(locality.trim()),
        town: toUpperAddress(eligibility.geo?.town || city),
        city: toUpperAddress(city.trim()),
        taluka: toUpperAddress(eligibility.geo?.taluka || ''),
        district: toUpperAddress(eligibility.geo?.district || city),
        state: toUpperAddress(stateName.trim()),
        country: toUpperAddress(eligibility.geo?.country || 'INDIA'),
        lat: coords?.lat,
        lng: coords?.lng,
      },
      mobile: mobile.replace(/\D/g, ''),
      otpVerified: true,
      completedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // ignore storage quota errors
    }

    onComplete(record);
    if (goToSurvey) {
      navigate(PATHS.survey);
    }
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl border border-emerald-200 bg-white p-5 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
              JVLSD-FD · Step {step} of 3
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink-950">
              {step === 1 && 'Check Your PIN Code'}
              {step === 2 && 'Enter Your Delivery Address'}
              {step === 3 && 'Verify Mobile Number (OTP)'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {[1, 2, 3].map((s) => (
                <span
                  key={s}
                  className={`h-2.5 w-8 rounded-full transition-colors ${
                    s <= step ? 'bg-emerald-600' : 'bg-emerald-100'
                  }`}
                />
              ))}
            </div>
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Close onboarding"
                title="Close (required before placing an order)"
                className="rounded-full p-1.5 text-ink-500 hover:bg-emerald-50 hover:text-ink-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* STEP 1: PIN CODE */}
        {step === 1 && (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-ink-700">
              Enter your 6-digit PIN code to check regular Ahmedabad delivery &amp; 5 km free-delivery / Porter eligibility.
              <strong> Everyone can participate in our survey regardless of location.</strong>
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 380052"
                className="flex-1 rounded-xl border border-emerald-200 px-4 py-3 text-base font-bold text-ink-950 focus:border-emerald-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCheckPin}
                className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-extrabold text-white hover:bg-emerald-800 transition-colors"
              >
                Check
              </button>
            </div>

            {pinError && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {pinError}
              </div>
            )}

            {eligibility && (
              <div
                className={`rounded-2xl border p-4 text-sm ${
                  eligibility.isAhmedabadRegular
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                    : eligibility.isPorterEligible
                    ? 'border-amber-300 bg-amber-50 text-amber-950'
                    : 'border-sky-200 bg-sky-50 text-sky-950'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {eligibility.isAhmedabadRegular ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                  ) : eligibility.isPorterEligible ? (
                    <Truck className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                  ) : (
                    <MapPin className="h-5 w-5 shrink-0 text-sky-600 mt-0.5" />
                  )}
                  <p className="font-semibold leading-relaxed">{eligibility.statusMessage}</p>
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                disabled={!eligibility}
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-extrabold text-white shadow-md disabled:opacity-40 hover:bg-emerald-800 transition-colors"
              >
                Continue to Address <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DETAILED ADDRESS */}
        {step === 2 && (
          <div className="mt-5 space-y-3.5 max-h-[65vh] overflow-y-auto pr-1">
            <div className="flex flex-wrap gap-1.5">
              {ADDRESS_LABELS.map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setAddrLabel(lbl)}
                  className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                    addrLabel === lbl
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  Flat / House / Door No. * ({houseFlat.length}/{ADDRESS_LIMITS.flat_or_house.max})
                </label>
                <input
                  type="text"
                  maxLength={ADDRESS_LIMITS.flat_or_house.max}
                  value={houseFlat}
                  onChange={(e) => setHouseFlat(sanitizeAddressInput(e.target.value))}
                  placeholder="e.g. A-302"
                  className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm"
                />
                {addrErrors.houseFlat && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{addrErrors.houseFlat}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  Block / Tower / Wing ({blockWing.length}/{ADDRESS_LIMITS.block_or_wing.max})
                </label>
                <input
                  type="text"
                  maxLength={ADDRESS_LIMITS.block_or_wing.max}
                  value={blockWing}
                  onChange={(e) => setBlockWing(sanitizeAddressInput(e.target.value))}
                  placeholder="e.g. Tower B"
                  className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm"
                />
                {addrErrors.blockWing && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{addrErrors.blockWing}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  Floor ({floor.length}/{ADDRESS_LIMITS.floor_no.max})
                </label>
                <input
                  type="text"
                  maxLength={ADDRESS_LIMITS.floor_no.max}
                  value={floor}
                  onChange={(e) => setFloor(sanitizeAddressInput(e.target.value))}
                  placeholder="e.g. 3rd Floor"
                  className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  Society / Apartment / Building * ({societyBldg.length}/{ADDRESS_LIMITS.society_or_bldg.max})
                </label>
                <input
                  type="text"
                  maxLength={ADDRESS_LIMITS.society_or_bldg.max}
                  value={societyBldg}
                  onChange={(e) => setSocietyBldg(sanitizeAddressInput(e.target.value))}
                  placeholder="e.g. Shantiniketan Residency"
                  className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm"
                />
                {addrErrors.societyBldg && (
                  <p className="mt-1 text-[11px] font-semibold text-rose-600">{addrErrors.societyBldg}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">
                Street / Road / Landmark * ({streetRoad.length}/{ADDRESS_LIMITS.street_road.max})
              </label>
              <input
                type="text"
                maxLength={ADDRESS_LIMITS.street_road.max}
                value={streetRoad}
                onChange={(e) => setStreetRoad(sanitizeAddressInput(e.target.value))}
                placeholder="e.g. Near Gurukul Road"
                className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm"
              />
              {addrErrors.streetRoad && (
                <p className="mt-1 text-[11px] font-semibold text-rose-600">{addrErrors.streetRoad}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-emerald-50/70 p-3 text-xs">
              <div>
                <span className="text-ink-500 block">Locality</span>
                <span className="font-bold text-ink-900">{locality || 'Auto-detected'}</span>
              </div>
              <div>
                <span className="text-ink-500 block">City</span>
                <span className="font-bold text-ink-900">{city || '—'}</span>
              </div>
              <div>
                <span className="text-ink-500 block">PIN / State</span>
                <span className="font-bold text-ink-900">{pincode} · {stateName || 'IN'}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCaptureGeo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50"
              >
                <Navigation className="h-3.5 w-3.5" /> Capture Google Geo-Pin
              </button>
              {geoStatus && <span className="text-[11px] text-emerald-700 font-semibold">{geoStatus}</span>}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-600 hover:text-ink-900"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                type="button"
                onClick={handleValidateAddressAndNext}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-2.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-800"
              >
                Continue to Mobile OTP <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: MOBILE OTP */}
        {step === 3 && (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-ink-700">
              Verify your mobile number with OTP (password optional) to save your address and access the kitchen survey.
            </p>

            <div className="flex gap-2">
              <div className="flex items-center rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-sm font-bold text-emerald-900">
                +91
              </div>
              <input
                type="tel"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit mobile number"
                className="flex-1 rounded-xl border border-emerald-200 px-4 py-3 text-base font-bold text-ink-950 focus:border-emerald-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSendOtp}
                className="rounded-xl bg-emerald-700 px-4 py-3 text-xs sm:text-sm font-extrabold text-white hover:bg-emerald-800"
              >
                {otpSent ? 'Resend OTP' : 'Send OTP'}
              </button>
            </div>

            {otpSent && (
              <div className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
                <label className="block text-xs font-bold text-emerald-900">
                  Enter OTP (auto-fills on supported devices)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter OTP"
                  className="w-full rounded-xl border border-emerald-300 bg-white px-4 py-2.5 text-center text-lg font-extrabold tracking-widest text-ink-950"
                />
              </div>
            )}

            {otpError && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {otpError}
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-600 hover:text-ink-900"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={!otpSent}
                  onClick={() => handleVerifyAndComplete(false)}
                  className="rounded-full border border-emerald-300 px-5 py-2.5 text-xs sm:text-sm font-bold text-emerald-900 disabled:opacity-40 hover:bg-emerald-50"
                >
                  Verify &amp; Enter Site
                </button>
                <button
                  type="button"
                  disabled={!otpSent}
                  onClick={() => handleVerifyAndComplete(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-md disabled:opacity-40 hover:bg-emerald-800"
                >
                  <Sparkles className="h-4 w-4" /> Help Us Plan Your Kitchen – Complete Survey
                </button>
              </div>
            </div>
          </div>
        )}
        {onDismiss && (
          <div className="mt-4 border-t border-emerald-100 pt-3 text-center">
            <button
              type="button"
              onClick={() => {
                try {
                  sessionStorage.setItem('jvlsd_guest_mode', '1');
                } catch {
                  // ignore storage errors
                }
                onDismiss();
              }}
              className="text-xs font-bold text-emerald-700 underline hover:text-emerald-950"
            >
              Continue as Guest (Browse Catalogue) →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
