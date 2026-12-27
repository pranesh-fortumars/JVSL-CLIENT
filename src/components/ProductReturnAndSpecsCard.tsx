import { useState } from 'react';
import { ShieldAlert, ChevronDown, ChevronUp, Package, Building2 } from 'lucide-react';
import { navigate, PATHS } from '@/lib/router';

interface ProductReturnAndSpecsCardProps {
  productName: string;
  brand?: string;
  unit?: string;
  countryOfOrigin?: string;
  storageConditions?: string;
  isNonReturnable?: boolean;
}

export function ProductReturnAndSpecsCard({
  productName,
  brand = 'JVLSD-FD / Fresh Daily',
  unit = 'pack',
  countryOfOrigin = 'India',
  storageConditions = 'Store in a cool, dry or refrigerated place as appropriate',
  isNonReturnable = true,
}: ProductReturnAndSpecsCardProps) {
  const [showSpecs, setShowSpecs] = useState(false);

  return (
    <div className="space-y-3 text-xs">
      {isNonReturnable && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-4 space-y-1.5">
          <p className="font-extrabold text-amber-950 flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0" />
            Non-Returnable Perishable Product
          </p>
          <p className="text-amber-900 leading-relaxed">
            Due to its perishable nature, this product is generally not eligible for change-of-mind returns. If you receive a damaged, spoiled, defective, missing or incorrect product, you may raise a request under our Return &amp; Refund Policy and applicable consumer rights.
          </p>
          <button
            type="button"
            onClick={() => navigate(PATHS.terms)}
            className="font-bold text-emerald-800 underline hover:text-emerald-950"
          >
            Read Full Return &amp; Refund Policy →
          </button>
        </div>
      )}

      <div className="rounded-2xl border border-emerald-200 bg-white p-4">
        <button
          type="button"
          onClick={() => setShowSpecs((v) => !v)}
          className="flex w-full items-center justify-between font-bold text-[#064E35]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Package className="h-4 w-4 text-emerald-700" /> Product Specifications &amp; Seller Info
          </span>
          {showSpecs ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showSpecs && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 border-t border-emerald-100 pt-3 text-[11px] text-ink-700">
            <div><strong>Product:</strong> {productName}</div>
            <div><strong>Brand:</strong> {brand}</div>
            <div><strong>Unit / Pack:</strong> {unit}</div>
            <div><strong>Country of Origin:</strong> {countryOfOrigin}</div>
            <div className="sm:col-span-2"><strong>Storage:</strong> {storageConditions}</div>
            <div className="sm:col-span-2 flex items-center gap-1.5 pt-1 text-emerald-900">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span><strong>Sold By:</strong> Jagatpati Vigneshwara LSD LLP (JVLSD-FD)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
