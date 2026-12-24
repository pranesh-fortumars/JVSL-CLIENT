import { Phone, Mail, MapPin, Sprout, Leaf, Milk, ShieldCheck, Award, CalendarClock, Truck, Home, Info, Store, Sun, Sparkles, Cookie, ClipboardList, ShoppingBasket, MessageSquare } from 'lucide-react';
import { Wordmark, JvlsdAuthenticitySeal } from './Logo';
import { navigate, PATHS } from '@/lib/router';
import { COMPANY_CONFIG } from '@/data/companyConfig';

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-amber-400/40 bg-gradient-to-b from-[#0B6646] via-[#085338] to-[#06412B] text-[#EAF5E9]">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      {/* Top Banner: Sustainability and Franchisee Clarity */}
      <div className="relative z-10 border-b border-white/10 bg-black/15 py-4 px-4 backdrop-blur-sm">
        <div className="container-page flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-2 text-emerald-300 font-semibold text-center md:text-left">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
              🌱
            </span>
            <span>{COMPANY_CONFIG.sustainabilityStatement}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/10 px-3 py-1 text-[11px] font-bold text-gold-300 border border-gold-400/25 shrink-0">
            <span>🤝</span>
            <span>{COMPANY_CONFIG.franchiseeClarification}</span>
          </div>
        </div>
      </div>

      <div className="container-page py-12 sm:py-16">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-10 backdrop-blur-md shadow-2xl">
          <div className="grid gap-10 lg:grid-cols-4 text-[#FFFFFF]">
          <div className="lg:col-span-1">
            <div className="inline-block py-1">
              <Wordmark dark />
            </div>
            <p className="mt-5 text-base leading-relaxed text-white max-w-xs">
              Fresh, everyday essentials delivered directly with care through{' '}
              <span className="font-semibold text-amber-300 underline underline-offset-2">Shakhwala.com</span>{' '}
              — backed by JVLSD&apos;s promise of Trust, Quality &amp; Fairness across every venture.
            </p>

            {/* JVLSD Authenticity Seal in Footer */}
            <div className="mt-6">
              <JvlsdAuthenticitySeal compact />
            </div>

            <div className="mt-6 flex gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold-300 shadow-xs hover:bg-white/10 transition-colors" aria-hidden>
                <Leaf className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold-300 shadow-xs hover:bg-white/10 transition-colors" aria-hidden>
                <Sprout className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold-300 shadow-xs hover:bg-white/10 transition-colors" aria-hidden>
                <Milk className="h-4 w-4" />
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-3 text-base">
              {[
                { label: 'Home', Icon: Home, path: PATHS.home },
                { label: 'About JVLSD', Icon: Info, path: PATHS.about },
                { label: 'Shakhwala', Icon: Store, path: PATHS.shakhwala },
                { label: 'Fresh Daily', Icon: Sun, path: PATHS.freshDaily },
                { label: 'Scan & Save 20%', Icon: Sparkles, path: PATHS.scan },
                { label: 'Bites & Beyond', Icon: Cookie, path: PATHS.bites },
                { label: 'Survey', Icon: ClipboardList, path: PATHS.survey },
                { label: 'Order Now', Icon: ShoppingBasket, path: PATHS.order },
                { label: 'Contact', Icon: MessageSquare, path: PATHS.contact },
              ].map(({ label, Icon, path }) => (
                <li key={path}>
                  <button
                    onClick={() => navigate(path)}
                    className="inline-flex items-center gap-2.5 text-white hover:text-amber-200 transition-colors"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-gold-400" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">Fresh Daily</h3>
            <ul className="mt-4 space-y-3 text-base text-white">
              {[
                { label: 'Fresh vegetables', Icon: Leaf, path: PATHS.order },
                { label: 'Seasonal fruits', Icon: Sprout, path: PATHS.order },
                { label: 'Farm milk', Icon: Milk, path: PATHS.order },
                { label: 'Next-day pre-order', Icon: CalendarClock, path: PATHS.freshDaily },
                { label: 'Same-day delivery (within 5 km)', Icon: Truck, path: PATHS.order },
              ].map(({ label, Icon, path }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => navigate(path)}
                    className="inline-flex items-center gap-2.5 text-left text-white hover:text-amber-200 transition-colors"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-gold-400" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Certifications & Regulatory compliance display */}
            <div className="mt-6 rounded-2xl bg-white/5 p-3.5 border border-white/10 text-xs space-y-1.5">
              <p className="font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5" /> Compliance &amp; Certifications
              </p>
              <p className="text-[11px] text-white font-sans">{COMPANY_CONFIG.certifications.cinLlp}</p>
              <p className="text-[11px] text-white font-sans">{COMPANY_CONFIG.certifications.fssaiLicense}</p>
              <p className="text-[11px] text-white font-sans">{COMPANY_CONFIG.certifications.gstin}</p>
              <p className="text-[11px] text-emerald-400 text-[10px]">{COMPANY_CONFIG.certifications.organicTrustNote}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">Registered Office</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-gold-300 shrink-0" />
                <span className="text-white leading-relaxed text-xs">
                  <strong className="text-white font-semibold">{COMPANY_CONFIG.legalName}</strong><br />
                  {COMPANY_CONFIG.registeredOffice.fullFormatted}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold-300 shrink-0" />
                <div className="flex flex-col text-xs text-white font-mono">
                  <a
                    href={`tel:${COMPANY_CONFIG.phones.allFormatted[0].replace(/\D/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_CONFIG.phones.allFormatted[0]} (Customer Support &amp; WhatsApp)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold-300 shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.emails.official}`} className="text-white hover:text-amber-200 transition-colors text-xs font-mono">
                  {COMPANY_CONFIG.emails.official}
                </a>
              </li>
            </ul>
          </div>
        </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs font-medium text-white sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jagatpati Vigneshwara LSD LLP (JVLSD). All rights reserved. Authorized Franchisee of Shakhwala.com</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <button onClick={() => navigate(PATHS.privacy)} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => navigate(PATHS.terms)} className="hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => navigate(PATHS.privacy)} className="hover:text-white transition-colors">Cookie Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
