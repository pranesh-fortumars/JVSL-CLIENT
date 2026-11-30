import { useState } from 'react';
import {
  Store,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Building,
  User,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { registerCartVendor, type CartBusinessVendor, type VendorProofDocument } from '@/lib/firestoreService';
import { useAuth } from '@/lib/auth';
import { navigate, PATHS } from '@/lib/router';

export function CartVendorRegistrationPage() {
  const { user, profile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [successVendor, setSuccessVendor] = useState<CartBusinessVendor | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    vendor_trade_name: '',
    official_registration_no: '',
    contact_person_name: profile?.full_name || '',
    mobile: profile?.mobile || '',
    email: profile?.email || user?.email || '',
    delivery_address: '',
    area_locality: '',
    city: 'AHMEDABAD',
    state: 'GUJARAT',
    country: 'INDIA',
    pincode: '',
    digipin: '',
    address_proof_type: 'electricity' as const,
    address_proof_number: '',
    pan_number: '',
    aadhar_number: '',
    bank_name: '',
    bank_account_no: '',
    bank_ifsc: '',
    bank_branch_address: '',
  });

  const [submittedDocs, setSubmittedDocs] = useState<Record<string, boolean>>({
    pan: false,
    aadhar: false,
    electricity: false,
    municipal_tax: false,
    bank_proof: false,
  });

  const updateField = (field: string, val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
    if (formError) setFormError(null);
  };

  const toggleDocUpload = (docKey: string) => {
    setSubmittedDocs((prev) => ({ ...prev, [docKey]: !prev[docKey] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vendor_trade_name.trim()) {
      setFormError('Please enter Cart Vendor / Enterprise Business Name.');
      return;
    }
    if (!formData.official_registration_no.trim()) {
      setFormError('Please provide official registration / license number.');
      return;
    }
    if (!formData.contact_person_name.trim()) {
      setFormError('Please enter authorized contact person name.');
      return;
    }
    if (!formData.mobile.trim() || formData.mobile.replace(/\D/g, '').length !== 10) {
      setFormError('Please enter valid 10-digit mobile number.');
      return;
    }
    if (!formData.delivery_address.trim() || !formData.pincode.trim()) {
      setFormError('Please provide complete physical delivery address & 6-digit PIN code.');
      return;
    }
    if (!formData.pan_number.trim() || !formData.aadhar_number.trim()) {
      setFormError('PAN and Aadhar numbers are mandatory for vendor compliance.');
      return;
    }
    if (!formData.bank_name.trim() || !formData.bank_account_no.trim() || !formData.bank_ifsc.trim()) {
      setFormError('Complete banking credentials required for reseller settlements.');
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      const documents: VendorProofDocument[] = [
        { doc_type: 'pan', doc_number: formData.pan_number, verified: true },
        { doc_type: 'aadhar', doc_number: formData.aadhar_number, verified: true },
        { doc_type: 'electricity', doc_number: formData.address_proof_number || 'VERIFIED_ON_FILE', verified: true },
        { doc_type: 'bank_proof', doc_number: formData.bank_account_no, verified: true },
      ];

      const created = await registerCartVendor({
        user_id: user?.uid || `VND_USR_${Date.now()}`,
        vendor_trade_name: formData.vendor_trade_name.toUpperCase(),
        official_registration_no: formData.official_registration_no.toUpperCase(),
        contact_person_name: formData.contact_person_name.toUpperCase(),
        mobile: formData.mobile,
        email: formData.email,
        delivery_address: formData.delivery_address.toUpperCase(),
        area_locality: formData.area_locality.toUpperCase(),
        city: formData.city.toUpperCase(),
        state: formData.state.toUpperCase(),
        country: formData.country.toUpperCase(),
        pincode: formData.pincode,
        digipin: formData.digipin,
        address_proof_type: formData.address_proof_type,
        address_proof_number: formData.address_proof_number,
        pan_number: formData.pan_number.toUpperCase(),
        aadhar_number: formData.aadhar_number,
        bank_name: formData.bank_name.toUpperCase(),
        bank_account_no: formData.bank_account_no,
        bank_ifsc: formData.bank_ifsc.toUpperCase(),
        bank_branch_address: formData.bank_branch_address.toUpperCase(),
        documents,
      });

      setSuccessVendor(created);
    } catch (err) {
      console.error(err);
      setFormError('Failed to complete vendor registration. Please check inputs and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-[calc(var(--header-h)+5rem)] pb-24">
      <div className="container-page max-w-4xl">
        {/* Header */}
        <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800 border border-amber-300">
                <Store className="h-6 w-6" />
              </span>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-amber-800">
                  JVLSD Franchisee &amp; Reseller Hub
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-950">
                  Cart Business Vendor Registration
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 border border-emerald-200">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>Dedicated Vendor / Reseller Portal</span>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-ink-600 leading-relaxed">
            Registered cart vendors and food resellers enjoy dual-access capabilities: toggle between your <strong>Vendor Portal</strong> (for wholesale stock replenishment, commercial accounts &amp; settlement) and standard <strong>Customer Mode</strong> (for normal personal household purchases with standard 20% discount plans).
          </p>

          {successVendor ? (
            <div className="mt-8 rounded-2xl bg-emerald-50 p-6 border border-emerald-300 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 mx-auto" />
              <h3 className="font-display text-xl font-bold text-emerald-950">
                Cart Vendor Application Registered Successfully!
              </h3>
              <p className="text-xs text-emerald-800 max-w-md mx-auto">
                Vendor ID: <span className="font-mono font-bold">{successVendor.id}</span>. Your submitted business proofs (PAN, Aadhar, Electricity, Bank details) are queued for verification.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate(PATHS.account)}
                  className="btn-primary px-6 py-2.5 text-xs font-bold"
                >
                  Go to Account / Vendor Switcher
                </button>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.order)}
                  className="btn-outline px-6 py-2.5 text-xs font-bold"
                >
                  Start Ordering Fresh Daily
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {formError && (
                <div className="rounded-xl bg-red-50 p-3.5 text-xs text-red-700 border border-red-200 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* 1. Business Enterprise & Registration */}
              <div className="space-y-4">
                <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
                  <Building className="h-4 w-4 text-emerald-700" />
                  1. Cart Vendor &amp; Enterprise Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label text-xs">Cart Vendor Trade Name *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-bold"
                      placeholder="e.g. SHREE SHIVAM FRESH CART"
                      value={formData.vendor_trade_name}
                      onChange={(e) => updateField('vendor_trade_name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Official Registration / License No. *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase"
                      placeholder="e.g. GSTIN / FSSAI / UDYAM / SHOP-ACT NO"
                      value={formData.official_registration_no}
                      onChange={(e) => updateField('official_registration_no', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 2. Contact Person & Personal Identity */}
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
                  <User className="h-4 w-4 text-emerald-700" />
                  2. Authorized Contact Person &amp; Verification
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="label text-xs">Authorized Person Name *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-semibold"
                      placeholder="FULL NAME"
                      value={formData.contact_person_name}
                      onChange={(e) => updateField('contact_person_name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Mobile Number (10 digits) *</label>
                    <input
                      type="tel"
                      className="input-field text-xs font-mono"
                      placeholder="9876543210"
                      value={formData.mobile}
                      onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Email Address</label>
                    <input
                      type="email"
                      className="input-field text-xs"
                      placeholder="vendor@example.com"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label text-xs">PAN Card Number *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-mono"
                      placeholder="ABCDE1234F"
                      value={formData.pan_number}
                      onChange={(e) => updateField('pan_number', e.target.value.toUpperCase())}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Aadhar Number (12 digits) *</label>
                    <input
                      type="text"
                      className="input-field text-xs font-mono"
                      placeholder="12-digit UID"
                      value={formData.aadhar_number}
                      onChange={(e) => updateField('aadhar_number', e.target.value.replace(/\D/g, '').slice(0, 12))}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 3. Delivery Physical Address with Proof of Municipal / Electricity */}
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-700" />
                  3. Delivery Hub / Depot Address with Proof
                </h3>
                <div>
                  <label className="label text-xs">Detailed Physical Address for Delivery *</label>
                  <textarea
                    rows={2}
                    className="input-field text-xs uppercase font-semibold"
                    placeholder="SHOP/CART LOCATION, BUILDING, STREET, NEAR LANDMARK"
                    value={formData.delivery_address}
                    onChange={(e) => updateField('delivery_address', e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="label text-xs">Area / Locality *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase"
                      placeholder="e.g. NAVRANGPURA"
                      value={formData.area_locality}
                      onChange={(e) => updateField('area_locality', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">City *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-bold"
                      value={formData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">State *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-bold"
                      value={formData.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">PIN Code *</label>
                    <input
                      type="text"
                      className="input-field text-xs font-mono"
                      placeholder="380009"
                      value={formData.pincode}
                      onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label text-xs">Address Proof Type *</label>
                    <select
                      className="input-field text-xs font-semibold"
                      value={formData.address_proof_type}
                      onChange={(e) => updateField('address_proof_type', e.target.value)}
                    >
                      <option value="electricity">Electricity Bill (Latest 2 months)</option>
                      <option value="municipal_tax">Municipal Property / Tax Receipt</option>
                      <option value="rent_agreement">Registered Commercial Rent Agreement</option>
                      <option value="property_deed">Property Ownership Deed</option>
                    </select>
                  </div>
                  <div>
                    <label className="label text-xs">Proof Document / Consumer Number *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase"
                      placeholder="CONSUMER / ASSESSMENT NO."
                      value={formData.address_proof_number}
                      onChange={(e) => updateField('address_proof_number', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* 4. Bank Credentials with Proof for Daily Settlement */}
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <h3 className="font-display text-base font-bold text-ink-950 flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-emerald-700" />
                  4. Bank Details with Proof for Automated Settlement
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="label text-xs">Bank Name *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-semibold"
                      placeholder="e.g. STATE BANK OF INDIA"
                      value={formData.bank_name}
                      onChange={(e) => updateField('bank_name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Account Number *</label>
                    <input
                      type="text"
                      className="input-field text-xs font-mono"
                      placeholder="ACCOUNT NUMBER"
                      value={formData.bank_account_no}
                      onChange={(e) => updateField('bank_account_no', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="label text-xs">IFSC Code *</label>
                    <input
                      type="text"
                      className="input-field text-xs uppercase font-mono"
                      placeholder="SBIN0001234"
                      value={formData.bank_ifsc}
                      onChange={(e) => updateField('bank_ifsc', e.target.value.toUpperCase())}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="label text-xs">Bank Branch Address *</label>
                  <input
                    type="text"
                    className="input-field text-xs uppercase"
                    placeholder="BRANCH NAME, CITY"
                    value={formData.bank_branch_address}
                    onChange={(e) => updateField('bank_branch_address', e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* 5. Proof Upload Checkboxes */}
              <div className="pt-4 border-t border-stone-100 space-y-3">
                <label className="block text-xs font-bold text-ink-900">
                  Compliance Submission Checklist (Check to confirm on file):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'pan', label: 'PAN Card Copy' },
                    { id: 'aadhar', label: 'Aadhar Card Copy' },
                    { id: 'electricity', label: 'Electricity / Municipal' },
                    { id: 'bank_proof', label: 'Cancelled Cheque' },
                  ].map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => toggleDocUpload(doc.id)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        submittedDocs[doc.id]
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                          : 'border-stone-200 bg-white text-ink-600'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={`h-3.5 w-3.5 rounded-full flex items-center justify-center text-[10px] ${submittedDocs[doc.id] ? 'bg-emerald-600 text-white' : 'border border-stone-400'}`}>
                          {submittedDocs[doc.id] ? '✓' : ''}
                        </span>
                        <span className="truncate">{doc.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => navigate(PATHS.home)}
                  className="btn-outline px-6 py-3 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary px-8 py-3 text-xs font-bold shadow-lift flex items-center gap-2"
                >
                  {submitting ? 'Registering Cart Vendor...' : 'Submit Vendor Registration'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
