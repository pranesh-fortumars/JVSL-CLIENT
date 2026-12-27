import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ShoppingBasket, Truck } from 'lucide-react';
import { fetchProducts, type Product } from '@/lib/firestoreService';
import { navigate, PATHS } from '@/lib/router';
import { ProductSkeleton } from '@/components/BrandedLoading';
import { AMUL_DAIRY_CATALOG } from '@/lib/amulDairyCatalog';
import { ProductReturnAndSpecsCard } from '@/components/ProductReturnAndSpecsCard';

export function ProductDetailPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [packIdx, setPackIdx] = useState(0);
  const [addedToast, setAddedToast] = useState<string | null>(null);
  const [productId, setProductId] = useState(() => {
    const q = window.location.hash.split('?')[1] ?? window.location.search;
    return new URLSearchParams(q).get('id') ?? '';
  });

  useEffect(() => {
    const onHash = () => {
      const q = window.location.hash.split('?')[1] ?? window.location.search;
      setProductId(new URLSearchParams(q).get('id') ?? '');
      setPackIdx(0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (!active) return;
        const REQUIRED_DAIRY: Product[] = [
          { id: 'dairy-buffalo-milk', name: 'Pure Farm Buffalo Milk (500ml Pouch)', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: '500ml pouch', price: 38, available_today: true, display_order: 29 },
          { id: 'dairy-curd-chaas', name: 'Cultured Curd (Dahi) & Spiced Chaas', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: 'pack', price: 40, available_today: true, display_order: 30 },
          { id: 'dairy-paneer-ghee', name: 'Fresh Malai Paneer & Desi Cow Ghee', category: 'milk', image_url: '/categories/dairy-breakfast.jpg', unit: 'pack', price: 95, available_today: true, display_order: 31 },
          ...AMUL_DAIRY_CATALOG.map((item, idx) => ({
            id: item.id,
            name: item.name,
            category: 'milk' as const,
            image_url: item.imageUrl,
            unit: item.unit,
            price: item.subcategory === 'Packet Milk' ? 30 : 45,
            available_today: true,
            display_order: 32 + idx,
          })),
        ];
        const existingNames = new Set(data.map((p) => p.name.toLowerCase()));
        const missingDairy = REQUIRED_DAIRY.filter(
          (d) => !existingNames.has(d.name.toLowerCase())
        );
        setProducts([...data, ...missingDairy]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const product = products.find((p) => p.id === productId) ?? products[0];
  const related = products.filter((p) => p.id !== product?.id && p.category === product?.category).slice(0, 4);

  const basePrice = Number(product?.price ?? 40);
  const packOptions = [
    { label: '250 g', price: Math.round(basePrice * 0.25) || basePrice },
    { label: '500 g', price: Math.round(basePrice * 0.5) || basePrice },
    { label: `1 ${product?.unit || 'kg'}`, price: basePrice },
  ];

  return (
    <div className="min-h-screen bg-[#F7FAF8] py-8">
      <div className="container-page space-y-10">
        <button
          type="button"
          onClick={() => navigate(PATHS.order)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064E35] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Order Now
        </button>

        {loading ? (
          <ProductSkeleton count={4} />
        ) : !product ? (
          <div className="rounded-2xl bg-white p-8 text-center text-sm text-ink-600">
            Product not found.
          </div>
        ) : (
          <>
            {/* Breadcrumb */}
            <p className="flex items-center gap-1.5 text-xs text-ink-500">
              <button type="button" onClick={() => navigate(PATHS.home)} className="hover:text-[#064E35] hover:underline font-medium">
                Home
              </button>
              <span>/</span>
              <button type="button" onClick={() => navigate(PATHS.order)} className="capitalize hover:text-[#064E35] hover:underline font-medium">
                {product.category}
              </button>
              <span>/</span>
              <span className="font-semibold text-ink-900">{product.name}</span>
            </p>

            {/* Split Product Hero */}
            <div className="grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-6">
                <div className="card-3d overflow-hidden rounded-3xl border border-ink-100 bg-white p-4 shadow-soft">
                  <img
                    src={product.image_url || '/images/fresh-daily-hero.jpg'}
                    alt={product.name}
                    className="h-72 sm:h-96 w-full rounded-2xl object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#064E35]">
                  {product.category}
                </span>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-ink-950">
                  {product.name}
                </h1>

                {/* Pack Size Selector */}
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-500 mb-2">
                    Choose Pack Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {packOptions.map((pk, idx) => (
                      <button
                        key={pk.label}
                        type="button"
                        onClick={() => setPackIdx(idx)}
                        className={`rounded-xl border px-4 py-2 text-left transition-all ${
                          packIdx === idx
                            ? 'border-[#064E35] bg-emerald-50 text-[#064E35] ring-1 ring-[#064E35]'
                            : 'border-ink-200 bg-white text-ink-700 hover:border-emerald-300'
                        }`}
                      >
                        <div className="text-xs font-extrabold">{pk.label}</div>
                        <div className="text-[11px] font-semibold">₹{pk.price.toFixed(2)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-display text-3xl font-extrabold text-[#064E35]">
                    ₹{packOptions[packIdx].price.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-ink-500 mt-0.5">Inclusive of all taxes · ₹0 hidden fees</p>
                  <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    • {product.available_today ? 'In stock (Same-Day & Pre-Order)' : 'Available for Next-Day Morning Harvest'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const qtyToAdd = packIdx === 0 ? 0.25 : packIdx === 1 ? 0.5 : 1;
                      try {
                        const raw = localStorage.getItem('jvlsd_cart');
                        const cart = raw ? (JSON.parse(raw) as Record<string, number>) : {};
                        cart[product.id] = Math.round(((cart[product.id] ?? 0) + qtyToAdd) * 100) / 100;
                        localStorage.setItem('jvlsd_cart', JSON.stringify(cart));
                      } catch {
                        // ignore storage errors
                      }
                      setAddedToast(`✓ Added ${packOptions[packIdx].label} ${product.name} to cart`);
                      setTimeout(() => setAddedToast(null), 2200);
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#064E35] px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-emerald-900 transition-colors"
                  >
                    <ShoppingBasket className="h-4 w-4" /> Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`${PATHS.order}?view=cart`)}
                    className="inline-flex items-center gap-2 rounded-2xl border border-[#064E35]/25 bg-white px-5 py-3.5 text-sm font-bold text-[#064E35] hover:bg-emerald-50 transition-colors"
                  >
                    View Cart →
                  </button>
                </div>
                {addedToast && (
                  <p className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-extrabold text-[#064E35]">
                    {addedToast}
                  </p>
                )}

                <div className="grid gap-3 sm:grid-cols-2 pt-2">
                  <div className="flex items-center gap-2.5 rounded-2xl border border-ink-100 bg-white p-3 text-xs font-semibold text-ink-700">
                    <Truck className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Morning Harvest 6:00 – 9:00 AM</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-ink-100 bg-white p-3 text-xs font-semibold text-ink-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Quality checked &amp; zero-plastic pack</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-ink-100 bg-white p-4 space-y-1.5">
                  <h2 className="text-sm font-extrabold text-ink-950">About this product</h2>
                  <p className="text-xs text-ink-600 leading-relaxed">
                    Farm-fresh {product.name} sourced directly from verified Ahmedabad growers. Packed in breathable zero-plastic packaging with honest weights and zero cold-storage delays.
                  </p>
                </div>
              </div>
            </div>

            {/* You may also like */}
            {related.length > 0 && (
              <div className="pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-extrabold text-ink-950">You may also like</h2>
                  <button
                    type="button"
                    onClick={() => navigate(PATHS.order)}
                    className="rounded-full border border-ink-200 bg-white px-3.5 py-1 text-xs font-bold text-ink-700"
                  >
                    View all &gt;
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(`${PATHS.product}?id=${encodeURIComponent(item.id)}`)}
                      className="card-3d rounded-2xl border border-ink-100 bg-white p-3 text-left"
                    >
                      <img
                        src={item.image_url || '/images/fresh-daily-hero.jpg'}
                        alt={item.name}
                        className="h-28 w-full rounded-xl object-cover"
                      />
                      <p className="mt-2 text-[10px] font-bold uppercase text-emerald-700">{item.category}</p>
                      <p className="text-xs font-bold text-ink-950 line-clamp-1">{item.name}</p>
                      <p className="mt-1 text-xs font-extrabold text-[#064E35]">₹{Number(item.price ?? 0).toFixed(0)}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
