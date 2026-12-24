import { Scale, ArrowLeft, ShieldCheck, Truck, CreditCard, Clock, CheckCircle2, MapPin, Percent, Building2, Users, Bell, Briefcase } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

export function TermsPage() {
  return (
    <div className="pt-6 pb-16 bg-[#FAF8F2]">
      <div className="container-page max-w-4xl">
        <button
          type="button"
          onClick={() => navigate(PATHS.home)}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#064E35] shadow-2xs hover:bg-emerald-50 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </button>

        <div className="mt-4 overflow-hidden rounded-3xl border border-emerald-200/80 bg-white shadow-lift">
          <div className="bg-gradient-to-r from-[#064E35] via-[#0B6646] to-[#085338] p-6 sm:p-8 text-white">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-300/40 bg-white/10 text-amber-300 backdrop-blur-sm">
                <Scale className="h-6 w-6" />
              </span>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                  Jagatpati Vigneshwara LSD LLP
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Terms of Service &amp; Delivery Policies
                </h1>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-emerald-100">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-300" /> Transparent Policies
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                <Truck className="h-3.5 w-3.5 text-amber-300" /> 5 km Free Delivery Rules
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                <CreditCard className="h-3.5 w-3.5 text-amber-300" /> ₹0 UPI Convenience Fee
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                <Clock className="h-3.5 w-3.5 text-amber-300" /> Silent Drop &amp; Handover SOP
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">

          <p className="text-xs font-semibold text-ink-500">
            Effective Date: November 2026 · Governing Jurisdiction: Ahmedabad, Gujarat, India.
          </p>

          <div className="mt-4 space-y-3 text-base text-ink-900 leading-relaxed border-t border-emerald-100 pt-4">
            <section className="rounded-2xl border border-emerald-100 bg-stone-50/50 p-5">
              <h2 className="font-display text-lg font-bold text-[#064E35] flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" /> 1. Acceptance of Terms
              </h2>
              <p className="mt-2">
                By registering an account, placing pre-orders, subscribing, or participating in the family hub with Jagatpati Vigneshwara LSD LLP ("JVLSD", "Company"), you agree to abide by these Terms of Service.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">2. Service Scope, Delivery Charges &amp; Zones</h2>
              <p className="mt-2">
                JVLSD operates the Fresh Daily (JVLSD-FD) delivery framework as an authorized franchisee partner of Shakhwala.com. Delivery dispatch adheres strictly to <strong>DIGIPIN as the 1st preferred navigation mode</strong> (precision 4m x 4m geo-grid), with Google Maps as a secondary fallback. Delivery fees, time windows, and zones are defined as follows:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>Pre-Order Delivery:</strong> Delivered between 8:00–9:00 AM. Free cancellation is permitted up to 10:00 PM sameday prior to morning dispatch.</li>
                <li><strong>0–3 km Radius:</strong> Pre-order only = Next day 0–3 km Same-day delivery. Delivery fee: ₹0 (Free delivery). Delivery window: 30 minutes to 1 hour.</li>
                <li><strong>3–10 km Radius:</strong> Same-day delivery with perishables only. Flat delivery charge of ₹75. Delivery window: 1 to 2 hours.</li>
                <li><strong>Beyond 10 km Radius (10+ km):</strong> Delivery charge of ₹150 (Delivery window: 2+ hours). Strictly limited to non-perishable items unless activated by placing a request subject to <strong>100+ requests for that pincode and apartment/complex</strong>. When 100+ requests are active, fresh produce fulfillment unlocks automatically.</li>
                <li><strong>Same-Day Emergency Dispatch:</strong> Strictly within 3 km of Navrangpura Hub, with extra delivery charges ₹125 for value below ₹500 &amp; above that ₹75 in 10 km for value below ₹500. DIGIPIN radius coverage range is applicable for all eligible features, benefits, products &amp; services.</li>
                <li><strong>Strict Perishable Return &amp; Seal Policy:</strong> All perishable items are strictly <u>no return &amp; no refund</u> unless the package is received with a broken JVLSD seal of trust, quality &amp; commitment.</li>
                <li><strong>Area Demand Pooling &amp; Referral Benefit:</strong> Customers beyond 10 km can pool orders with neighbors to reach the 100-household threshold. Additionally, when a customer refers a neighbor who registers and places an order fulfilling the monthly discount rule, both the referrer and referee receive an extra <strong>₹100 discount</strong> on their first order (valid for 1 month).</li>
                <li><strong>Dairy Product Safety &amp; Closed Container Mandate:</strong> Customers must provide a dedicated, clean, closed container outside their doorstep for safe drop-off of dairy milk pouches/bottles to protect against pets, stray animals, and environmental contamination. In the absence of a closed container, the customer assumes full liability and no return, exchange, or refund will be granted for tampered or exposed dairy goods.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">3. Non-Availability, Undelivered Returns &amp; Cancellation Policy</h2>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>Doorstep Non-Availability &amp; Return:</strong> In case of customer non-availability, no response to telephone calls, and no instructions left regarding where to deliver (such as next door or security desk), the order is returned to the hub, and an immediate status update is dispatched via WhatsApp. Perishable goods returned under these circumstances are non-exchangeable and non-refundable.</li>
                <li><strong>Strict Non-Cancellable Policy for Cut Vegetables &amp; Fruits:</strong> Orders to be delivered in cut format <u>cannot be cancelled nor amount refunded once placed &amp; paid</u>. This applies strictly to:
                  <ul className="list-circle pl-5 mt-1 space-y-0.5 text-xs text-ink-700">
                    <li><strong>Cut Vegetables:</strong> Tomato, Potato, Onion, Brinjal, Cucumber, Mushroom, Zucchini, Leafy Greens (Palak, Methi, Arbi Leaves), and Avocado.</li>
                    <li><strong>Cut Fruits:</strong> Papaya, Watermelon, Muskmelon, Pomegranate, Apple, Custard Apple, Pineapple, Strawberry, and Banana.</li>
                  </ul>
                  <p className="mt-1 text-[11px] text-ink-500 italic">Reason: Pre-cut fresh produce undergoes rapid oxidation and cell respiration; once prepared to individual specification, it cannot be safely re-routed or preserved.</p>
                </li>
                <li><strong>Zero-Plastic Composite Packaging Mandate:</strong> All produce is packaged in biodegradable, compostable breathable bags and composite containers. Conventional plastic packaging is completely avoided to prevent bacteria buildup, oxidation color change, trapped moisture, bad odour, and altered taste.</li>
                <li><strong>Discounts Credited in Wallet Post-Delivery Confirmation:</strong> All eligible discounts will be credited into the customer wallet only after delivery confirmation is recorded by both the delivery executive and confirmed via customer WhatsApp prompt. If the customer does not manually select the prompt within 1 hour of physical delivery, it will be automatically confirmed and wallet credit released. In case of an un-intimated return or non-availability without response, any discount applied will be clawed back.</li>
                <li><strong>Repeated Incidences &amp; Service Cancellation:</strong> If non-availability without instructions occurs 3 times in any quarter (even continuously) OR 5 times in a year:
                  <ul className="list-circle pl-5 mt-1 space-y-0.5">
                    <li>Next-day pre-order and standing subscription services are subject to cancellation, even after customer confirmation of non-repetition after one year.</li>
                    <li>If the customer wishes to continue service after initial trouble, mandatory penalty delivery charges apply: <strong>₹30 for all deliveries within 3 km</strong> (irrespective of order value) and <strong>₹100 for deliveries between 3 km to 10 km</strong>.</li>
                  </ul>
                </li>
                <li><strong>Order Cancellation &amp; Non-Refundable Delivery Charge:</strong> In the event of standard order cancellation, promotional discount credits are accounted for and deducted from produce refunds. Any delivery charge collected is strictly retained and non-refundable.</li>
                <li><strong>20% Monthly Volume Privilege Discount:</strong> Requires a qualifying first purchase of ₹500 and above each month. Subsequent smaller orders (₹100+) unlock the 20% discount (up to 3 orders monthly, with maximum wallet discount of ₹50 per order).</li>
                <li><strong>Standing Subscriptions (+2% Off):</strong> Scheduled daily/weekly recurring deliveries carry an additional 2% privilege discount with automated OTP delivery verification.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">4. Payment Gateway Charges</h2>
              <p className="mt-2 text-ink-600">
                Payment gateway fees are passed through transparently:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>UPI &amp; RuPay Debit Cards:</strong> 0% (Free digital payment).</li>
                <li><strong>Credit Cards &amp; Net Banking:</strong> 1.8% to 2.0% pass-through convenience fee, disclosed on the checkout summary and itemized on the invoice.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">5. Multi-Store Franchisee Network, Apartment Declarations &amp; Royalty Model</h2>
              <p className="mt-2 text-ink-600">
                Every franchisee store unit functions as an independent Revenue - Cost - Expense - Profit Center. Scaled across multiple pincodes, cities, and states Pan-India, net profits are distributed <strong>60% to JVLSD-FD 1st Unit</strong> (Parent) and <strong>40% to the franchisee operator</strong> running the unit.
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>Apartment Complex &amp; Township Declaration:</strong> The unit operator formally declares initially which apartment complexes, societies, and townships they cover, specifying the exact number of flats in each along with the sub-locality and pincode for Master Franchisee records.</li>
                <li><strong>Flat ₹1 Monthly Royalty:</strong> Master Franchisee royalty is accounted at a <strong>flat ₹1 after declaration &amp; coverage confirmation end of every month for every covered apartment complex / township</strong>, paid out at every month-end.</li>
                <li><strong>Granular Cost &amp; Loss Accounting:</strong> Back-end ledger accounts for produce procurement, inventory batches, deliveries, preparation wastage, customer returns, refund write-offs, volume discount absorption, and dedicated compostable packaging materials on a locality-by-locality and product-by-product basis.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">6. Household Multi-User Architecture &amp; Support Staff Access Control</h2>
              <p className="mt-2">
                Primary household creators (Master) govern permissions for all linked accounts:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>Family Members:</strong> Have full access to shared family wallet balance, saved payment methods, and can select or add new delivery addresses.</li>
                <li><strong>Family Support Staff (Driver, Housemaid, Helper, Caretaker, Security, Household Manager):</strong> When logged in under the household group, their delivery address is strictly locked to the registered household doorstep. They cannot utilize family wallet credits or loyalty points without Master approval. When support staff register/login using their personal credentials, they default to their personal delivery address and use their own wallet/payment methods without access to household funds.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">7. Dual-Sided Operational Alerts &amp; Audit Trail Retention</h2>
              <p className="mt-2">
                Operational notifications (order placed, payment confirmed, dispatch, arrival OTP) are simultaneously transmitted across SMS, WhatsApp, and Email to both the ordering party and the registered Master profile. Routine operational messages expire from active storage after 7 days; any order tied to an active customer query or support ticket is permanently retained as an audit trail.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-ink-900">8. Cart Business Vendor &amp; Reseller Registration Compliance</h2>
              <p className="mt-2 text-ink-600">
                Commercial cart vendors and regional resellers operate under dedicated verified credentials:
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-3 text-ink-900">
                <li><strong>Mandatory Verification:</strong> Vendor registration requires formal submission and validation of Trade Name, Official Registration/License Number, Delivery Address Proof (Electricity Bill, Municipal Property Tax, or Rent Agreement), Authorized Contact Details, PAN, Aadhar, and full settlement Bank Account credentials (Bank Name, Account Number, IFSC, and Branch Address).</li>
                <li><strong>Dual-Role Capability:</strong> Registered vendors can switch seamlessly between Vendor Mode (bulk procurement, commercial delivery slots, margin settlements) and Customer Mode. When switched to Customer Mode, the vendor account enjoys the standard household volume discount benefits (such as 20% discount on orders above ₹100 post a ₹500 qualifying order) and residential delivery.</li>
                <li><strong>Separation of Business Vendor Data &amp; Compliance Auditing:</strong> All vendor expenditure and supply records are maintained under dedicated isolated ledgers segregated by Category: Packaging Materials, Farm Product Varieties, Label Printing &amp; Branding, and Logistics / Courier. Scanned invoices (PDF or photo) are automatically captured, analyzed for GST and line-item accuracy, and categorized with pending compliance notifications until fully verified.</li>
              </ul>
            </section>

            <section id="delivery-preferences" className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <h2 className="font-display text-lg font-bold text-[#064E35] flex items-center gap-2">
                <Truck className="h-5 w-5 text-emerald-700 shrink-0" /> 9. Delivery Preferences, Preferred Timing &amp; Handover Instructions
              </h2>
              <ol className="mt-3 list-decimal pl-5 space-y-2.5 text-ink-700">
                <li>Customers can select <strong>Silent Drop</strong>, <strong>Ring Bell / Handover</strong>, or <strong>Leave with Security</strong>.</li>
                <li>Customers can select their preferred delivery timing from the available options.</li>
                <li>Survey preferences are automatically carried into checkout for the selected address.</li>
                <li>Customers can review and modify their delivery instructions before placing an order.</li>
                <li>The delivery team will follow the confirmed order-specific instructions, subject to safety, access and operational feasibility.</li>
                <li>If the selected timing or delivery method becomes unavailable, the customer will be informed and an alternative arrangement will be requested.</li>
                <li>For <strong>Silent Drop</strong>, customers are responsible for collecting the order promptly and protecting it from pets, weather or other external conditions after successful delivery.</li>
                <li>For <strong>Leave with Security</strong>, customers must ensure that the designated security personnel are authorised to receive the order.</li>
                <li>Any exception, unsuccessful delivery or change in delivery arrangements must follow the disclosed failed-delivery and refund policies.</li>
              </ol>
            </section>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

