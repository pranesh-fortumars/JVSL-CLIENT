import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { fetchProducts, type Product } from '@/lib/firestoreService';
import { navigate, PATHS } from '@/lib/router';

export function HomeProductShowcase() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (products.length === 0) return null;

  const bestSellers = products.slice(0, 8);
  const freshDeals = products.slice(0, 4);

  return (
    <div className="space-y-4 bg-[#FFF9F0] py-3">
      {/* Shop by Category */}
      <section className="container-page">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#064E35]">
              Shop by category
            </h2>
            <p className="text-xs sm:text-sm text-ink-600 mt-0.5">
              Everything you need, freshly organised
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(PATHS.order)}
            className="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-800 hover:border-emerald-400 transition-colors"
          >
            View all &gt;
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { title: 'Farm Fresh Vegetables', sub: 'Daily mandi-beating picks', img: '/images/about-planned-procurement.jpg' },
            { title: 'Seasonal Fruits', sub: 'Handpicked & sorted', img: '/images/fresh-daily-hero.jpg' },
            { title: 'Amul Daily Dairy', sub: 'Milk, curd, paneer & ghee', img: '/categories/dairy-breakfast.jpg' },
            { title: 'Cut & Ready-to-Cook', sub: 'Washed, peeled & prepped', img: '/images/about-planned-procurement.jpg' },
          ].map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => navigate(PATHS.order)}
              className="card-3d group relative h-36 sm:h-44 overflow-hidden rounded-2xl text-left shadow-soft"
            >
              <img src={cat.img} alt={cat.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4 flex flex-col justify-end">
                <p className="font-display text-sm sm:text-base font-extrabold text-white">{cat.title}</p>
                <p className="text-[11px] text-emerald-200">{cat.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container-page">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#064E35]">
              Best sellers
            </h2>
            <p className="text-xs sm:text-sm text-ink-600 mt-0.5">
              Most loved by Ahmedabad households
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(PATHS.order)}
            className="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-800 hover:border-emerald-400 transition-colors"
          >
            View all &gt;
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {bestSellers.map((p) => (
            <div key={p.id} className="card-3d overflow-hidden rounded-2xl border border-ink-100 bg-white p-3 flex flex-col justify-between">
              <div>
                <div className="h-28 sm:h-32 w-full overflow-hidden rounded-xl bg-stone-100">
                  <img
                    src={p.image_url || '/images/fresh-daily-hero.jpg'}
                    alt={p.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                  {p.category} · {p.unit}
                </p>
                <h3 className="mt-0.5 font-display text-sm font-bold text-ink-950 line-clamp-1">
                  {p.name}
                </h3>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-sm font-extrabold text-[#064E35]">
                  ₹{Number(p.price ?? 0).toFixed(0)}
                </span>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.order)}
                  className="rounded-xl border border-emerald-600 px-3 py-1 text-xs font-bold text-[#064E35] hover:bg-[#064E35] hover:text-white transition-colors"
                >
                  ADD
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fresh Savings, Every Day (Dark Green Showcase) */}
      <section className="container-page">
        <div className="rounded-3xl bg-[#064E35] p-6 sm:p-8 text-white shadow-lift">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300">
                + Fresh This Season
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Fresh Savings, Every Day
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
                Handpicked fruits, vegetables and healthy essentials at mandi-beating prices — delivered fresh to your door.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate(PATHS.order)}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-extrabold text-[#064E35] hover:bg-amber-300 transition-colors"
            >
              Explore all <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {freshDeals.map((p) => (
              <div key={`deal-${p.id}`} className="card-3d rounded-2xl bg-white p-3.5 text-ink-950 flex flex-col justify-between">
                <div>
                  <div className="h-28 w-full overflow-hidden rounded-xl bg-stone-100">
                    <img
                      src={p.image_url || '/images/fresh-daily-hero.jpg'}
                      alt={p.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                    {p.category} · {p.unit}
                  </p>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-ink-950 line-clamp-1">
                    {p.name}
                  </h3>
                  <p className="mt-1 font-display text-base font-extrabold text-[#064E35]">
                    ₹{Number(p.price ?? 0).toFixed(0)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(PATHS.order)}
                  className="mt-3 w-full rounded-xl bg-[#064E35] py-2 text-xs font-extrabold text-white hover:bg-emerald-900 transition-colors"
                >
                  Grab this deal →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
