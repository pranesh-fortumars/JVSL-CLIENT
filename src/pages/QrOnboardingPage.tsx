import { useState, useMemo } from 'react';
import {
  QrCode,
  Sparkles,
  MapPin,
  Smartphone,
  Home,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Percent,
  Wallet,
  Clock,
  Truck,
  AlertCircle,
  Download,
  Printer,
  ChevronRight,
} from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

// Ahmedabad Hub mapping
const SERVICEABLE_PINS: Record<string, { area: string; tier: string; fee: string; eta: string; digipin: string }> = {
  '380009': { area: 'NAVRANGPURA / LAKUDI / STADIUM', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-NAV-009' },
  '380014': { area: 'USMANPURA / ASHRAM ROAD', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-USM-014' },
  '380013': { area: 'VADAJ / SUBHASH BRIDGE', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-VDJ-013' },
  '380006': { area: 'ELLISBRIDGE / PALDI', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-ELL-006' },
  '380015': { area: 'AMBAWADI / POLYTECHNIC / SATELLITE', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-AMB-015' },
  '380052': { area: 'MEMNAGAR / GURUKUL ROAD', tier: '3–10 km Zone', fee: '₹75 (Perishables only)', eta: '8:00–9:00 AM', digipin: 'GJ-380-MEM-052' },
  '380054': { area: 'THALTEJ / DRIVE-IN ROAD', tier: '3–10 km Zone', fee: '₹75 (Perishables only)', eta: '8:00–9:00 AM', digipin: 'GJ-380-THA-054' },
  '380051': { area: 'BODAKDEV / S.G. HIGHWAY', tier: '3–10 km Zone', fee: '₹75 (Perishables only)', eta: '8:00–9:00 AM', digipin: 'GJ-380-BDK-051' },
  '380018': { area: 'SARASPUR / GOMTIPUR', tier: '3–10 km Zone', fee: '₹75 (Perishables only)', eta: '8:00–9:00 AM', digipin: 'GJ-380-SAR-018' },
  '380001': { area: 'OLD CITY / RELIEF ROAD', tier: '0–3 km Zone', fee: '₹0 (Free)', eta: '8:00–9:00 AM', digipin: 'GJ-380-CTY-001' },
};

export function QrOnboardingPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [pincode, setPincode] = useState('');
  const [mobile, setMobile] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [addressDetails, setAddressDetails] = useState({
    township: '',
    society: '',
    block: '',
    tower: '',
    wing: '',
    floor: '',
    unit: '',
  });
  const [otpSent, setOtpSent] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showExitTerms, setShowExitTerms] = useState(false);
  const [activeMascotIndex, setActiveMascotIndex] = useState(0);

  const MASCOT_OPTIONS = [
    {
      id: 'pure_can',
      name: 'Pure Can Mascot',
      subtitle: 'Cruelty-Free Dairy & Fresh Harvest Friend',
      image: '/jvlsd-mascot-pure-can-hero.jpg',
      catchphrase: 'Scan me to get fresh milk & veggies delivered at 20% off!',
      bubbleColor: 'from-amber-600 to-amber-700',
    },
    {
      id: 'captain_fresh',
      name: 'Captain Fresh Hero',
      subtitle: 'Doorstep Morning 8–9 AM Delivery Hero',
      image: '/jvlsd-mascot-captain-hero.jpg',
      catchphrase: 'Speeding fresh farm harvest to your doorstep in eco-bags!',
      bubbleColor: 'from-emerald-700 to-teal-800',
    },
    {
      id: 'gau_mata_leaf',
      name: 'Gau-Mata & Vegreenman',
      subtitle: 'Pure A2 Milk & Fresh Produce Guardians',
      image: '/jvlsd-mascot-cow-fresh.jpg',
      catchphrase: 'Pre-order tonight, harvested fresh by dawn at 20% off!',
      bubbleColor: 'from-emerald-800 to-emerald-950',
    },
  ];

  const currentMascot = MASCOT_OPTIONS[activeMascotIndex];

  const matchedPin = useMemo(() => {
    if (pincode.length === 6 && SERVICEABLE_PINS[pincode]) {
      return SERVICEABLE_PINS[pincode];
    }
    return null;
  }, [pincode]);

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.length !== 6 || !/^\d{6}$/.test(pincode)) {
      setErrorMsg('Please enter a valid 6-digit postal PIN code.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleMobileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMobile = mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    setStep(3);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name in capital letters.');
      return;
    }
    if (!addressDetails.society.trim() || !addressDetails.unit.trim()) {
      setErrorMsg('Please provide society/building name and flat/unit number.');
      return;
    }

    const structuredAddress = [
      addressDetails.unit ? `UNIT: ${addressDetails.unit}` : '',
      addressDetails.floor && addressDetails.floor !== 'NA' ? addressDetails.floor : '',
      addressDetails.wing && addressDetails.wing !== 'NA' ? addressDetails.wing : '',
      addressDetails.tower && addressDetails.tower !== 'NA' ? addressDetails.tower : '',
      addressDetails.block && addressDetails.block !== 'NA' ? addressDetails.block : '',
      addressDetails.society,
      addressDetails.township && addressDetails.township !== 'NA' ? addressDetails.township : '',
      matchedPin?.area || 'AHMEDABAD',
      'GUJARAT',
      pincode,
    ]
      .filter(Boolean)
      .join(', ')
      .toUpperCase();

    // Auto-save checkout draft and activate 20% promotional coupon for 1st order
    const draft = {
      customer_name: customerName.toUpperCase(),
      first_name: customerName.split(' ')[0]?.toUpperCase() || '',
      last_name: customerName.split(' ').slice(1).join(' ')?.toUpperCase() || '',
      mobile: mobile.replace(/\D/g, ''),
      telephone: mobile.replace(/\D/g, ''),
      pincode,
      digipin: matchedPin?.digipin || '',
      area: matchedPin?.area || '',
      city: 'AHMEDABAD',
      state: 'GUJARAT',
      street_address: structuredAddress,
      address: structuredAddress,
      applied_qr_promo: 'SAVE20_FIRST_ORDER',
    };

    localStorage.setItem('jvlsd_checkout_draft', JSON.stringify(draft));
    localStorage.setItem('jvlsd_active_promo_20', 'true');
    localStorage.setItem('jvlsd_user_onboarded_via_qr', 'true');

    navigate(PATHS.order);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 via-emerald-50/20 to-white py-8 sm:py-12">
      <div className="container-page max-w-6xl">
        {/* Main Grid: Onboarding Card on Left + Free-Standing Mascot Cutout in Empty Side Space on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column (8 cols): Onboarding Card & 3-Step Flow */}
          <div className="lg:col-span-8 overflow-hidden rounded-3xl border border-emerald-400 bg-white shadow-lift">
            {/* Header Banner without internal cramming */}
            <div className="relative bg-gradient-to-br from-[#062616] via-[#0b3d24] to-[#041a0f] p-6 sm:p-10 text-white overflow-hidden">
              <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold-400/20 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-gold-300 border border-gold-400/50 shadow-soft">
                  <Sparkles className="h-4 w-4 text-gold-400 animate-pulse" /> Welcome Standee &amp; Crossroad QR Scan
                </span>

                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug !text-white drop-shadow-md">
                  SCAN. ORDER.{' '}
                  <span className="bg-gradient-to-r from-gold-300 via-amber-200 to-gold-400 bg-clip-text text-transparent">
                    SAVE 20%
                  </span>{' '}
                  <span className="text-white">EVERY MONTH!</span>
                </h1>

                <p className="text-sm sm:text-base !text-emerald-100 font-medium max-w-xl leading-relaxed drop-shadow-sm">
                  Operated as a proud <strong className="!text-white font-bold">Shakhwala franchisee</strong> under the brand{' '}
                  <u className="decoration-gold-400 decoration-2 underline-offset-4"><em className="font-bold !text-gold-200">JVLSD-FD Fresh Daily Direct Delivery</em></u> — brought to you by{' '}
                  <strong className="!text-white font-bold">Jagatpati Vigneshwara LSD LLP</strong>.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <span className="rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white border border-white/25 backdrop-blur-md shadow-sm">
                    ✓ Flat 20% Off 1st Monthly Order
                  </span>
                  <span className="rounded-xl bg-gold-500/25 px-3.5 py-2 text-xs font-bold text-gold-200 border border-gold-400/40 backdrop-blur-md shadow-sm">
                    ✓ Pure Farm Milk &amp; Direct Harvest
                  </span>
                </div>
              </div>
            </div>

            {/* Three Key Pillar Badges */}
            <div className="grid grid-cols-3 divide-x divide-stone-200 border-b border-stone-200 bg-amber-50/40 text-center py-3 px-2 text-xs font-bold text-ink-900">
              <div className="flex flex-col items-center justify-center gap-1">
                <MapPin className="h-4 w-4 text-emerald-700" />
                <span>Quick Pincode Login</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <Truck className="h-4 w-4 text-emerald-700" />
                <span>Doorstep Delivery</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-1">
                <Wallet className="h-4 w-4 text-emerald-700" />
                <span>Extra Wallet Cashback</span>
              </div>
            </div>

            {/* Mascot Speech Bubble Notice */}
            <div className="p-6 sm:p-8">
              <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-emerald-50 to-amber-50 p-4 border border-emerald-200 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-soft">
                  <Percent className="h-6 w-6 text-gold-300" />
                </div>
                <div className="text-xs sm:text-sm">
                  <p className="font-extrabold text-ink-950 text-base">
                    "Hi there! Scan my QR code, enter your pincode, and get 20% OFF your first order every single month!"
                  </p>
                  <p className="mt-1 text-ink-600 text-xs">
                    Complete your quick Family Profile &amp; short Kitchen Survey in-app to unlock ongoing monthly wallet rewards and tailored morning farm harvest.
                  </p>
                </div>
              </div>

              {/* Stepper Progress Bar */}
              <div className="mt-8 flex items-center justify-between border-b border-stone-200 pb-4">
                {[
                  { s: 1, label: '1. Pincode Check', icon: MapPin },
                  { s: 2, label: '2. Mobile Registration', icon: Smartphone },
                  { s: 3, label: '3. Doorstep Address', icon: Home },
                ].map((item) => (
                  <div
                    key={item.s}
                    className={`flex items-center gap-2 text-xs font-bold ${step === item.s
                      ? 'text-emerald-800'
                      : step > item.s
                        ? 'text-ink-900'
                        : 'text-stone-400'
                      }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${step === item.s
                        ? 'bg-emerald-700 text-white'
                        : step > item.s
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-stone-200 text-stone-500'
                        }`}
                    >
                      {step > item.s ? '✓' : item.s}
                    </span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </div>
                ))}
              </div>

              {errorMsg && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-800 border border-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Pincode */}
              {step === 1 && (
                <form onSubmit={handlePincodeSubmit} className="mt-6 space-y-4 max-w-md mx-auto text-center">
                  <h3 className="font-display text-lg font-bold text-ink-950">
                    Step 1: Check Delivery Service in Your Area
                  </h3>
                  <p className="text-xs text-ink-600">
                    Enter your 6-digit Ahmedabad postal PIN code to confirm same-day / next-day delivery radius and DIGIPIN routing.
                  </p>

                  <div className="relative">
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 380009"
                      className="input-field text-center text-xl font-mono font-bold tracking-widest py-3 border-emerald-400"
                      autoFocus
                    />
                    {matchedPin && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        ✓ Service Active
                      </span>
                    )}
                  </div>

                  {matchedPin && (
                    <div className="rounded-xl bg-emerald-50 p-3 text-left text-xs border border-emerald-200">
                      <p className="font-bold text-emerald-950">{matchedPin.area}</p>
                      <p className="text-emerald-800 mt-0.5">
                        Coverage: <strong>{matchedPin.tier}</strong> · Delivery Fee: <strong>{matchedPin.fee}</strong>
                      </p>
                      <p className="text-emerald-700 text-[11px] font-mono mt-0.5">
                        National DIGIPIN: {matchedPin.digipin}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full py-3 text-sm font-bold shadow-soft flex items-center justify-center gap-2"
                  >
                    <span>Continue to Mobile Registration</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}

              {/* Step 2: Mobile Registration */}
              {step === 2 && (
                <form onSubmit={handleMobileSubmit} className="mt-6 space-y-4 max-w-md mx-auto text-center">
                  <h3 className="font-display text-lg font-bold text-ink-950">
                    Step 2: Enter WhatsApp Mobile Number
                  </h3>
                  <p className="text-xs text-ink-600">
                    We use this number to send order status, morning dispatch alerts, and your monthly 20% discount vouchers.
                  </p>

                  <div className="relative">
                    <input
                      type="tel"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                      placeholder="9825012345 (10 digits)"
                      className="input-field text-center text-lg font-mono font-bold tracking-wider py-3 border-emerald-400"
                      autoFocus
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      WhatsApp
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-ghost py-3 text-xs font-semibold w-1/3"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="btn-primary py-3 text-sm font-bold shadow-soft flex-1 flex items-center justify-center gap-2"
                    >
                      <span>Verify &amp; Proceed to Address</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Address & Unlock 20% Discount */}
              {step === 3 && (
                <form onSubmit={handleFinalSubmit} className="mt-6 space-y-4">
                  <div className="text-center max-w-md mx-auto">
                    <h3 className="font-display text-lg font-bold text-ink-950">
                      Step 3: Doorstep Delivery Hierarchy
                    </h3>
                    <p className="text-xs text-ink-600">
                      Enter your apartment / residence coordinates. Mark <strong>NA</strong> for any irrelevant tiers.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="label text-xs">Customer Full Name (Capitals)</label>
                      <input
                        type="text"
                        className="input-field text-xs uppercase font-bold"
                        placeholder="e.g. SURESHBHAI PATEL"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value.toUpperCase())}
                        required
                      />
                    </div>

                    <div>
                      <label className="label text-xs">Society / Enclave Name *</label>
                      <input
                        type="text"
                        className="input-field text-xs uppercase"
                        placeholder="e.g. Shivalik Greens"
                        value={addressDetails.society}
                        onChange={(e) => setAddressDetails({ ...addressDetails, society: e.target.value.toUpperCase() })}
                        required
                      />
                    </div>

                    <div>
                      <label className="label text-xs">Flat / Unit / Bungalow No. *</label>
                      <input
                        type="text"
                        className="input-field text-xs uppercase font-bold"
                        placeholder="e.g. Flat B-402"
                        value={addressDetails.unit}
                        onChange={(e) => setAddressDetails({ ...addressDetails, unit: e.target.value.toUpperCase() })}
                        required
                      />
                    </div>

                    <div>
                      <label className="label text-xs">Block / Phase (or NA)</label>
                      <input
                        type="text"
                        className="input-field text-xs uppercase"
                        placeholder="e.g. Block B or NA"
                        value={addressDetails.block}
                        onChange={(e) => setAddressDetails({ ...addressDetails, block: e.target.value.toUpperCase() })}
                      />
                    </div>

                    <div>
                      <label className="label text-xs">Wing / Floor (or NA)</label>
                      <input
                        type="text"
                        className="input-field text-xs uppercase"
                        placeholder="e.g. 4th Floor or NA"
                        value={addressDetails.floor}
                        onChange={(e) => setAddressDetails({ ...addressDetails, floor: e.target.value.toUpperCase() })}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">20% Monthly Discount Unlocked!</p>
                      <p className="mt-0.5 text-emerald-800">
                        Your first order will automatically reflect a 20% discount. Wallet rewards and cashback continue each month upon completing your quick family dietary survey in the app.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-ghost py-3 text-xs font-semibold w-1/4"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="btn-primary py-3 text-sm font-bold shadow-soft flex-1 flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800"
                    >
                      <span>Start Shopping &amp; Save 20%</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column (4 cols): Standing Lively Mascot Cutout Synchronized with Left Card */}
          <div className="lg:col-span-4 flex flex-col items-center pt-2">
            {/* Dynamic Bouncing Speech Bubble with Mascot Catchphrase */}
            <div className="relative mb-2 z-20 animate-bounce max-w-[280px]">
              <div className={`rounded-2xl bg-gradient-to-r ${currentMascot.bubbleColor} text-white px-4 py-2 text-xs font-black shadow-xl border-2 border-gold-400 flex items-center gap-1.5 text-center transition-colors duration-300`}>
                <span className="text-sm">💬</span>
                <span>"{currentMascot.catchphrase}"</span>
              </div>
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-emerald-800 mx-auto" />
            </div>

            {/* Standee Cutout: Clear Mascot Graphic on Top + Clean Brand & QR Box below (No Overlap) */}
            <div className="relative group w-full max-w-[280px]">
              <div className="relative bg-white rounded-3xl p-5 shadow-[0_20px_45px_rgba(0,0,0,0.15)] border-4 border-gold-400/90 hover:scale-105 transition-transform duration-300 flex flex-col items-center">
                
                {/* 1. Crisp Standing Mascot Cutout Graphic */}
                <div className="w-full flex items-center justify-center p-1 min-h-[190px]">
                  <img
                    key={currentMascot.id}
                    src={currentMascot.image}
                    alt={currentMascot.name}
                    className="h-44 sm:h-52 w-auto object-contain filter drop-shadow-md rounded-2xl animate-fade-in"
                  />
                </div>

                {/* 2. Official Brand & Franchisee Title */}
                <div className="mt-3 text-center border-t border-stone-200 pt-3 w-full">
                  <h4 className="font-display text-base font-extrabold text-emerald-950 tracking-tight">
                    JVLSD-FD FRESH DAILY
                  </h4>
                  <p className="text-[11px] font-serif italic text-emerald-800 font-semibold">
                    Franchisee of Shakhwala
                  </p>
                </div>

                {/* 3. Designated 'SCAN ME' Live QR Box */}
                <div className="mt-3 w-full bg-gradient-to-b from-stone-50 to-emerald-50/50 rounded-2xl p-3 border-2 border-dashed border-emerald-500 flex flex-col items-center shadow-inner">
                  <div className="h-28 w-28 bg-white p-2 rounded-xl shadow-soft border border-stone-200 flex items-center justify-center">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&format=svg&data=https://jvlsd.in/%23/scan"
                      alt="Live Scannable QR Code"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="mt-2 text-[10px] font-black uppercase tracking-wider text-emerald-950 bg-gold-300 px-3 py-0.5 rounded-full border border-gold-500 shadow-2xs">
                    SCAN ME
                  </span>
                  <p className="text-[9px] font-mono text-ink-500 mt-1 font-semibold">
                    Instant 20% Off Access
                  </p>
                </div>
              </div>

              {/* Physical Floor Contact Shadow */}
              <div className="w-52 h-4 bg-stone-900/40 blur-md rounded-full mx-auto mt-2" />
            </div>

            {/* Interactive Mascot Selector Pills */}
            <div className="mt-3 flex items-center gap-1.5 bg-stone-100 p-1 rounded-full border border-stone-200 shadow-2xs">
              {MASCOT_OPTIONS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveMascotIndex(idx)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-all ${
                    activeMascotIndex === idx
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-ink-600 hover:text-ink-900'
                  }`}
                >
                  {m.name.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="mt-2 text-center space-y-1">
              <span className="inline-block text-[10px] font-mono font-extrabold uppercase tracking-widest text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 shadow-2xs">
                4-Crossroads Traffic Standee
              </span>
              <p className="text-[11px] text-ink-500 max-w-[240px]">
                Placed at society gates &amp; Ahmedabad 4-crossroads circles.
              </p>
            </div>
          </div>
        </div>

        {/* 2-Month Broadcast & Exit Policy Information Accordion */}
        <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowExitTerms(!showExitTerms)}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-900">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-ink-950">
                  Transparent Communication, Timeline Logic &amp; Wallet Exit Policy
                </h4>
                <p className="text-[11px] text-ink-500">
                  Phase 1 (Months 1–2 Broadcast) · Phase 2 (Month 3 Targeted) · Grace Period &amp; Fair Principal Refund
                </p>
              </div>
            </div>
            <button type="button" className="text-xs font-bold text-brand-700 hover:underline">
              {showExitTerms ? 'Hide Details' : 'View Rules'}
            </button>
          </div>

          {showExitTerms && (
            <div className="mt-4 pt-4 border-t border-stone-200 text-xs text-ink-700 space-y-3 animate-fade-in">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-stone-50 p-3.5 border border-stone-200">
                  <p className="font-bold text-ink-950">1. Months 1–2 (Broadcast Phase)</p>
                  <p className="mt-1 text-ink-600 leading-relaxed text-[11px]">
                    Open banner displayed to all visitors welcoming them to JVLSD-FD, explaining the 20% monthly discount rules and the importance of family profiling for farm procurement.
                  </p>
                </div>

                <div className="rounded-xl bg-stone-50 p-3.5 border border-stone-200">
                  <p className="font-bold text-ink-950">2. Month 3 Onwards (Targeted Phase)</p>
                  <p className="mt-1 text-ink-600 leading-relaxed text-[11px]">
                    General banner is hidden. Smart gentle prompts trigger only when a user logs in with an incomplete profile, reminding them to finish it to sustain personalized farm procurement.
                  </p>
                </div>

                <div className="rounded-xl bg-stone-50 p-3.5 border border-stone-200">
                  <p className="font-bold text-ink-950">3. Months 0–3 (Grace Period)</p>
                  <p className="mt-1 text-ink-600 leading-relaxed text-[11px]">
                    Incomplete profiles enjoy a 3-month grace window with recurring reminders without abrupt stoppage of services.
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 p-3.5 border border-amber-200">
                  <p className="font-bold text-amber-950">4. Month 4 Exit &amp; Strict Refund Formula</p>
                  <p className="mt-1 text-amber-900 leading-relaxed text-[11px]">
                    In Month 4, if a user decides not to complete profiling and chooses to exit: <strong>100% of their actual loaded principal money is refunded</strong>. All promotional discounts, cashbacks, and bonus amounts are reversed back to JVLSD.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Standee Print Preview Link for Field Team */}
        <div className="mt-6 text-center">
          <p className="text-xs text-ink-500">
            For ground operations, traffic circle cutouts, and 4-crossroad flex printing:
          </p>
          <a
            href="/standee-preview"
            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline"
          >
            <Printer className="h-3.5 w-3.5" /> Open Printable Mascot Cutout Standee &amp; Flex Specification
          </a>
        </div>
      </div>
    </div>
  );
}
