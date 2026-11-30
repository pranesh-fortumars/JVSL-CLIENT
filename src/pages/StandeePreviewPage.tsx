import { useState } from 'react';
import {
  Printer,
  Download,
  CheckCircle2,
  Sparkles,
  MapPin,
  ShieldCheck,
  Percent,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export function StandeePreviewPage() {
  const [selectedFormat, setSelectedFormat] = useState<'standee' | 'banner'>('standee');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-stone-100 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top Control Bar */}
        <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-card border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
              On-Ground Traffic Circle Standee &amp; 4-Crossroad Flex Specification
            </span>
            <h1 className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink-950">
              JVLSD-FD Physical Standee Cutout &amp; Flex Layout
            </h1>
            <p className="text-xs text-ink-500">
              Amul / Havmor differentiator cutout standee for 4-crossroads circles and housing society entrances.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedFormat(selectedFormat === 'standee' ? 'banner' : 'standee')}
              className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-bold text-ink-700 hover:bg-stone-50"
            >
              Switch: {selectedFormat === 'standee' ? 'Show Full Flex Banner' : 'Show Cutout Standee'}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="btn-primary py-2 px-5 text-xs font-bold flex items-center gap-1.5 shadow-soft bg-emerald-700 hover:bg-emerald-800"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Display Container */}
        <div className="mt-8 flex flex-col items-center justify-center">
          {selectedFormat === 'standee' ? (
            <div className="relative max-w-md w-full rounded-3xl bg-white p-6 shadow-2xl border-4 border-emerald-800 text-center animate-fade-in">
              <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-3">
                Life-Size Cutout Standee (5.5–6 ft Height Spec)
              </span>

              {/* High-Resolution Standee Cutout */}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-stone-50 to-emerald-50/30 border border-stone-200 p-4">
                <img
                  src="/jvlsd-standee-realistic-hq.jpg"
                  alt="JVLSD Mascot Cutout Standee Realistic"
                  className="w-full h-auto max-h-[480px] object-contain mx-auto filter drop-shadow-xl"
                />
              </div>

              {/* High-Contrast Scannable QR Overlay Container */}
              <div className="mt-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50/50 p-5 border-2 border-emerald-400 shadow-soft">
                <div className="mx-auto h-40 w-40 rounded-2xl bg-white p-2.5 border-2 border-emerald-600 flex flex-col items-center justify-center shadow-lift">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&format=svg&data=https://jvlsd.in/%23/scan"
                    alt="High Resolution Scannable QR Code"
                    className="h-28 w-28 object-contain"
                  />
                  <span className="text-[10px] font-black text-emerald-950 uppercase tracking-widest mt-1">
                    SCAN TO ORDER
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-ink-950 font-display">
                  SCAN. ORDER. SAVE 20% EVERY MONTH!
                </h3>
                <p className="mt-1 text-xs text-ink-600">
                  Operated as a proud <strong>Shakhwala franchisee</strong> under brand <u><em>JVLSD-FD Fresh Daily</em></u>
                </p>
              </div>
            </div>
          ) : (
            <div className="relative max-w-2xl rounded-3xl bg-white p-5 shadow-2xl border-4 border-emerald-800">
              <span className="text-[10px] font-mono font-bold text-ink-400 uppercase tracking-widest block mb-2 text-center">
                Flat Flex Banner for Circle &amp; Crossroads (6 x 4 ft Flex Print)
              </span>

              <div className="overflow-hidden rounded-2xl bg-stone-50 border border-stone-200">
                <img
                  src="/jvlsd-standee-banner.jpg"
                  alt="JVLSD Standee Banner"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          )}
        </div>

        {/* Technical Production Specifications for Vendors */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-stone-200 text-xs text-ink-700 print:mt-4">
          <h3 className="font-bold text-sm text-ink-950 border-b border-stone-200 pb-2">
            Technical Print &amp; Fabrication Specifications (Vendor Ready)
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="font-bold text-ink-900">Mascot Standee Cutout</p>
              <ul className="mt-1 list-disc list-inside text-ink-600 space-y-0.5 text-[11px]">
                <li>Material: 5mm Sunboard with CNC router silhouette cutting</li>
                <li>Mounting: Rear heavy-gauge iron MS fold stand</li>
                <li>Printing: High-definition Eco-Solvent / UV matte lamination</li>
                <li>Height: 5.5 ft to 6 ft at traffic eye-level</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-ink-900">4-Crossroad Flex Banner</p>
              <ul className="mt-1 list-disc list-inside text-ink-600 space-y-0.5 text-[11px]">
                <li>Material: Star Blackout Flex (anti-glare against sunlight)</li>
                <li>Dimensions: 6 ft width x 4 ft height</li>
                <li>Reinforcement: Eyelets at every 1.5 ft with nylon hems</li>
                <li>QR Size: Minimum 10 x 10 inches for scannability from 4 meters</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-ink-900">Legal Compliance Footer</p>
              <p className="mt-1 text-ink-600 text-[11px] leading-relaxed">
                Operated as a proud <strong>Shakhwala franchisee</strong> under brand <u><em>JVLSD-FD Fresh Daily Direct Delivery</em></u> by <strong>Jagatpati Vigneshwara LSD LLP</strong>. Online only. T&amp;C apply.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
