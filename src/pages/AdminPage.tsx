import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminOpsSuite } from '@/components/AdminOpsSuite';
import { DailyPriceEditorPanel } from '@/components/admin/DailyPriceEditorPanel';
import { BulkCustomersPanel } from '@/components/admin/BulkCustomersPanel';
import {
  LayoutDashboard,
  ShoppingBasket,
  ClipboardList,
  MessageSquare,
  LogOut,
  Loader2,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  CalendarClock,
  Truck,
  Sun,
  Users,
  Search,
  X,
  Check,
  ChevronRight,
  TrendingUp,
  Inbox,
  Leaf,
  Apple,
  Milk,
} from 'lucide-react';
import {
  fetchOrders,
  fetchSurveys,
  fetchEnquiries,
  fetchAllProfiles,
  updateUserRole,
  createManagedUser,
  deleteUserCompletely,
  updateOrderStatus as syncUpdateOrderStatus,
  updateSurveyStatus as syncUpdateSurveyStatus,
  updateEnquiryStatus as syncUpdateEnquiryStatus,
  fetchMasterFranchiseeRoyaltyLedger,
  fetchSystemDiscountConfig,
  updateSystemDiscountConfig,
  recordUndeliveredIncident,
  fetchCustomerLienProfile,
  cancelOrderWithAccounting,
  fetchAllManagedStores,
  saveManagedStore,
  calculateFranchiseeUnitPnL,
  fetchApartmentComplexDeclarations,
  saveApartmentComplexDeclaration,
  fetchVendorInvoices,
  uploadAndAnalyzeVendorBill,
  AVAILABLE_STORES,
  type OrderRow,
  type CustomerLienProfile,
  type SurveyRow,
  type EnquiryRow,
  type Profile,
  type MasterFranchiseeRoyaltyEntry,
  type SystemDiscountConfig,
  type StoreLocation,
  type FranchiseeFinancialPeriod,
  type ApartmentComplexDeclaration,
  type VendorInvoiceDocument,
  type VendorExpenseCategory,
} from '@/lib/firestoreService';
import { navigate, PATHS } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { AdminLoginPage } from '@/pages/AdminLoginPage';
import { Wordmark } from '@/components/Logo';
import { ShieldCheck, UserPlus, Key, Trash2, Download, FileSpreadsheet, Sparkles, ToggleLeft, ToggleRight, Calendar, Filter, RotateCcw, BadgeIndianRupee, Store, Building2, Coins, ArrowUpRight, CheckCircle2, PlusCircle, AlertTriangle } from 'lucide-react';
import { isMockModeActive, setMockModeActive } from '@/lib/mockData';

type Tab = 'overview' | 'orders' | 'surveys' | 'enquiries' | 'daily_prices' | 'bulk_customers' | 'franchisee_network' | 'superadmin';

type ActiveDetail =
  | { type: 'order'; data: OrderRow }
  | { type: 'survey'; data: SurveyRow }
  | { type: 'enquiry'; data: EnquiryRow }
  | null;

export function AdminPage() {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-950">
        <Loader2 className="h-6 w-6 animate-spin text-brand-300" aria-label="Loading" />
      </div>
    );
  }

  const emailLower = (user?.email || '').toLowerCase().trim();
  const isDirectStaff =
    emailLower === 'manager@jvlsd.in' ||
    emailLower === 'admin@jvlsd.in' ||
    emailLower === 'jvlsd@gmail.com' ||
    emailLower.includes('owner');

  const hasAdminAccess =
    profile?.role === 'admin' ||
    profile?.role === 'superadmin' ||
    (isDirectStaff && profile?.role !== 'customer');

  if (!user || !hasAdminAccess) {
    return <AdminLoginPage />;
  }

  const isSuper = profile?.role === 'superadmin' || emailLower.includes('owner') || emailLower.includes('superadmin');
  return <Dashboard onSignOut={() => { void signOut(); }} isSuperAdmin={isSuper} />;
}

function Dashboard({ onSignOut, isSuperAdmin }: { onSignOut: () => void; isSuperAdmin: boolean }) {
  const [tab, setTab] = useState<Tab>('overview');
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [surveys, setSurveys] = useState<SurveyRow[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mockActive, setMockActive] = useState<boolean>(() => isMockModeActive());
  const [activeDetail, setActiveDetail] = useState<ActiveDetail>(null);

  const handleToggleMock = (enable: boolean) => {
    setMockModeActive(enable);
    setMockActive(enable);
    // Reload all data with/without mock simulation
    setTimeout(() => {
      loadAll();
    }, 50);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const [o, s, e] = await Promise.all([
        fetchOrders(),
        fetchSurveys(),
        fetchEnquiries(),
      ]);
      setOrders(o);
      setSurveys(s);
      setEnquiries(e);
    } catch (err) {
      console.error(err);
      setLoadError('Could not load dashboard data. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const stats = useMemo(() => {
    const newOrders = orders.filter((o) => o.status === 'new').length;
    const newSurveys = surveys.filter((s) => s.status === 'new').length;
    const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
    const delivered = orders.filter((o) => o.status === 'delivered').length;
    const todayStr = new Date().toISOString().slice(0, 10);
    const todayDeliveries = orders.filter(
      (o) => o.expected_delivery === todayStr && o.status !== 'cancelled'
    ).length;
    return {
      totalOrders: orders.length,
      newOrders,
      totalSurveys: surveys.length,
      newSurveys,
      totalEnquiries: enquiries.length,
      newEnquiries,
      delivered,
      todayDeliveries,
      pending: newOrders + newSurveys + newEnquiries,
    };
  }, [orders, surveys, enquiries]);

  const updateOrderStatus = async (id: string, status: OrderRow['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    try {
      await syncUpdateOrderStatus(id, status);
    } catch (error) {
      console.error(error);
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: o.status } : o)));
    }
  };
  const updateSurveyStatus = async (id: string, status: SurveyRow['status']) => {
    setSurveys((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    try {
      await syncUpdateSurveyStatus(id, status);
    } catch (error) {
      console.error(error);
      setSurveys((prev) => prev.map((s) => (s.id === id ? { ...s, status: s.status } : s)));
    }
  };
  const updateEnquiryStatus = async (id: string, status: EnquiryRow['status']) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    try {
      await syncUpdateEnquiryStatus(id, status);
    } catch (error) {
      console.error(error);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status: e.status } : e)));
    }
  };

  const TABS: { id: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', icon: ShoppingBasket, badge: stats.newOrders },
    { id: 'surveys', label: 'Surveys', icon: ClipboardList, badge: stats.newSurveys },
    { id: 'enquiries', label: 'Enquiries', icon: MessageSquare, badge: stats.newEnquiries },
    { id: 'daily_prices', label: 'Daily Prices', icon: TrendingUp },
    { id: 'bulk_customers', label: 'Bulk Customers', icon: Store },
    { id: 'franchisee_network', label: 'Franchisee P&L (60/40 Share)', icon: Store },
    ...(isSuperAdmin
      ? [{ id: 'superadmin' as Tab, label: 'Access & Role Manager (Owner)', icon: ShieldCheck }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-[4rem] w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-0 lg:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(PATHS.home)} className="flex items-center gap-2.5" aria-label="Back to website">
              <Wordmark />
            </button>
            <span className="hidden h-6 w-px bg-ink-200 sm:block" />
            <span className="hidden font-display text-sm font-bold uppercase tracking-wider text-ink-500 sm:block">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Super Admin / Staff Feature Visualizer Mode Toggle */}
            <button
              onClick={() => handleToggleMock(!mockActive)}
              className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-bold transition-all border ${
                mockActive
                  ? 'bg-amber-50 text-amber-900 border-amber-300 shadow-sm'
                  : 'bg-white text-ink-600 border-ink-200 hover:bg-ink-50'
              }`}
              title="Toggle to populate all sections with rich mock data to visualize and experience full website functionality"
            >
              <Sparkles className={`h-4 w-4 ${mockActive ? 'text-amber-600 animate-spin' : 'text-ink-400'}`} />
              <span className="hidden md:inline">Feature Experience Mode:</span>
              <span className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-extrabold ${
                mockActive ? 'bg-amber-600 text-white' : 'bg-ink-100 text-ink-600'
              }`}>
                {mockActive ? 'Active (Populated)' : 'Off (Live DB)'}
              </span>
            </button>

            <button
              onClick={loadAll}
              className="btn-ghost text-sm"
              title="Refresh data"
            >
              <TrendingUp className="h-4 w-4" /> Refresh
            </button>
            <button onClick={onSignOut} className="btn-outline px-4 py-2 text-sm">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="mb-8 flex gap-1 overflow-x-auto rounded-2xl border border-ink-100 bg-white p-1.5 shadow-soft">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  // Ensure any open detail drawer from another tab is dismissed
                  window.dispatchEvent(new CustomEvent('jvlsd:close_details'));
                }}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  active ? 'bg-brand-700 text-white shadow-soft' : 'text-ink-600 hover:bg-ink-50'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
                {t.badge ? (
                  <span
                    className={`ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'bg-accent-100 text-accent-700'
                    }`}
                  >
                    {t.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {loadError && (
          <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 p-5 text-red-700">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="text-sm">{loadError}</p>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-24 text-ink-500">
            <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
            <span className="ml-3">Loading dashboard…</span>
          </div>
        ) : (
          <>
            {tab === 'overview' && (
              <>
                <Overview
                  stats={stats}
                  orders={orders}
                  surveys={surveys}
                  enquiries={enquiries}
                  onJump={setTab}
                  onSelectOrder={(order) => setActiveDetail({ type: 'order', data: order })}
                />
                <AdminOpsSuite />
              </>
            )}
            {tab === 'orders' && (
              <OrdersPanel
                orders={orders}
                onUpdate={updateOrderStatus}
                onSelectOrder={(order) => setActiveDetail({ type: 'order', data: order })}
              />
            )}
            {tab === 'surveys' && (
              <SurveysPanel
                surveys={surveys}
                onUpdate={updateSurveyStatus}
                onSelectSurvey={(survey) => setActiveDetail({ type: 'survey', data: survey })}
              />
            )}
            {tab === 'daily_prices' && <DailyPriceEditorPanel />}
            {tab === 'bulk_customers' && <BulkCustomersPanel />}
            {tab === 'enquiries' && (
              <EnquiriesPanel
                enquiries={enquiries}
                onUpdate={updateEnquiryStatus}
                onSelectEnquiry={(enquiry) => setActiveDetail({ type: 'enquiry', data: enquiry })}
              />
            )}
            {tab === 'franchisee_network' && (
              <FranchiseeNetworkPanel orders={orders} />
            )}
            {tab === 'superadmin' && isSuperAdmin && (
              <SuperAdminAccessPanel />
            )}
          </>
        )}
      </div>

      {/* Global Root Detail Drawer Modal */}
      {activeDetail && (
        <DetailDrawer
          title={
            activeDetail.type === 'order'
              ? 'Order details'
              : activeDetail.type === 'survey'
              ? 'Survey response'
              : 'Enquiry details'
          }
          onClose={() => setActiveDetail(null)}
        >
          {activeDetail.type === 'order' && (
            <OrderDetail
              order={activeDetail.data}
              onUpdate={(s) => {
                updateOrderStatus(activeDetail.data.id, s);
                setActiveDetail({ type: 'order', data: { ...activeDetail.data, status: s } });
              }}
            />
          )}
          {activeDetail.type === 'survey' && (
            <SurveyDetail
              survey={activeDetail.data}
              onUpdate={(s) => {
                updateSurveyStatus(activeDetail.data.id, s);
                setActiveDetail({ type: 'survey', data: { ...activeDetail.data, status: s } });
              }}
            />
          )}
          {activeDetail.type === 'enquiry' && (
            <EnquiryDetail
              enquiry={activeDetail.data}
              onUpdate={(s) => {
                updateEnquiryStatus(activeDetail.data.id, s);
                setActiveDetail({ type: 'enquiry', data: { ...activeDetail.data, status: s } });
              }}
            />
          )}
        </DetailDrawer>
      )}
    </div>
  );
}

/* ---------- Overview ---------- */

function Overview({
  stats,
  orders,
  surveys,
  enquiries,
  profilesCount = 0,
  onJump,
  onSelectOrder,
}: {
  stats: {
    totalOrders: number; newOrders: number;
    totalSurveys: number; newSurveys: number;
    totalEnquiries: number; newEnquiries: number;
    delivered: number; todayDeliveries: number; pending: number;
  };
  orders: OrderRow[];
  surveys: SurveyRow[];
  enquiries: EnquiryRow[];
  profilesCount?: number;
  onJump: (t: Tab) => void;
  onSelectOrder: (order: OrderRow) => void;
}) {
  const [timelineScope, setTimelineScope] = useState<'all' | 'today' | 'this_month' | 'this_year'>('all');

  const filteredOrders = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const thisMonthStr = new Date().toISOString().slice(0, 7);
    const thisYearStr = String(new Date().getFullYear());

    if (timelineScope === 'today') {
      return orders.filter((o) => (o.expected_delivery || o.created_at)?.startsWith(todayStr));
    }
    if (timelineScope === 'this_month') {
      return orders.filter((o) => (o.expected_delivery || o.created_at)?.startsWith(thisMonthStr));
    }
    if (timelineScope === 'this_year') {
      return orders.filter((o) => (o.expected_delivery || o.created_at)?.startsWith(thisYearStr));
    }
    return orders;
  }, [orders, timelineScope]);

  // Master Franchisee Backend Royalty Calculation:
  // Rule: ₹1 per active subscribed member per qualifying day.
  // Multiple orders from the same member on the same day generate only ₹1.
  // Orders from the same member on different days generate separate ₹1 entries.
  // Guest orders (no user_id) generate ₹0.
  const masterFranchiseeRoyalty = useMemo(() => {
    const dailyMemberPairs = new Set<string>();
    const eligibleOrders = filteredOrders.filter((o) => o.status !== 'cancelled' && o.user_id);

    eligibleOrders.forEach((o) => {
      const orderDate = (o.created_at || o.expected_delivery || new Date().toISOString()).slice(0, 10);
      const key = `${o.user_id}_${orderDate}`;
      dailyMemberPairs.add(key);
    });

    const uniqueMembers = new Set(eligibleOrders.map((o) => o.user_id)).size;
    const qualifyingMemberDays = dailyMemberPairs.size;

    return {
      uniqueMembers,
      qualifyingMemberDays,
      totalOrdersPlaced: filteredOrders.filter((o) => o.status !== 'cancelled').length,
      payoutDueRupees: qualifyingMemberDays * 1.00, // ₹1 per active subscribed member per qualifying day
    };
  }, [filteredOrders]);

  const recentOrders = filteredOrders.slice(0, 6);
  const cards = [
    { label: 'Total orders', value: filteredOrders.length, sub: `${filteredOrders.filter((o) => o.status === 'new').length} new`, icon: ShoppingBasket, tab: 'orders' as Tab, tone: 'brand' },
    { label: 'Survey responses', value: stats.totalSurveys, sub: `${stats.newSurveys} new`, icon: ClipboardList, tab: 'surveys' as Tab, tone: 'gold' },
    { label: 'Enquiries', value: stats.totalEnquiries, sub: `${stats.newEnquiries} new`, icon: MessageSquare, tab: 'enquiries' as Tab, tone: 'accent' },
    { label: 'Deliveries today', value: stats.todayDeliveries, sub: `${stats.delivered} delivered all-time`, icon: Truck, tab: 'orders' as Tab, tone: 'brand' },
  ];

  return (
    <div className="space-y-8">
      {/* Quick Timeline Selector for Overview Analytics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-brand-700" />
          <span className="font-display text-sm font-bold text-ink-950">Analytics Horizon:</span>
          <span className="text-xs text-ink-500">Filter key metrics by specific periods</span>
        </div>
        <div className="inline-flex rounded-xl bg-ink-100 p-1">
          {[
            { id: 'all', label: 'All-Time' },
            { id: 'today', label: 'Today' },
            { id: 'this_month', label: 'This Month' },
            { id: 'this_year', label: 'This Year' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTimelineScope(t.id as any)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                timelineScope === t.id
                  ? 'bg-white text-brand-800 shadow-soft'
                  : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pending banner */}
      {/* Pending banner */}
      {stats.pending > 0 && (
        <div className="flex items-center gap-4 rounded-2xl border border-accent-200 bg-accent-50 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white">
            <Inbox className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="font-display text-base font-bold text-accent-800">
              {stats.pending} item{stats.pending === 1 ? '' : 's'} need attention
            </p>
            <p className="text-sm text-accent-700">
              {stats.newOrders} new order{stats.newOrders === 1 ? '' : 's'},{' '}
              {stats.newSurveys} new survey{stats.newSurveys === 1 ? '' : 'ies'},{' '}
              {stats.newEnquiries} new enquir{stats.newEnquiries === 1 ? 'y' : 'ies'}.
            </p>
          </div>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <button
            key={c.label}
            onClick={() => onJump(c.tab)}
            className="group card p-6 text-left transition-all hover:shadow-lift"
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  c.tone === 'brand' ? 'bg-brand-50 text-brand-700'
                  : c.tone === 'gold' ? 'bg-gold-50 text-gold-700'
                  : 'bg-accent-50 text-accent-700'
                }`}
              >
                <c.icon className="h-5 w-5" />
              </span>
              <ChevronRight className="h-5 w-5 text-ink-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-600" />
            </div>
            <p className="mt-4 font-display text-3xl font-bold text-ink-950">{c.value}</p>
            <p className="mt-1 text-sm font-semibold text-ink-700">{c.label}</p>
            <p className="mt-0.5 text-xs text-ink-500">{c.sub}</p>
          </button>
        ))}
      </div>

      {/* Master Franchisee Backend Royalty Calculation Banner */}
      <div className="rounded-3xl border border-gold-300/60 bg-gradient-to-r from-forest-900 via-brand-950 to-ink-950 p-6 sm:p-7 text-white shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-400/20 text-gold-300 border border-gold-400/30">
              <BadgeIndianRupee className="h-6 w-6 text-gold-300" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gold-400/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-300 border border-gold-400/40">
                  Backend Franchisee Royalty Model
                </span>
                <span className="text-xs text-emerald-200/80 font-mono">Rule: ₹1 / active subscribed member / qualifying day</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                Master Franchisee Royalty Ledger
              </h3>
              <p className="mt-1 max-w-2xl text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                Backend calculated fee payable to Master Franchisee: strictly ₹1 per active subscribed member per qualifying day in ({timelineScope.replace('_', ' ')}). Multiple orders from the same member on the same day generate only ₹1; orders on separate days generate separate entries.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center min-w-[7.5rem] backdrop-blur-md shadow-soft">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-gold-300">Member-Days</p>
              <p className="mt-0.5 font-display text-2xl font-black text-white">{masterFranchiseeRoyalty.qualifyingMemberDays}</p>
              <p className="text-[10px] text-emerald-100/70">{masterFranchiseeRoyalty.uniqueMembers} members</p>
            </div>
            <div className="rounded-2xl border border-gold-400/40 bg-gold-500/20 px-5 py-3 text-center min-w-[8.5rem] backdrop-blur-md shadow-soft">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-gold-300">Royalty Payable</p>
              <p className="mt-0.5 font-display text-2xl font-black text-gold-200">₹{masterFranchiseeRoyalty.payoutDueRupees.toFixed(2)}</p>
              <p className="text-[10px] text-gold-300/80">@ ₹1 / member-day</p>
            </div>
            <button
              type="button"
              onClick={() => {
                // Generate CSV matching the exact ledger rule: (Member ID + Qualifying Order Date)
                const processedKeys = new Set<string>();
                const rows: string[][] = [
                  ['Ledger ID', 'Member ID', 'Customer Name', 'Phone', 'Qualifying Order Date', 'Order Reference', 'Royalty (INR)', 'Status']
                ];

                filteredOrders
                  .filter((o) => o.status !== 'cancelled' && o.user_id)
                  .forEach((o) => {
                    const orderDate = (o.created_at || o.expected_delivery || new Date().toISOString()).slice(0, 10);
                    const idempotencyKey = `MF_${o.user_id}_${orderDate}`;
                    if (!processedKeys.has(idempotencyKey)) {
                      processedKeys.add(idempotencyKey);
                      rows.push([
                        idempotencyKey,
                        o.user_id || '',
                        o.customer_name,
                        o.mobile,
                        orderDate,
                        o.id,
                        '1.00',
                        'Payable',
                      ]);
                    }
                  });

                const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
                const encodedUri = encodeURI(csvContent);
                const link = document.createElement('a');
                link.setAttribute('href', encodedUri);
                link.setAttribute('download', `Master_Franchisee_Royalty_Report_${timelineScope}.csv`);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="rounded-2xl border border-gold-400/50 bg-gold-400/20 px-4 py-3 text-xs font-bold text-gold-200 hover:bg-gold-400/30 transition-colors flex items-center gap-1.5"
              title="Download Master Franchisee Royalty Audit CSV"
            >
              <Download className="h-4 w-4" /> Download Audit CSV
            </button>
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-ink-950">Recent orders</h2>
          <button onClick={() => onJump('orders')} className="text-sm font-semibold text-brand-700 hover:text-brand-800">
            View all
          </button>
        </div>
        {recentOrders.length === 0 ? (
          <EmptyState icon={ShoppingBasket} message="No orders yet." />
        ) : (
          <ul className="mt-4 divide-y divide-ink-100">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-ink-900">{o.customer_name}</p>
                  <p className="text-xs text-ink-500">
                    {o.items.length} item{o.items.length === 1 ? '' : 's'} ·{' '}
                    {o.mode === 'next_day' ? 'Next-day pre-order' : 'Same-day'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-ink-500 sm:block">
                    {fmtDate(o.expected_delivery)}
                  </span>
                  <StatusBadge status={o.status} />
                  <button
                    onClick={() => onSelectOrder(o)}
                    className="rounded-lg px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    Details
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ---------- Orders panel ---------- */

function OrdersPanel({
  orders,
  onUpdate: _onUpdate,
  onSelectOrder,
}: {
  orders: OrderRow[];
  onUpdate: (id: string, s: OrderRow['status']) => void;
  onSelectOrder: (order: OrderRow) => void;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | OrderRow['status']>('all');

  // Advanced Date / Month / Year Filters
  const [dateFilterType, setDateFilterType] = useState<'all' | 'specific_date' | 'month' | 'year'>('all');
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [selectedMonth, setSelectedMonth] = useState<string>(() => new Date().toISOString().slice(0, 7));
  const [selectedYear, setSelectedYear] = useState<string>(() => String(new Date().getFullYear()));

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (filter !== 'all' && o.status !== filter) return false;

      // Date / Month / Year filtering against expected_delivery or created_at
      const targetDate = o.expected_delivery || o.created_at?.slice(0, 10) || '';
      if (dateFilterType === 'specific_date' && selectedDate) {
        if (!targetDate.startsWith(selectedDate)) return false;
      } else if (dateFilterType === 'month' && selectedMonth) {
        if (!targetDate.startsWith(selectedMonth)) return false;
      } else if (dateFilterType === 'year' && selectedYear) {
        if (!targetDate.startsWith(selectedYear)) return false;
      }

      if (query) {
        const q = query.toLowerCase();
        return (
          o.customer_name.toLowerCase().includes(q) ||
          o.mobile.includes(q) ||
          o.address.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, query, filter, dateFilterType, selectedDate, selectedMonth, selectedYear]);

  const handleResetDateFilters = () => {
    setDateFilterType('all');
  };

  const exportProcurementCSV = () => {
    // Aggregate total kilograms and counts across all active/new filtered orders
    const summary: Record<string, { qty: number; unit: string }> = {};
    filtered.forEach((o) => {
      if (o.status !== 'cancelled') {
        o.items.forEach((it) => {
          if (!summary[it.name]) {
            summary[it.name] = { qty: 0, unit: it.unit };
          }
          summary[it.name].qty = Math.round((summary[it.name].qty + it.quantity) * 100) / 100;
        });
      }
    });

    const rows = [
      ['Produce Item', 'Required Quantity', 'Unit'],
      ...Object.entries(summary).map(([name, data]) => [name, String(data.qty), data.unit]),
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const filterSuffix = dateFilterType === 'specific_date' ? selectedDate : dateFilterType === 'month' ? selectedMonth : dateFilterType === 'year' ? selectedYear : 'All';
    link.setAttribute('download', `JVLSD_Morning_Procurement_${filterSuffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <PanelShell
      title="Orders"
      count={orders.length}
      query={query}
      setQuery={setQuery}
      filter={filter}
      setFilter={setFilter}
      filterOptions={[
        { value: 'all', label: 'All Statuses' },
        { value: 'new', label: 'New' },
        { value: 'confirmed', label: 'Confirmed' },
        { value: 'delivered', label: 'Delivered' },
        { value: 'cancelled', label: 'Cancelled' },
      ]}
      dateFilterType={dateFilterType}
      setDateFilterType={setDateFilterType}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      selectedMonth={selectedMonth}
      setSelectedMonth={setSelectedMonth}
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      onResetDateFilters={handleResetDateFilters}
      icon={ShoppingBasket}
      empty="No orders match your filters."
      filteredCount={filtered.length}
    >
      <div className="mb-4 flex justify-end px-4">
        <button
          type="button"
          onClick={exportProcurementCSV}
          className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-100 transition-colors shadow-soft"
          title="Export total quantities required for morning dispatch"
        >
          <FileSpreadsheet className="h-4 w-4 text-brand-600" /> Export Morning Packing Sheet (CSV)
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Mode</th>
              <th className="hidden px-4 py-3 sm:table-cell">Items</th>
              <th className="hidden px-4 py-3 md:table-cell">Delivery</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {filtered.map((o) => (
              <tr key={o.id} className="hover:bg-ink-50/60">
                <td className="px-4 py-3">
                  <p className="font-semibold text-ink-900">{o.customer_name}</p>
                  <p className="text-xs text-ink-500">{o.mobile}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    o.mode === 'next_day' ? 'bg-brand-50 text-brand-700' : 'bg-gold-100 text-gold-800'
                  }`}>
                    {o.mode === 'next_day' ? <CalendarClock className="h-3 w-3" /> : <Truck className="h-3 w-3" />}
                    {o.mode === 'next_day' ? 'Next-day' : 'Same-day'}
                  </span>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell text-ink-700">
                  {o.items.length} item{o.items.length === 1 ? '' : 's'}
                </td>
                <td className="hidden px-4 py-3 md:table-cell text-ink-600">
                  {fmtDate(o.expected_delivery)}
                </td>
                <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onSelectOrder(o)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelShell>
  );
}

function OrderDetail({ order, onUpdate }: { order: OrderRow; onUpdate: (s: OrderRow['status']) => void }) {
  const statuses: OrderRow['status'][] = ['new', 'confirmed', 'delivered', 'cancelled'];
  return (
    <div className="space-y-6">
      {/* Order Header Summary Card */}
      <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-md">
              Order #{order.id.slice(-6)}
            </span>
            <h4 className="mt-1 font-display text-xl font-bold text-ink-950">{order.customer_name}</h4>
            <p className="mt-0.5 text-xs text-ink-600 font-mono">Mobile: {order.mobile}</p>
          </div>
          <div>
            <StatusBadge status={order.status} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={Phone} label="Mobile" value={order.mobile} href={`tel:${order.mobile}`} />
        </div>
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={MapPin} label="Delivery Address" value={order.address} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InfoTile icon={order.mode === 'next_day' ? CalendarClock : Truck} label="Fulfillment Pipeline" value={order.mode === 'next_day' ? 'Next-day pre-order (100% Availability)' : 'Same-day order (3km radius)'} />
        <InfoTile icon={Sun} label="Delivery Schedule" value={fmtDate(order.expected_delivery)} />
      </div>

      {order.notes && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" /> Customer Packing Instructions
          </p>
          <p className="mt-1 text-xs sm:text-sm text-ink-800 leading-relaxed italic">"{order.notes}"</p>
        </div>
      )}

      {order.feedback && (
        <div className="rounded-2xl border border-brand-200 bg-emerald-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-900 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-brand-600" /> Customer Delivery &amp; Quality Feedback
            </p>
            <span className="text-[10px] text-ink-500 font-medium">
              Submitted: {new Date(order.feedback.created_at).toLocaleDateString('en-IN')}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            <div className="rounded-xl bg-white p-2.5 border border-ink-100 text-center shadow-soft">
              <span className="text-[10px] font-bold text-ink-500 uppercase">Produce Freshness</span>
              <p className="text-sm font-black text-amber-500 mt-0.5">{'★'.repeat(order.feedback.item_quality_rating)}{'☆'.repeat(5 - order.feedback.item_quality_rating)}</p>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-ink-100 text-center shadow-soft">
              <span className="text-[10px] font-bold text-ink-500 uppercase">Service &amp; Care</span>
              <p className="text-sm font-black text-amber-500 mt-0.5">{'★'.repeat(order.feedback.service_rating)}{'☆'.repeat(5 - order.feedback.service_rating)}</p>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-ink-100 text-center shadow-soft">
              <span className="text-[10px] font-bold text-ink-500 uppercase">Punctuality</span>
              <p className="text-sm font-black text-amber-500 mt-0.5">{'★'.repeat(order.feedback.delivery_punctuality_rating)}{'☆'.repeat(5 - order.feedback.delivery_punctuality_rating)}</p>
            </div>
            <div className="rounded-xl bg-white p-2.5 border border-ink-100 text-center shadow-soft">
              <span className="text-[10px] font-bold text-ink-500 uppercase">Packaging</span>
              <p className="text-sm font-black text-amber-500 mt-0.5">{'★'.repeat(order.feedback.packaging_rating)}{'☆'.repeat(5 - order.feedback.packaging_rating)}</p>
            </div>
          </div>
          {order.feedback.comment && (
            <p className="mt-3 text-xs sm:text-sm text-ink-800 bg-white p-3 rounded-xl border border-ink-100 italic">
              "{order.feedback.comment}"
            </p>
          )}
        </div>
      )}

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Morning Delivery Basket Items ({order.items.length})</h4>
        <ul className="divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white shadow-soft overflow-hidden">
          {order.items.map((it) => (
            <li key={it.id} className="flex items-center justify-between px-4 py-3 text-xs sm:text-sm">
              <span className="font-semibold text-ink-900">{it.name}</span>
              <span className="text-brand-800 font-bold bg-brand-50 px-2.5 py-1 rounded-lg">
                {it.quantity} {it.unit}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-2 border-t border-ink-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Update Order Status</h4>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => onUpdate(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all shadow-soft ${
                order.status === s
                  ? 'bg-brand-700 text-white ring-2 ring-brand-300'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              }`}
            >
              Mark as {s}
            </button>
          ))}
        </div>
      </div>

      {/* Undelivered Incident & Cancellation Actions */}
      <div className="pt-3 border-t border-ink-100 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
          <span>⚠️</span> Delivery Exception &amp; Refund Management
        </h4>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={async () => {
              if (window.confirm(`Log undelivered attempt for ${order.customer_name} due to non-availability with no instructions? If repeated 3 times in a quarter or >5 in a year, account is automatically placed under a 6-month lien observation with ₹100/₹150 delivery fee.`)) {
                const updatedLien = await recordUndeliveredIncident(order);
                alert(`Undelivered incidence recorded. Total incidents: ${updatedLien.incidents.length}. Status: ${updatedLien.is_cautious_marked ? 'BE CAUTIOUS (Lien Active)' : 'Normal observation'}.`);
                onUpdate('cancelled');
              }
            }}
            className="rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 text-xs font-bold text-rose-800 transition-all shadow-2xs"
          >
            Mark Undelivered (Non-Availability / No Instructions)
          </button>

          {order.status !== 'cancelled' && (
            <button
              type="button"
              onClick={async () => {
                if (window.confirm(`Cancel order #${order.id.slice(-6)}? This will account for any discount refund deduction while keeping delivery charges strictly non-refundable.`)) {
                  const refund = await cancelOrderWithAccounting(order.id, 'Store Admin');
                  alert(`Order cancelled. Net produce refund of ₹${refund?.net_refund_credited.toFixed(2)} processed. Retained delivery charge: ₹${refund?.delivery_charge_retained}.`);
                  onUpdate('cancelled');
                }
              }}
              className="rounded-xl border border-ink-200 bg-white hover:bg-ink-50 px-3.5 py-2 text-xs font-bold text-ink-700 transition-all shadow-2xs"
            >
              Cancel Order with Accounting
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Surveys panel ---------- */

function SurveysPanel({
  surveys,
  onUpdate: _onUpdate,
  onSelectSurvey,
}: {
  surveys: SurveyRow[];
  onUpdate: (id: string, s: SurveyRow['status']) => void;
  onSelectSurvey: (survey: SurveyRow) => void;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | SurveyRow['status']>('all');

  // Time filters for surveys
  const [dateFilterType, setDateFilterType] = useState<'all' | 'specific_date' | 'month' | 'year'>('all');
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [selectedMonth, setSelectedMonth] = useState<string>(() => new Date().toISOString().slice(0, 7));
  const [selectedYear, setSelectedYear] = useState<string>(() => String(new Date().getFullYear()));

  const filtered = useMemo(() => {
    return surveys.filter((s) => {
      if (filter !== 'all' && s.status !== filter) return false;

      const targetDate = s.created_at?.slice(0, 10) || '';
      if (dateFilterType === 'specific_date' && selectedDate) {
        if (!targetDate.startsWith(selectedDate)) return false;
      } else if (dateFilterType === 'month' && selectedMonth) {
        if (!targetDate.startsWith(selectedMonth)) return false;
      } else if (dateFilterType === 'year' && selectedYear) {
        if (!targetDate.startsWith(selectedYear)) return false;
      }

      if (query) {
        const q = query.toLowerCase();
        return (
          s.customer_name.toLowerCase().includes(q) ||
          s.mobile.includes(q) ||
          s.address.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [surveys, query, filter, dateFilterType, selectedDate, selectedMonth, selectedYear]);

  return (
    <PanelShell
      title="Survey responses"
      count={surveys.length}
      query={query}
      setQuery={setQuery}
      filter={filter}
      setFilter={setFilter}
      filterOptions={[
        { value: 'all', label: 'All Statuses' },
        { value: 'new', label: 'New' },
        { value: 'reviewed', label: 'Reviewed' },
      ]}
      dateFilterType={dateFilterType}
      setDateFilterType={setDateFilterType}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      selectedMonth={selectedMonth}
      setSelectedMonth={setSelectedMonth}
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      onResetDateFilters={() => setDateFilterType('all')}
      icon={ClipboardList}
      empty="No survey responses match your filters."
      filteredCount={filtered.length}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
              <th className="px-4 py-3">Customer</th>
              <th className="hidden px-4 py-3 sm:table-cell">Family</th>
              <th className="hidden px-4 py-3 md:table-cell">Products</th>
              <th className="hidden px-4 py-3 md:table-cell">Delivery pref</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-ink-50/60">
                <td className="px-4 py-3">
                  <p className="font-semibold text-ink-900">{s.customer_name}</p>
                  <p className="text-xs text-ink-500">{s.mobile}</p>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell text-ink-700">{s.family_members}</td>
                <td className="hidden px-4 py-3 md:table-cell text-ink-600">{s.selections.length}</td>
                <td className="hidden px-4 py-3 md:table-cell text-ink-600">{s.delivery_preference}</td>
                <td className="px-4 py-3"><StatusBadge status={s.status} /></td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onSelectSurvey(s)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelShell>
  );
}

function SurveyDetail({ survey, onUpdate }: { survey: SurveyRow; onUpdate: (s: SurveyRow['status']) => void }) {
  const byCategory = useMemo(() => {
    const groups: Record<string, typeof survey.selections> = { vegetable: [], fruit: [], milk: [] };
    survey.selections.forEach((it) => {
      if (groups[it.category]) groups[it.category].push(it);
    });
    return groups;
  }, [survey]);

  const catIcon = (c: string) => (c === 'vegetable' ? Leaf : c === 'fruit' ? Apple : Milk);

  return (
    <div className="space-y-6">
      {/* Customer Header Summary Card */}
      <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-md">
              Survey Submission #{survey.id.slice(-6)}
            </span>
            <h4 className="mt-1 font-display text-xl font-bold text-ink-950">{survey.customer_name}</h4>
            <p className="mt-0.5 text-xs text-ink-600 font-mono">Mobile: {survey.mobile}</p>
          </div>
          <div>
            <StatusBadge status={survey.status} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={Phone} label="Mobile" value={survey.mobile} href={`tel:${survey.mobile}`} />
        </div>
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={MapPin} label="Delivery Address" value={survey.address} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InfoTile icon={Users} label="Family members" value={String(survey.family_members)} />
        <InfoTile icon={CalendarClock} label="Delivery preference" value={survey.delivery_preference} />
      </div>

      {survey.notes && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" /> Customer Nutritional &amp; Delivery Notes
          </p>
          <p className="mt-1 text-xs sm:text-sm text-ink-800 leading-relaxed italic">"{survey.notes}"</p>
        </div>
      )}

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Preferred Fresh Daily Produce Baskets</h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {(['vegetable', 'fruit', 'milk'] as const).map((cat) => {
            const items = byCategory[cat];
            if (!items || items.length === 0) return null;
            const Icon = catIcon(cat);
            return (
              <div key={cat} className="rounded-2xl border border-ink-100 bg-white shadow-soft overflow-hidden">
                <p className="flex items-center gap-2 border-b border-ink-100 bg-ink-50/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink-600">
                  <Icon className="h-4 w-4 text-brand-600" /> {cat}s ({items.length})
                </p>
                <ul className="divide-y divide-ink-50">
                  {items.map((it) => (
                    <li key={it.id} className="flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm">
                      <span className="font-semibold text-ink-900">{it.name}</span>
                      <span className="text-ink-600 font-medium">
                        {it.quantity} {it.unit} · <span className="capitalize text-brand-700 font-bold">{it.frequency}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-2 border-t border-ink-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Update Operational Status</h4>
        <div className="flex flex-wrap gap-2">
          {(['new', 'reviewed'] as SurveyRow['status'][]).map((s) => (
            <button
              key={s}
              onClick={() => onUpdate(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all shadow-soft ${
                survey.status === s
                  ? 'bg-brand-700 text-white ring-2 ring-brand-300'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              }`}
            >
              Mark as {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Enquiries panel ---------- */

function EnquiriesPanel({
  enquiries,
  onUpdate: _onUpdate,
  onSelectEnquiry,
}: {
  enquiries: EnquiryRow[];
  onUpdate: (id: string, s: EnquiryRow['status']) => void;
  onSelectEnquiry: (enquiry: EnquiryRow) => void;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | EnquiryRow['status']>('all');

  // Time filters for enquiries
  const [dateFilterType, setDateFilterType] = useState<'all' | 'specific_date' | 'month' | 'year'>('all');
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [selectedMonth, setSelectedMonth] = useState<string>(() => new Date().toISOString().slice(0, 7));
  const [selectedYear, setSelectedYear] = useState<string>(() => String(new Date().getFullYear()));

  const filtered = useMemo(() => {
    return enquiries.filter((e) => {
      if (filter !== 'all' && e.status !== filter) return false;

      const targetDate = e.created_at?.slice(0, 10) || '';
      if (dateFilterType === 'specific_date' && selectedDate) {
        if (!targetDate.startsWith(selectedDate)) return false;
      } else if (dateFilterType === 'month' && selectedMonth) {
        if (!targetDate.startsWith(selectedMonth)) return false;
      } else if (dateFilterType === 'year' && selectedYear) {
        if (!targetDate.startsWith(selectedYear)) return false;
      }

      if (query) {
        const q = query.toLowerCase();
        return (
          e.name.toLowerCase().includes(q) ||
          e.phone.includes(q) ||
          e.subject.toLowerCase().includes(q) ||
          (e.email ?? '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [enquiries, query, filter, dateFilterType, selectedDate, selectedMonth, selectedYear]);

  return (
    <PanelShell
      title="Contact enquiries"
      count={enquiries.length}
      query={query}
      setQuery={setQuery}
      filter={filter}
      setFilter={setFilter}
      filterOptions={[
        { value: 'all', label: 'All Statuses' },
        { value: 'new', label: 'New' },
        { value: 'resolved', label: 'Resolved' },
      ]}
      dateFilterType={dateFilterType}
      setDateFilterType={setDateFilterType}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      selectedMonth={selectedMonth}
      setSelectedMonth={setSelectedMonth}
      selectedYear={selectedYear}
      setSelectedYear={setSelectedYear}
      onResetDateFilters={() => setDateFilterType('all')}
      icon={MessageSquare}
      empty="No enquiries match your filters."
      filteredCount={filtered.length}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
              <th className="px-4 py-3">Name</th>
              <th className="hidden px-4 py-3 sm:table-cell">Subject</th>
              <th className="hidden px-4 py-3 md:table-cell">Contact</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {filtered.map((e) => (
              <tr key={e.id} className="hover:bg-ink-50/60">
                <td className="px-4 py-3">
                  <p className="font-semibold text-ink-900">{e.name}</p>
                  <p className="text-xs text-ink-500 sm:hidden">{e.subject}</p>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell text-ink-700">{e.subject}</td>
                <td className="hidden px-4 py-3 md:table-cell text-ink-600">
                  <p>{e.phone}</p>
                  {e.email && <p className="text-xs text-ink-400">{e.email}</p>}
                </td>
                <td className="px-4 py-3"><StatusBadge status={e.status} /></td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onSelectEnquiry(e)}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelShell>
  );
}

function EnquiryDetail({ enquiry, onUpdate }: { enquiry: EnquiryRow; onUpdate: (s: EnquiryRow['status']) => void }) {
  return (
    <div className="space-y-6">
      {/* Enquiry Header Summary Card */}
      <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded-md">
              Enquiry #{enquiry.id.slice(-6)}
            </span>
            <h4 className="mt-1 font-display text-xl font-bold text-ink-950">{enquiry.name}</h4>
            <p className="mt-0.5 text-xs text-ink-600 font-mono">Mobile: {enquiry.phone}</p>
          </div>
          <div>
            <StatusBadge status={enquiry.status} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={Phone} label="Phone" value={enquiry.phone} href={`tel:${enquiry.phone}`} />
        </div>
        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={Mail} label="Email" value={enquiry.email || '—'} href={enquiry.email ? `mailto:${enquiry.email}` : undefined} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
          <InfoRow icon={MessageSquare} label="Subject" value={enquiry.subject} />
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Message Content</h4>
        <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-4 text-sm leading-relaxed text-ink-900 shadow-soft">
          {enquiry.message}
        </div>
      </div>

      <div className="pt-2 border-t border-ink-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink-500 mb-2">Update Enquiry Status</h4>
        <div className="flex flex-wrap gap-2">
          {(['new', 'resolved'] as EnquiryRow['status'][]).map((s) => (
            <button
              key={s}
              onClick={() => onUpdate(s)}
              className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition-all shadow-soft ${
                enquiry.status === s
                  ? 'bg-brand-700 text-white ring-2 ring-brand-300'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              }`}
            >
              Mark as {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Shared bits ---------- */

function PanelShell({
  title,
  count,
  query,
  setQuery,
  filter,
  setFilter,
  filterOptions,
  icon: Icon,
  empty,
  filteredCount,
  dateFilterType,
  setDateFilterType,
  selectedDate,
  setSelectedDate,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
  onResetDateFilters,
  children,
}: {
  title: string;
  count: number;
  query: string;
  setQuery: (v: string) => void;
  filter: 'all' | string;
  setFilter: React.Dispatch<React.SetStateAction<any>>;
  filterOptions: { value: string; label: string }[];
  icon: React.ElementType;
  empty: string;
  filteredCount: number;
  dateFilterType?: 'all' | 'specific_date' | 'month' | 'year';
  setDateFilterType?: (v: 'all' | 'specific_date' | 'month' | 'year') => void;
  selectedDate?: string;
  setSelectedDate?: (v: string) => void;
  selectedMonth?: string;
  setSelectedMonth?: (v: string) => void;
  selectedYear?: string;
  setSelectedYear?: (v: string) => void;
  onResetDateFilters?: () => void;
  children: React.ReactNode;
}) {
  const isEmpty = filteredCount === 0;
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-ink-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-lg font-bold text-ink-950">{title}</h2>
            <p className="text-xs text-ink-500">{count} total (matching filters: {filteredCount})</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              placeholder="Search name, phone…"
              className="w-full rounded-xl border border-ink-200 bg-white py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200 sm:w-56"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search"
            />
          </div>
          <select
            className="rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter by status"
          >
            {filterOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Advanced Datewise / Monthwise / Yearwise Filter Bar */}
      {setDateFilterType && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-brand-50/40 px-5 py-3 border-b border-ink-100 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-brand-900 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-brand-700" /> Time Filter:
            </span>

            {/* Mode selection buttons */}
            <div className="inline-flex rounded-lg bg-ink-200/60 p-0.5">
              {(
                [
                  { id: 'all', label: 'All History' },
                  { id: 'specific_date', label: 'By Date' },
                  { id: 'month', label: 'By Month' },
                  { id: 'year', label: 'By Year' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setDateFilterType(mode.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                    dateFilterType === mode.id
                      ? 'bg-white text-brand-800 shadow-soft'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Inputs based on selected mode */}
            {dateFilterType === 'specific_date' && setSelectedDate && (
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-800 focus:border-brand-600 focus:outline-none"
              />
            )}

            {dateFilterType === 'month' && setSelectedMonth && (
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-800 focus:border-brand-600 focus:outline-none"
              />
            )}

            {dateFilterType === 'year' && setSelectedYear && (
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-medium text-ink-800 focus:border-brand-600 focus:outline-none"
              >
                {[2027, 2026, 2025, 2024].map((yr) => (
                  <option key={yr} value={String(yr)}>{yr}</option>
                ))}
              </select>
            )}
          </div>

          {dateFilterType !== 'all' && onResetDateFilters && (
            <button
              type="button"
              onClick={onResetDateFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-ink-200 bg-white px-2 py-1 text-[11px] font-semibold text-ink-600 hover:bg-ink-100 hover:text-ink-900"
            >
              <RotateCcw className="h-3 w-3" /> Clear Time Filter
            </button>
          )}
        </div>
      )}

      {isEmpty ? (
        <EmptyState icon={Icon} message={empty} />
      ) : (
        children
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: 'bg-accent-100 text-accent-700',
    confirmed: 'bg-brand-100 text-brand-700',
    delivered: 'bg-brand-600 text-white',
    cancelled: 'bg-red-100 text-red-700',
    reviewed: 'bg-ink-200 text-ink-700',
    resolved: 'bg-brand-100 text-brand-700',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${map[status] ?? 'bg-ink-100 text-ink-600'}`}>
      {status === 'delivered' && <Check className="h-3 w-3" />}
      {status}
    </span>
  );
}

function EmptyState({ icon: Icon, message }: { icon: React.ElementType; message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
        <Icon className="h-7 w-7" />
      </span>
      <p className="mt-4 text-sm text-ink-500">{message}</p>
    </div>
  );
}

function DetailDrawer({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Dimmed backdrop - click outside closes the detail modal cleanly */}
      <div
        className="fixed inset-0 bg-ink-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Centered Modal Window with click containment */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col rounded-3xl border border-ink-100 bg-white shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-ink-100 bg-white/95 px-5 sm:px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
            <h3 className="font-display text-lg font-bold text-ink-950">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-100 text-ink-600 hover:bg-ink-200 hover:text-ink-900 transition-colors"
            aria-label="Close details dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Body with smooth custom styling */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 overscroll-contain">
          {children}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value, href }: { icon: React.ElementType; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p>
        {href ? (
          <a href={href} className="block font-semibold text-ink-900 hover:text-brand-700 break-words">{value}</a>
        ) : (
          <p className="font-semibold text-ink-900 break-words">{value}</p>
        )}
      </div>
    </div>
  );
}

function InfoTile({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-ink-50 p-4">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500">
        <Icon className="h-3.5 w-3.5" /> {label}
      </p>
      <p className="mt-1 font-display font-bold text-ink-900">{value}</p>
    </div>
  );
}

function fmtDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

/* ---------- Franchisee Network 60% / 40% Net Profit Share Panel ---------- */

function FranchiseeNetworkPanel({ orders }: { orders: OrderRow[] }) {
  const [stores, setStores] = useState<StoreLocation[]>(AVAILABLE_STORES);
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [activePeriod, setActivePeriod] = useState<string>('2026-11');
  const [showAddStoreModal, setShowAddStoreModal] = useState<boolean>(false);

  // Apartment Complex Declarations State
  const [declarations, setDeclarations] = useState<ApartmentComplexDeclaration[]>([]);
  const [showAddComplexModal, setShowAddComplexModal] = useState<boolean>(false);
  const [complexStoreId, setComplexStoreId] = useState<string>('store_navrangpura');
  const [complexName, setComplexName] = useState<string>('');
  const [complexTotalFlats, setComplexTotalFlats] = useState<number>(100);
  const [complexCoveredFlats, setComplexCoveredFlats] = useState<number>(85);
  const [complexLocality, setComplexLocality] = useState<string>('Navrangpura');
  const [complexPincode, setComplexPincode] = useState<string>('380009');
  const [savingComplex, setSavingComplex] = useState<boolean>(false);

  // Vendor Invoices & Document Verification State
  const [vendorInvoices, setVendorInvoices] = useState<VendorInvoiceDocument[]>([]);
  const [vendorCategoryFilter, setVendorCategoryFilter] = useState<string>('all');
  const [showUploadBillModal, setShowUploadBillModal] = useState<boolean>(false);
  const [newBillVendorName, setNewBillVendorName] = useState<string>('');
  const [newBillCategory, setNewBillCategory] = useState<VendorExpenseCategory>('packaging_material');
  const [newBillInvoiceNo, setNewBillInvoiceNo] = useState<string>('');
  const [newBillGrossAmt, setNewBillGrossAmt] = useState<number>(5000);
  const [newBillGstRate, setNewBillGstRate] = useState<number>(18);
  const [newBillFileType, setNewBillFileType] = useState<'pdf' | 'image'>('pdf');
  const [savingBill, setSavingBill] = useState<boolean>(false);

  // Form for provisioning a new franchisee unit
  const [newStoreName, setNewStoreName] = useState('');
  const [newStoreCode, setNewStoreCode] = useState('');
  const [newStoreCity, setNewStoreCity] = useState('Ahmedabad');
  const [newStoreState, setNewStoreState] = useState('Gujarat');
  const [newStorePincodes, setNewStorePincodes] = useState('');
  const [newStoreOperator, setNewStoreOperator] = useState('');
  const [newStorePhone, setNewStorePhone] = useState('');
  const [newStoreEmail, setNewStoreEmail] = useState('');
  const [savingStore, setSavingStore] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    fetchAllManagedStores().then((s) => {
      if (s && s.length > 0) setStores(s);
    });
    fetchApartmentComplexDeclarations().then((d) => setDeclarations(d));
    fetchVendorInvoices().then((v) => setVendorInvoices(v));
  }, []);

  const handleCreateComplex = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!complexName.trim() || !complexLocality.trim()) return;
    setSavingComplex(true);
    try {
      const parentStore = stores.find((s) => s.id === complexStoreId);
      const decl = await saveApartmentComplexDeclaration({
        franchisee_id: complexStoreId,
        operator_name: parentStore?.operator_name || 'Franchisee Operator',
        complex_name: complexName.trim(),
        total_flats: Number(complexTotalFlats),
        covered_flats: Number(complexCoveredFlats),
        locality: complexLocality.trim(),
        pincode: complexPincode.trim(),
        city: parentStore?.city || 'Ahmedabad',
        state: parentStore?.state || 'Gujarat',
        declaration_date: new Date().toISOString().slice(0, 10),
        confirmation_status: 'confirmed',
        confirmed_by: 'Master Franchisee Operations',
        royalty_rate_per_complex: 1.0, // ₹1 flat per confirmed covered complex
      });
      setDeclarations((prev) => [decl, ...prev]);
      setShowAddComplexModal(false);
      setNotice(`Apartment complex "${decl.complex_name}" declared and confirmed. ₹1 flat monthly royalty accounted.`);
      setComplexName('');
    } catch (err) {
      alert('Failed to save declaration.');
    } finally {
      setSavingComplex(false);
    }
  };

  const handleUploadBill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBillVendorName.trim() || !newBillInvoiceNo.trim()) return;
    setSavingBill(true);
    try {
      const gstAmt = Math.round(((newBillGrossAmt * newBillGstRate) / 100) * 100) / 100;
      const netAmt = Math.round((newBillGrossAmt + gstAmt) * 100) / 100;
      const inv = await uploadAndAnalyzeVendorBill({
        vendor_id: `VND_${Date.now().toString().slice(-4)}`,
        vendor_trade_name: newBillVendorName.trim(),
        category: newBillCategory,
        invoice_number: newBillInvoiceNo.trim(),
        invoice_date: new Date().toISOString().slice(0, 10),
        gross_amount: Number(newBillGrossAmt),
        gst_rate_percent: Number(newBillGstRate),
        gst_amount: gstAmt,
        net_amount: netAmt,
        file_type: newBillFileType,
        auto_captured_data: {
          extracted_vendor_name: newBillVendorName.trim(),
          extracted_invoice_no: newBillInvoiceNo.trim(),
          extracted_total: netAmt,
          confidence_score: 0.96,
        },
        compliance_status: 'verified',
      });
      setVendorInvoices((prev) => [inv, ...prev]);
      setShowUploadBillModal(false);
      setNotice(`Vendor invoice for "${inv.vendor_trade_name}" (${inv.category}) verified & analyzed.`);
      setNewBillVendorName('');
      setNewBillInvoiceNo('');
    } catch (err) {
      alert('Failed to upload bill.');
    } finally {
      setSavingBill(false);
    }
  };

  const cities = useMemo(() => {
    const list = Array.from(new Set(stores.map((s) => s.city)));
    return list;
  }, [stores]);

  const states = useMemo(() => {
    const list = Array.from(new Set(stores.map((s) => s.state)));
    return list;
  }, [stores]);

  const filteredStores = useMemo(() => {
    return stores.filter((s) => {
      if (selectedCity !== 'all' && s.city !== selectedCity) return false;
      if (selectedState !== 'all' && s.state !== selectedState) return false;
      return true;
    });
  }, [stores, selectedCity, selectedState]);

  // Calculate P&L reports for every filtered store with declared complex count
  const storePnLReports: FranchiseeFinancialPeriod[] = useMemo(() => {
    return filteredStores.map((s) => calculateFranchiseeUnitPnL(s, orders, activePeriod, declarations));
  }, [filteredStores, orders, activePeriod, declarations]);

  // Network roll-up totals
  const networkTotals = useMemo(() => {
    return storePnLReports.reduce(
      (acc, r) => ({
        totalOrders: acc.totalOrders + r.total_orders,
        grossRevenue: acc.grossRevenue + r.gross_revenue,
        produceCost: acc.produceCost + r.cost_of_produce_goods,
        packagingCost: acc.packagingCost + (r.packaging_material_expense || 0),
        logisticsCost: acc.logisticsCost + (r.logistics_courier_expense || 0),
        operatingCost: acc.operatingCost + r.operating_expenses,
        wastageCost: acc.wastageCost + (r.wastage_loss_amount || 0),
        returnsRefundsCost: acc.returnsRefundsCost + (r.returns_refunds_amount || 0),
        discountsCost: acc.discountsCost + (r.discounts_given_amount || 0),
        totalExpenses: acc.totalExpenses + r.total_expenses,
        netProfit: acc.netProfit + r.net_profit,
        jvlsdParentShare: acc.jvlsdParentShare + r.jvlsd_parent_share_60,
        unitOperatorsShare: acc.unitOperatorsShare + r.unit_operator_share_40,
        totalDeclaredComplexes: acc.totalDeclaredComplexes + (r.declared_apartment_complexes_count || 0),
        totalFlatRoyaltyPayable: acc.totalFlatRoyaltyPayable + (r.flat_monthly_royalty_payable || 0),
      }),
      {
        totalOrders: 0,
        grossRevenue: 0,
        produceCost: 0,
        packagingCost: 0,
        logisticsCost: 0,
        operatingCost: 0,
        wastageCost: 0,
        returnsRefundsCost: 0,
        discountsCost: 0,
        totalExpenses: 0,
        netProfit: 0,
        jvlsdParentShare: 0,
        unitOperatorsShare: 0,
        totalDeclaredComplexes: 0,
        totalFlatRoyaltyPayable: 0,
      }
    );
  }, [storePnLReports]);

  const handleCreateStore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoreName.trim() || !newStoreCode.trim() || !newStoreCity.trim()) {
      alert('Please fill required store details.');
      return;
    }
    setSavingStore(true);
    try {
      const pinArray = newStorePincodes
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);

      const storeId = `store_${newStoreCode.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now().toString().slice(-4)}`;
      const newLoc: StoreLocation = {
        id: storeId,
        name: newStoreName.trim(),
        code: newStoreCode.trim().toUpperCase(),
        city: newStoreCity.trim(),
        state: newStoreState.trim(),
        pincodes: pinArray.length > 0 ? pinArray : ['380009'],
        operator_name: newStoreOperator.trim() || 'Franchisee Operator',
        operator_phone: newStorePhone.trim() || '9825112233',
        operator_email: newStoreEmail.trim() || `${newStoreCode.toLowerCase()}@jvlsd.in`,
        active: true,
        is_first_unit: false,
        opened_date: new Date().toISOString().slice(0, 10),
      };

      await saveManagedStore(newLoc);
      setStores((prev) => [newLoc, ...prev]);
      setNotice(`Franchisee Unit "${newLoc.name}" created with independent P&L and 60% JVLSD / 40% Partner net profit share.`);
      setShowAddStoreModal(false);
      setNewStoreName('');
      setNewStoreCode('');
      setNewStorePincodes('');
      setNewStoreOperator('');
      setNewStorePhone('');
      setNewStoreEmail('');
    } catch (err) {
      console.error(err);
      alert('Failed to save store.');
    } finally {
      setSavingStore(false);
    }
  };

  const exportNetworkCSV = () => {
    const rows = [
      [
        'Store ID',
        'Store Name',
        'Unit Code',
        'City',
        'State',
        'Franchisee Operator',
        'Pincodes Covered',
        'Period',
        'Total Orders',
        'Gross Revenue (INR)',
        'Produce Cost (62%)',
        'Logistics & Packaging (11%)',
        'Store Operations (7%)',
        'Total Expenses',
        'Net Profit (INR)',
        'JVLSD-FD 1st Unit 60% Share (INR)',
        'Unit Operator 40% Share (INR)',
        'Settlement Status',
      ],
      ...storePnLReports.map((r) => {
        const storeObj = stores.find((s) => s.id === r.store_id);
        return [
          r.store_id,
          r.store_name,
          storeObj?.code || '',
          r.city,
          r.state,
          r.operator_name,
          (storeObj?.pincodes || []).join('; '),
          r.period_key,
          String(r.total_orders),
          r.gross_revenue.toFixed(2),
          r.cost_of_produce_goods.toFixed(2),
          (r.packaging_material_expense || 0).toFixed(2),
          (r.logistics_courier_expense || 0).toFixed(2),
          r.operating_expenses.toFixed(2),
          (r.wastage_loss_amount || 0).toFixed(2),
          (r.returns_refunds_amount || 0).toFixed(2),
          (r.discounts_given_amount || 0).toFixed(2),
          r.total_expenses.toFixed(2),
          r.net_profit.toFixed(2),
          r.jvlsd_parent_share_60.toFixed(2),
          r.unit_operator_share_40.toFixed(2),
          String(r.declared_apartment_complexes_count || 0),
          (r.flat_monthly_royalty_payable || 0).toFixed(2),
          r.settlement_status,
        ];
      }),
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `JVLSD_Franchisee_Network_60_40_PnL_${activePeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Network Header Banner */}
      <div className="rounded-3xl border border-gold-400/50 bg-gradient-to-r from-ink-950 via-[#0a2318] to-ink-950 p-6 sm:p-8 text-white shadow-soft">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300 border border-gold-400/30">
              <Store className="h-7 w-7 text-gold-300" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gold-400/25 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-300 border border-gold-400/40">
                  Business Plan &amp; Multi-Franchisee Expansion Model
                </span>
                <span className="text-xs text-emerald-300 font-bold">
                  Rule: 60% Net Profit to JVLSD-FD 1st Unit · 40% to Unit Operator
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                Multi-Store P&amp;L &amp; Franchisee Revenue-Expense Sharing
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/80 leading-relaxed max-w-3xl">
                Each online store operates as an independent Revenue - Cost Expense - Profit Center. Replicable across multiple pincodes in the same city, multiple cities across Gujarat, and scaled to multiple states Pan-India.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowAddStoreModal(true)}
              className="btn-gold px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 shadow-soft"
            >
              <UserPlus className="h-4 w-4" /> Provision Franchisee Unit
            </button>
            <button
              type="button"
              onClick={exportNetworkCSV}
              className="rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-bold text-white transition-all flex items-center gap-1.5 backdrop-blur-sm"
            >
              <Download className="h-4 w-4 text-gold-300" /> Export P&amp;L CSV
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-xs font-bold text-emerald-950 flex items-center justify-between">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="text-emerald-700 hover:text-emerald-950">✕</button>
        </div>
      )}

      {/* Network Roll-Up Key Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="card p-5 border-l-4 border-l-brand-600">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">Total Network Revenue</p>
          <p className="mt-1 font-display text-2xl font-black text-ink-950">
            ₹{networkTotals.grossRevenue.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-ink-500">{networkTotals.totalOrders} total orders placed across {filteredStores.length} units</p>
        </div>

        <div className="card p-5 border-l-4 border-l-rose-500">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">Expenses &amp; Spoilage</p>
          <p className="mt-1 font-display text-2xl font-black text-rose-700">
            ₹{networkTotals.totalExpenses.toFixed(2)}
          </p>
          <p className="mt-1 text-[11px] text-ink-500">Pkg: ₹{networkTotals.packagingCost.toFixed(0)} · Loss: ₹{networkTotals.wastageCost.toFixed(0)}</p>
        </div>

        <div className="card p-5 border-l-4 border-l-emerald-600 bg-emerald-50/40">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">JVLSD-FD 1st Unit (60%)</p>
            <span className="rounded-md bg-emerald-600 text-white font-extrabold text-[10px] px-1.5 py-0.5">Parent 60%</span>
          </div>
          <p className="mt-1 font-display text-2xl font-black text-emerald-900">
            ₹{networkTotals.jvlsdParentShare.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-emerald-800 font-medium">Net profit share credited to 1st Unit</p>
        </div>

        <div className="card p-5 border-l-4 border-l-gold-500 bg-gold-50/40">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gold-950">Unit Operators Pool (40%)</p>
            <span className="rounded-md bg-gold-500 text-ink-950 font-extrabold text-[10px] px-1.5 py-0.5">Operator 40%</span>
          </div>
          <p className="mt-1 font-display text-2xl font-black text-gold-900">
            ₹{networkTotals.unitOperatorsShare.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-gold-800 font-medium">Distributed to persons running each unit</p>
        </div>

        <div className="card p-5 border-l-4 border-l-teal-600 bg-teal-50/40">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-950">Apartment Royalty (₹1/Mo)</p>
            <span className="rounded-md bg-teal-600 text-white font-extrabold text-[10px] px-1.5 py-0.5">Flat Royalty</span>
          </div>
          <p className="mt-1 font-display text-2xl font-black text-teal-950">
            ₹{networkTotals.totalFlatRoyaltyPayable.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-teal-800 font-medium">{networkTotals.totalDeclaredComplexes} declared &amp; confirmed complexes</p>
        </div>
      </div>

      {/* Hierarchy Filter Bar: State, City & Financial Period */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-brand-700" />
          <span className="font-display text-sm font-bold text-ink-950">Replication Hierarchy Filters:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div>
            <label className="text-[10px] font-bold text-ink-500 uppercase mr-1">State:</label>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                setSelectedCity('all');
              }}
              className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-semibold text-ink-800"
            >
              <option value="all">All States (Pan-India)</option>
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-ink-500 uppercase mr-1">City:</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-semibold text-ink-800"
            >
              <option value="all">All Cities in State</option>
              {cities.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-ink-500 uppercase mr-1">Period:</label>
            <select
              value={activePeriod}
              onChange={(e) => setActivePeriod(e.target.value)}
              className="rounded-lg border border-ink-200 bg-white px-2.5 py-1 text-xs font-semibold text-ink-800"
            >
              <option value="2026-11">November 2026</option>
              <option value="2026-10">October 2026</option>
              <option value="2026-Q4">Q4 2026</option>
              <option value="2026-Q3">Q3 2026</option>
              <option value="All-Time">All-Time Cumulative</option>
            </select>
          </div>
        </div>
      </div>

      {/* Franchisee Stores Financial Ledger Table */}
      <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between border-b border-ink-100 pb-4">
          <div>
            <h3 className="font-display text-base font-bold text-ink-950">
              Franchisee Units: Independent Revenue, Expense &amp; Net Profit Share Ledger
            </h3>
            <p className="mt-0.5 text-xs text-ink-500">
              Showing {storePnLReports.length} units across {selectedCity === 'all' ? 'all cities' : selectedCity}, {selectedState === 'all' ? 'Pan-India' : selectedState}.
            </p>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-800 border border-brand-200">
            60% JVLSD / 40% Operator Net Profit Split Active
          </span>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ink-100 text-ink-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3 px-3">Unit / Location</th>
                <th className="py-3 px-3">Region &amp; Pincodes</th>
                <th className="py-3 px-3">Operator Partner</th>
                <th className="py-3 px-3 text-right">Gross Revenue</th>
                <th className="py-3 px-3 text-right">Expenses &amp; Spoilage</th>
                <th className="py-3 px-3 text-right font-extrabold text-ink-900">Net Profit</th>
                <th className="py-3 px-3 text-right text-emerald-700 bg-emerald-50/50">JVLSD 1st Unit (60%)</th>
                <th className="py-3 px-3 text-right text-gold-800 bg-gold-50/50">Operator (40%)</th>
                <th className="py-3 px-3 text-right text-teal-800 bg-teal-50/50">Apartment Royalty (₹1)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {storePnLReports.map((pnl) => {
                const storeObj = stores.find((s) => s.id === pnl.store_id);
                return (
                  <tr key={pnl.store_id} className="hover:bg-ink-50/60 transition-colors">
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-ink-950">{pnl.store_name}</span>
                        {storeObj?.is_first_unit && (
                          <span className="rounded-md bg-brand-700 px-1.5 py-0.5 text-[9px] font-black uppercase text-white">
                            1st Unit / Parent
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-ink-500 font-mono">Code: {storeObj?.code}</p>
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="font-semibold text-ink-800">{pnl.city}, {pnl.state}</p>
                      <p className="text-[10px] text-ink-500 font-mono">Pins: {(storeObj?.pincodes || []).join(', ')}</p>
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="font-semibold text-ink-900">{pnl.operator_name}</p>
                      <p className="text-[10px] text-ink-500">{storeObj?.operator_phone}</p>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-bold text-ink-900">
                      ₹{pnl.gross_revenue.toFixed(2)}
                      <span className="block text-[10px] text-ink-400 font-sans">{pnl.total_orders} orders</span>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-rose-700">
                      ₹{pnl.total_expenses.toFixed(2)}
                      <span className="block text-[9px] text-ink-400 font-sans">
                        (Pkg: ₹{(pnl.packaging_material_expense || 0).toFixed(0)} · Loss: ₹{(pnl.wastage_loss_amount || 0).toFixed(0)})
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-extrabold text-ink-950">
                      ₹{pnl.net_profit.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-extrabold text-emerald-800 bg-emerald-50/60">
                      ₹{pnl.jvlsd_parent_share_60.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-extrabold text-gold-900 bg-gold-50/60">
                      ₹{pnl.unit_operator_share_40.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono font-extrabold text-teal-900 bg-teal-50/60">
                      ₹{(pnl.flat_monthly_royalty_payable || 0).toFixed(2)}
                      <span className="block text-[9px] text-teal-700 font-sans">{pnl.declared_apartment_complexes_count || 0} complexes</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t-2 border-ink-200 bg-ink-50/80 font-bold text-xs">
              <tr>
                <td className="py-3 px-3 uppercase tracking-wider text-ink-900" colSpan={3}>
                  Consolidated Network Total ({storePnLReports.length} Units)
                </td>
                <td className="py-3 px-3 text-right font-mono text-ink-900">
                  ₹{networkTotals.grossRevenue.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-rose-700">
                  ₹{networkTotals.totalExpenses.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-ink-950 font-black">
                  ₹{networkTotals.netProfit.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-emerald-900 bg-emerald-100/60 font-black">
                  ₹{networkTotals.jvlsdParentShare.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-gold-950 bg-gold-100/60 font-black">
                  ₹{networkTotals.unitOperatorsShare.toFixed(2)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-teal-950 bg-teal-100/60 font-black">
                  ₹{networkTotals.totalFlatRoyaltyPayable.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Section 1: Apartment Complex / Township Coverage Declarations & ₹1 Flat Royalty */}
      <div className="rounded-3xl border border-teal-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-teal-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                <Building2 className="h-4 w-4" />
              </span>
              <h3 className="font-display text-base font-bold text-ink-950">
                Apartment Complex &amp; Township Coverage Declarations
              </h3>
            </div>
            <p className="mt-1 text-xs text-ink-600">
              Franchisees declare covered complexes with flat counts. <strong>Royalty: ₹1 flat per declared &amp; confirmed complex paid end of every month.</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddComplexModal(true)}
            className="rounded-xl bg-teal-700 hover:bg-teal-800 px-4 py-2 text-xs font-bold text-white transition-all shadow-soft flex items-center gap-1.5 self-start sm:self-auto"
          >
            <PlusCircle className="h-4 w-4" /> Declare New Complex
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ink-100 text-ink-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Complex / Township</th>
                <th className="py-2.5 px-3">Franchisee Unit</th>
                <th className="py-2.5 px-3">Locality &amp; Pincode</th>
                <th className="py-2.5 px-3 text-right">Declared Flats</th>
                <th className="py-2.5 px-3 text-right">Covered Flats</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right font-extrabold text-teal-900">Monthly Royalty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {declarations.map((d) => (
                <tr key={d.id} className="hover:bg-ink-50/60 transition-colors">
                  <td className="py-3 px-3">
                    <p className="font-bold text-ink-950">{d.complex_name}</p>
                    <p className="text-[10px] text-ink-500 font-mono">Declared: {d.declaration_date}</p>
                  </td>
                  <td className="py-3 px-3 text-ink-800 font-medium">
                    {stores.find((s) => s.id === d.franchisee_id)?.name || d.franchisee_id}
                  </td>
                  <td className="py-3 px-3 text-ink-700">
                    {d.locality}, <span className="font-mono">{d.pincode}</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-ink-900">{d.total_flats}</td>
                  <td className="py-3 px-3 text-right font-mono text-emerald-700 font-bold">{d.covered_flats}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900 border border-emerald-300">
                      <CheckCircle2 className="h-3 w-3 text-emerald-700" /> Confirmed
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-extrabold text-teal-950">
                    ₹{d.royalty_rate_per_complex.toFixed(2)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 2: Vendor Accounting Separation, Bills & Compliance Fulfillment */}
      <div className="rounded-3xl border border-amber-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-amber-900">
                <FileSpreadsheet className="h-4 w-4" />
              </span>
              <h3 className="font-display text-base font-bold text-ink-950">
                Vendor Accounting Separation &amp; Document Compliance
              </h3>
            </div>
            <p className="mt-1 text-xs text-ink-600">
              Packaging material, produce varieties, printing, courier &amp; GST documents captured and audited with compliance statuses.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={vendorCategoryFilter}
              onChange={(e) => setVendorCategoryFilter(e.target.value)}
              className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-xs font-bold text-ink-800"
            >
              <option value="all">All Expense Categories</option>
              <option value="packaging_material">Packaging Material</option>
              <option value="product_varieties">Product Varieties</option>
              <option value="printing_branding">Printing &amp; Branding</option>
              <option value="courier_logistics">Courier &amp; Logistics</option>
              <option value="gst_tax_compliance">GST Compliance</option>
            </select>
            <button
              type="button"
              onClick={() => setShowUploadBillModal(true)}
              className="rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-bold text-white transition-all shadow-soft flex items-center gap-1.5"
            >
              <PlusCircle className="h-4 w-4" /> Log &amp; Audit Bill
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ink-100 text-ink-400 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Vendor / Enterprise</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Invoice &amp; Date</th>
                <th className="py-2.5 px-3 text-right">Taxable Amount</th>
                <th className="py-2.5 px-3 text-right">GST Rate &amp; Tax</th>
                <th className="py-2.5 px-3 text-right font-extrabold text-ink-950">Net Total</th>
                <th className="py-2.5 px-3">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {vendorInvoices
                .filter((inv) => vendorCategoryFilter === 'all' || inv.category === vendorCategoryFilter)
                .map((inv) => (
                  <tr key={inv.id} className="hover:bg-ink-50/60 transition-colors">
                    <td className="py-3 px-3">
                      <p className="font-bold text-ink-950">{inv.vendor_trade_name}</p>
                      <p className="text-[10px] text-ink-500 font-mono">Format: {inv.file_type?.toUpperCase()}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex rounded-lg bg-ink-100 px-2 py-0.5 text-[10px] font-bold text-ink-800 uppercase tracking-wider">
                        {inv.category.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-mono font-semibold text-ink-900">{inv.invoice_number}</p>
                      <p className="text-[10px] text-ink-500">{inv.invoice_date}</p>
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-ink-800">
                      ₹{inv.gross_amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-ink-600">
                      {inv.gst_rate_percent}% (₹{inv.gst_amount.toFixed(2)})
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-extrabold text-ink-950">
                      ₹{inv.net_amount.toFixed(2)}
                    </td>
                    <td className="py-3 px-3">
                      {inv.compliance_status === 'verified' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900 border border-emerald-300">
                          <CheckCircle2 className="h-3 w-3 text-emerald-700" /> Fulfilled &amp; Verified
                        </span>
                      ) : (
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-900 border border-rose-300">
                            <AlertTriangle className="h-3 w-3 text-rose-700" /> Action Required
                          </span>
                          {inv.pending_compliance_reason && (
                            <p className="text-[10px] text-rose-700 mt-0.5 font-medium">{inv.pending_compliance_reason}</p>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Declare Apartment Complex */}
      {showAddComplexModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-ink-100">
            <div className="flex items-center justify-between border-b border-ink-100 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-teal-700" />
                <h4 className="font-display text-base font-bold text-ink-950">
                  Declare Apartment Complex / Township
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowAddComplexModal(false)}
                className="h-8 w-8 rounded-lg bg-ink-100 text-ink-600 flex items-center justify-center hover:bg-ink-200"
              >
                ✕
              </button>
            </div>

            <p className="mt-2 text-xs text-ink-600">
              Formal declaration of township / apartment complex coverage. ₹1 flat royalty payable at every month-end upon coverage confirmation.
            </p>

            <form onSubmit={handleCreateComplex} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="label">Operating Franchisee Unit</label>
                <select
                  value={complexStoreId}
                  onChange={(e) => setComplexStoreId(e.target.value)}
                  className="input-field"
                >
                  {stores.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.city})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Apartment / Township Name</label>
                <input
                  type="text"
                  required
                  value={complexName}
                  onChange={(e) => setComplexName(e.target.value)}
                  placeholder="e.g. Shaligram Heights"
                  className="input-field"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Total Flats in Complex</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={complexTotalFlats}
                    onChange={(e) => setComplexTotalFlats(Number(e.target.value))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Covered / Servicing Flats</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={complexCoveredFlats}
                    onChange={(e) => setComplexCoveredFlats(Number(e.target.value))}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Locality / Area</label>
                  <input
                    type="text"
                    required
                    value={complexLocality}
                    onChange={(e) => setComplexLocality(e.target.value)}
                    placeholder="e.g. Navrangpura"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Pincode</label>
                  <input
                    type="text"
                    required
                    value={complexPincode}
                    onChange={(e) => setComplexPincode(e.target.value)}
                    placeholder="e.g. 380009"
                    className="input-field font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-ink-100">
                <button
                  type="button"
                  onClick={() => setShowAddComplexModal(false)}
                  className="btn-outline px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingComplex}
                  className="rounded-xl bg-teal-700 hover:bg-teal-800 px-5 py-2 text-xs font-bold text-white shadow-soft"
                >
                  {savingComplex ? 'Saving...' : 'Declare Complex (₹1 Royalty)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Log Vendor Bill */}
      {showUploadBillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-ink-100">
            <div className="flex items-center justify-between border-b border-ink-100 pb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-amber-700" />
                <h4 className="font-display text-base font-bold text-ink-950">
                  Log &amp; Audit Vendor Invoice
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowUploadBillModal(false)}
                className="h-8 w-8 rounded-lg bg-ink-100 text-ink-600 flex items-center justify-center hover:bg-ink-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadBill} className="mt-4 space-y-3.5 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Vendor Trade Name</label>
                  <input
                    type="text"
                    required
                    value={newBillVendorName}
                    onChange={(e) => setNewBillVendorName(e.target.value)}
                    placeholder="e.g. Bio-Pack Ltd"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Expense Category</label>
                  <select
                    value={newBillCategory}
                    onChange={(e) => setNewBillCategory(e.target.value as any)}
                    className="input-field"
                  >
                    <option value="packaging_material">Packaging Material</option>
                    <option value="product_varieties">Product Varieties</option>
                    <option value="printing_branding">Printing &amp; Branding</option>
                    <option value="courier_logistics">Courier &amp; Logistics</option>
                    <option value="gst_tax_compliance">GST Compliance</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Invoice Number</label>
                  <input
                    type="text"
                    required
                    value={newBillInvoiceNo}
                    onChange={(e) => setNewBillInvoiceNo(e.target.value)}
                    placeholder="e.g. INV/2026/088"
                    className="input-field font-mono"
                  />
                </div>
                <div>
                  <label className="label">Document Format</label>
                  <select
                    value={newBillFileType}
                    onChange={(e) => setNewBillFileType(e.target.value as any)}
                    className="input-field"
                  >
                    <option value="pdf">PDF Invoice Document</option>
                    <option value="image">Scanned Photo / Image</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Gross Taxable Amount (₹)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newBillGrossAmt}
                    onChange={(e) => setNewBillGrossAmt(Number(e.target.value))}
                    className="input-field font-mono"
                  />
                </div>
                <div>
                  <label className="label">GST Rate (%)</label>
                  <select
                    value={newBillGstRate}
                    onChange={(e) => setNewBillGstRate(Number(e.target.value))}
                    className="input-field font-mono"
                  >
                    <option value="0">0% (Exempt / Fresh Produce)</option>
                    <option value="5">5% (Essential Packaging)</option>
                    <option value="12">12% (Labels &amp; Print)</option>
                    <option value="18">18% (Standard Commercial)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-ink-100">
                <button
                  type="button"
                  onClick={() => setShowUploadBillModal(false)}
                  className="btn-outline px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingBill}
                  className="rounded-xl bg-amber-600 hover:bg-amber-700 px-5 py-2 text-xs font-bold text-white shadow-soft"
                >
                  {savingBill ? 'Auditing...' : 'Analyze & Save Bill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Provision New Franchisee Store Unit */}
      {showAddStoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-ink-100">
            <div className="flex items-center justify-between border-b border-ink-100 pb-3">
              <div className="flex items-center gap-2">
                <Store className="h-5 w-5 text-brand-600" />
                <h4 className="font-display text-base font-bold text-ink-950">
                  Provision New Franchisee Online Store Unit
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowAddStoreModal(false)}
                className="h-8 w-8 rounded-lg bg-ink-100 text-ink-600 flex items-center justify-center hover:bg-ink-200"
              >
                ✕
              </button>
            </div>

            <p className="mt-2 text-xs text-ink-600">
              Replicate the JVLSD-FD model in a new location, pincode, city, or state. Operates as an independent P&amp;L center with automatic 60% JVLSD / 40% Operator net profit distribution.
            </p>

            <form onSubmit={handleCreateStore} className="mt-4 space-y-3.5 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Store Unit Name</label>
                  <input
                    type="text"
                    required
                    value={newStoreName}
                    onChange={(e) => setNewStoreName(e.target.value)}
                    placeholder="e.g. Surat Adajan Hub"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Unit Code</label>
                  <input
                    type="text"
                    required
                    value={newStoreCode}
                    onChange={(e) => setNewStoreCode(e.target.value.toUpperCase())}
                    placeholder="e.g. SUR-02"
                    className="input-field uppercase font-mono"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">City</label>
                  <input
                    type="text"
                    required
                    value={newStoreCity}
                    onChange={(e) => setNewStoreCity(e.target.value)}
                    placeholder="e.g. Surat / Vadodara / Pune"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">State</label>
                  <input
                    type="text"
                    required
                    value={newStoreState}
                    onChange={(e) => setNewStoreState(e.target.value)}
                    placeholder="e.g. Gujarat / Maharashtra"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="label">Assigned Pincodes (Comma Separated)</label>
                <input
                  type="text"
                  required
                  value={newStorePincodes}
                  onChange={(e) => setNewStorePincodes(e.target.value)}
                  placeholder="e.g. 395009, 395007"
                  className="input-field font-mono"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Person Running Unit (Franchisee Partner)</label>
                  <input
                    type="text"
                    required
                    value={newStoreOperator}
                    onChange={(e) => setNewStoreOperator(e.target.value)}
                    placeholder="e.g. Paresh Mehta"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label">Operator Contact Phone</label>
                  <input
                    type="tel"
                    required
                    value={newStorePhone}
                    onChange={(e) => setNewStorePhone(e.target.value)}
                    placeholder="e.g. 9825123456"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="label">Operator Email Address</label>
                <input
                  type="email"
                  value={newStoreEmail}
                  onChange={(e) => setNewStoreEmail(e.target.value)}
                  placeholder="e.g. operator@jvlsd.in"
                  className="input-field"
                />
              </div>

              <div className="rounded-2xl bg-amber-50 p-3 border border-amber-200 text-[11px] text-amber-900 leading-snug">
                <span className="font-bold">Net Profit Share Agreement:</span> Net profit generated by this unit will automatically split <span className="font-bold">60% to JVLSD-FD 1st Unit</span> and <span className="font-bold">40% to this designated operator</span> upon period closure.
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddStoreModal(false)}
                  className="btn-outline px-4 py-2 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingStore}
                  className="btn-primary px-5 py-2 text-xs font-bold"
                >
                  {savingStore ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Launch & Replicate Unit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Super Admin Access & Role Manager ---------- */

function SuperAdminAccessPanel() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // System Discount & Subscription Config State
  const [discountConfig, setDiscountConfig] = useState<SystemDiscountConfig | null>(null);
  const [savingConfig, setSavingConfig] = useState(false);

  // Form to create / provision new admin or user
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<'admin' | 'customer' | 'superadmin'>('admin');
  const [newAssignedStores, setNewAssignedStores] = useState<string[]>(['store_navrangpura']);
  const [newCanManageDiscounts, setNewCanManageDiscounts] = useState(false);
  const [newCanManageSubscriptions, setNewCanManageSubscriptions] = useState(false);
  const [creating, setCreating] = useState(false);

  // Search & Role filtering for Super Admin user list
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | Profile['role']>('all');

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const [p, cfg] = await Promise.all([
        fetchAllProfiles(),
        fetchSystemDiscountConfig(),
      ]);
      setProfiles(p);
      setDiscountConfig(cfg);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((p) => {
      if (roleFilter !== 'all' && p.role !== roleFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase().trim();
        return (p.full_name || '').toLowerCase().includes(q) || p.email.toLowerCase().includes(q);
      }
      return true;
    });
  }, [profiles, roleFilter, searchQuery]);

  const handleDeleteUser = async (userId: string, email?: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete user "${email || userId}" and purge all their orders and history from the database? This cannot be undone.`)) {
      return;
    }
    try {
      await deleteUserCompletely(userId, email);
      setProfiles((prev) => prev.filter((pr) => pr.id !== userId));
      setMsg({ text: `User "${email || userId}" and all their order history completely erased from database.`, type: 'success' });
    } catch (err) {
      console.error(err);
      setMsg({ text: 'Failed to delete user.', type: 'error' });
    }
  };

  const handleRoleChange = async (userId: string, targetRole: Profile['role']) => {
    try {
      await updateUserRole(userId, targetRole);
      setProfiles((prev) => prev.map((pr) => (pr.id === userId ? { ...pr, role: targetRole } : pr)));
      setMsg({ text: `Role updated to ${targetRole} successfully.`, type: 'success' });
    } catch (e) {
      setMsg({ text: 'Could not update role.', type: 'error' });
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || !newName.trim()) {
      setMsg({ text: 'Please provide full name and email.', type: 'error' });
      return;
    }
    setCreating(true);
    setMsg(null);
    try {
      await createManagedUser({
        email: newEmail.trim().toLowerCase(),
        full_name: newName.trim(),
        role: newRole,
        assigned_stores: newRole === 'admin' ? newAssignedStores : [],
        can_manage_discount_toggles: newRole === 'admin' ? newCanManageDiscounts : false,
        can_manage_subscription_scheme: newRole === 'admin' ? newCanManageSubscriptions : false,
      });
      setMsg({ text: `Account for ${newEmail} provisioned as ${newRole} with assigned store hub permissions.`, type: 'success' });
      setNewEmail('');
      setNewName('');
      loadProfiles();
    } catch (err) {
      console.error(err);
      setMsg({ text: 'Failed to provision account.', type: 'error' });
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Super Admin Notice */}
      <div className="rounded-3xl border border-gold-400/40 bg-gradient-to-r from-ink-950 via-[#0a2016] to-ink-950 p-6 text-white shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/20 text-gold-300 shrink-0">
              <Key className="h-6 w-6" />
            </div>
            <div>
              <span className="rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-300">
                Master Super Admin Privileges
              </span>
              <h2 className="mt-1 font-display text-xl font-bold">Confidential User &amp; Role Manager</h2>
              <p className="mt-0.5 text-xs text-emerald-100/80">
                Only visible to Master Super Admin. Create staff accounts, grant Admin access, or manage customer roles.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-400/30 bg-white/10 p-3 sm:p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-gold-300" /> Feature Simulation Mode
                </p>
                <p className="text-[11px] text-emerald-100/70">
                  {isMockModeActive() ? 'Populated with mock data' : 'Showing live database data'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !isMockModeActive();
                  setMockModeActive(next);
                  window.location.reload();
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-black uppercase tracking-wider transition-all shadow-soft ${
                  isMockModeActive()
                    ? 'bg-amber-400 text-ink-950 hover:bg-amber-300'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {isMockModeActive() ? 'Toggle OFF' : 'Toggle ON'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {msg && (
        <div
          className={`flex items-center gap-2 rounded-2xl p-4 text-sm font-semibold ${
            msg.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Master 20% Discount Rules & Subscription Scheme Switches (Super Admin / Admin Only) */}
      {discountConfig && (
        <div className="rounded-3xl border border-gold-400/50 bg-white p-6 shadow-soft space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ink-100 pb-4">
            <div>
              <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold-900 border border-gold-300">
                Exclusive Admin &amp; Super Admin Control Switchboard
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-ink-950 flex items-center gap-2">
                <BadgeIndianRupee className="h-5 w-5 text-gold-600" />
                20% Discount Rules &amp; Store Partner Activation Switchboard
              </h3>
              <p className="text-xs text-ink-500">
                Only Admin &amp; Super Admin can toggle these rules on/off. Store operators and partners cannot activate/deactivate unless explicitly delegated.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold ${discountConfig.master_discount_switch ? 'text-emerald-700' : 'text-ink-400'}`}>
                {discountConfig.master_discount_switch ? 'Master Switch: ON' : 'Master Switch: OFF'}
              </span>
              <button
                type="button"
                onClick={async () => {
                  const updated = { ...discountConfig, master_discount_switch: !discountConfig.master_discount_switch };
                  setDiscountConfig(updated);
                  await updateSystemDiscountConfig(updated);
                  setMsg({ text: `Master 20% discount switch toggled ${updated.master_discount_switch ? 'ON' : 'OFF'}.`, type: 'success' });
                }}
                className={`p-1.5 rounded-xl transition-colors ${
                  discountConfig.master_discount_switch ? 'text-emerald-700 bg-emerald-50' : 'text-ink-400 bg-ink-100'
                }`}
              >
                {discountConfig.master_discount_switch ? <ToggleRight className="h-8 w-8 text-emerald-600" /> : <ToggleLeft className="h-8 w-8 text-ink-400" />}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Condition 1 Toggle */}
            <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-xs text-ink-900">
                    Condition 1: ₹500+ First Purchase Monthly Prerequisite
                  </p>
                  <p className="text-[11px] text-ink-600 mt-1 leading-relaxed">
                    20% discount applies to all first purchase ₹500 &amp; above every month. Only after this initial ₹500+ order can the 20% discount be availed for smaller amounts (₹100+ purchases) any time in the month.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const updated = {
                      ...discountConfig,
                      require_first_purchase_500_for_100_tier: !discountConfig.require_first_purchase_500_for_100_tier,
                    };
                    setDiscountConfig(updated);
                    await updateSystemDiscountConfig(updated);
                    setMsg({ text: `Condition 1 prerequisite updated to ${updated.require_first_purchase_500_for_100_tier ? 'ACTIVE' : 'DEACTIVATED'}.`, type: 'success' });
                  }}
                  className="shrink-0 p-1 rounded-xl"
                >
                  {discountConfig.require_first_purchase_500_for_100_tier ? (
                    <ToggleRight className="h-7 w-7 text-emerald-600" />
                  ) : (
                    <ToggleLeft className="h-7 w-7 text-ink-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Condition 2 Toggle */}
            <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-xs text-ink-900">
                    Condition 2: Maximum 3 Smaller ₹100+ Purchases Cap
                  </p>
                  <p className="text-[11px] text-ink-600 mt-1 leading-relaxed">
                    Making less than 3 smaller ₹100+ purchases in a month only get 20% discount. Once 3 smaller discounted purchases are reached, discount turns off for remaining small orders.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const updated = {
                      ...discountConfig,
                      limit_smaller_100_purchases_to_under_3: !discountConfig.limit_smaller_100_purchases_to_under_3,
                    };
                    setDiscountConfig(updated);
                    await updateSystemDiscountConfig(updated);
                    setMsg({ text: `Condition 2 (less than 3 smaller orders cap) updated to ${updated.limit_smaller_100_purchases_to_under_3 ? 'ACTIVE' : 'DEACTIVATED'}.`, type: 'success' });
                  }}
                  className="shrink-0 p-1 rounded-xl"
                >
                  {discountConfig.limit_smaller_100_purchases_to_under_3 ? (
                    <ToggleRight className="h-7 w-7 text-emerald-600" />
                  ) : (
                    <ToggleLeft className="h-7 w-7 text-ink-400" />
                  )}
                </button>
              </div>
            </div>

            {/* Subscription Scheme Toggle */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:col-span-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-xs text-emerald-950 flex items-center gap-1.5">
                    <CalendarClock className="h-4 w-4 text-emerald-700" /> Standing Subscription Scheme (+2% Extra Discount)
                  </p>
                  <p className="text-[11px] text-emerald-800 mt-1 leading-relaxed">
                    Allows customers to select dairy products, fruits &amp; vegetables by weight/count for Daily, Alternate, Weekly, Bi-Weekly, and Monthly subscription cycles. Grants an additional 2% discount with full capability to pause (1 day, few days, 1 month) or extend.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const updated = {
                      ...discountConfig,
                      subscription_scheme_active: !discountConfig.subscription_scheme_active,
                    };
                    setDiscountConfig(updated);
                    await updateSystemDiscountConfig(updated);
                    setMsg({ text: `Subscription scheme toggle updated to ${updated.subscription_scheme_active ? 'ACTIVE' : 'DEACTIVATED'}.`, type: 'success' });
                  }}
                  className="shrink-0 p-1 rounded-xl"
                >
                  {discountConfig.subscription_scheme_active ? (
                    <ToggleRight className="h-7 w-7 text-emerald-600" />
                  ) : (
                    <ToggleLeft className="h-7 w-7 text-ink-400" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Store-By-Store Operator Activation & Deselection */}
          <div className="border-t border-ink-100 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-600 mb-3">
              Per-Store Partner Activation &amp; Deselection Switches
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {AVAILABLE_STORES.map((st) => {
                const isStoreActive = discountConfig.store_discount_activation[st.id] ?? true;
                return (
                  <div key={st.id} className="flex items-center justify-between rounded-xl border border-ink-200 bg-white p-3">
                    <div>
                      <p className="font-bold text-xs text-ink-900">{st.name}</p>
                      <p className="text-[10px] text-ink-500 font-mono">Code: {st.code} · PINs: {st.pincodes.join(', ')}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = {
                          ...discountConfig,
                          store_discount_activation: {
                            ...discountConfig.store_discount_activation,
                            [st.id]: !isStoreActive,
                          },
                        };
                        setDiscountConfig(updated);
                        await updateSystemDiscountConfig(updated);
                        setMsg({ text: `${st.name} 20% discount activation toggled ${!isStoreActive ? 'ON' : 'OFF'}.`, type: 'success' });
                      }}
                      className="p-1"
                    >
                      {isStoreActive ? (
                        <ToggleRight className="h-6 w-6 text-emerald-600" />
                      ) : (
                        <ToggleLeft className="h-6 w-6 text-ink-400" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Provision new account form */}
      <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink-900">
          <UserPlus className="h-4 w-4 text-brand-600" /> Provision New Role Account
        </h3>
        <p className="mt-1 text-xs text-ink-500">
          Create an Admin, Super Admin, or Customer identity to hand over to team members or managers.
        </p>

        <form onSubmit={handleCreateAccount} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label">Full Name</label>
              <input
                type="text"
                required
                className="input-field"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="E.g. Rajesh Shah"
              />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                required
                className="input-field"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="staff@jvlsd.in"
              />
            </div>
            <div>
              <label className="label">Assign Role</label>
              <select
                className="input-field"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as any)}
              >
                <option value="admin">Admin (Staff / Store Operator)</option>
                <option value="superadmin">Super Admin (Full Platform Owner)</option>
                <option value="customer">Customer</option>
              </select>
            </div>
          </div>

          {/* Store Operator Assignment & Delegated Toggle Permissions (Selected by Admin/Super Admin) */}
          {newRole === 'admin' && (
            <div className="rounded-2xl bg-amber-50/70 p-4 border border-amber-200 space-y-3 text-xs">
              <p className="font-bold text-amber-950">
                Store Operator Franchisee Assignment &amp; Delegated Toggle Permissions:
              </p>
              <p className="text-[11px] text-amber-900 leading-snug">
                By default, discount toggles are controlled ONLY by you (Admin / Super Admin). You can optionally assign specific store locations and permit this store operator to manage toggles.
              </p>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-ink-600 mb-1.5">
                  Assigned Store Hubs:
                </label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_STORES.map((st) => {
                    const isSel = newAssignedStores.includes(st.id);
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          setNewAssignedStores((prev) =>
                            isSel ? prev.filter((id) => id !== st.id) : [...prev, st.id]
                          );
                        }}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition-all ${
                          isSel
                            ? 'bg-brand-700 text-white border-brand-700 shadow-soft'
                            : 'bg-white text-ink-700 border-ink-200 hover:bg-ink-50'
                        }`}
                      >
                        {isSel ? '✓ ' : ''}{st.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-ink-900">
                  <input
                    type="checkbox"
                    checked={newCanManageDiscounts}
                    onChange={(e) => setNewCanManageDiscounts(e.target.checked)}
                    className="rounded text-brand-700 focus:ring-brand-500 h-4 w-4"
                  />
                  <span>Delegate 20% Discount Toggle Control to this Operator</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-semibold text-ink-900">
                  <input
                    type="checkbox"
                    checked={newCanManageSubscriptions}
                    onChange={(e) => setNewCanManageSubscriptions(e.target.checked)}
                    className="rounded text-brand-700 focus:ring-brand-500 h-4 w-4"
                  />
                  <span>Delegate Subscription Scheme Management</span>
                </label>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={creating}
              className="btn-primary px-6 py-2.5 text-xs font-bold"
            >
              {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Provision Account & Set Permissions'}
            </button>
          </div>
        </form>
      </div>

      {/* Existing accounts table */}
      <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-ink-900">System Accounts &amp; Permissions</h3>
            <p className="mt-0.5 text-xs text-ink-500">All registered users and assigned access levels ({filteredProfiles.length} of {profiles.length}).</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="search"
              placeholder="Filter user / email…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-xs focus:border-brand-500 focus:outline-none"
            />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="rounded-xl border border-ink-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink-700 focus:border-brand-500 focus:outline-none"
            >
              <option value="all">All Roles</option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="customer">Customer</option>
            </select>
            <button
              type="button"
              onClick={loadProfiles}
              className="text-xs font-semibold text-brand-700 hover:underline px-1"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-ink-100 text-ink-400 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-3">Name</th>
                  <th className="py-3 px-3">Email</th>
                  <th className="py-3 px-3">Current Role &amp; Stores</th>
                  <th className="py-3 px-3">Toggle Permissions</th>
                  <th className="py-3 px-3">Change Role</th>
                  <th className="py-3 px-3 text-right">Delete &amp; Purge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {filteredProfiles.map((p) => (
                  <tr key={p.id} className="hover:bg-ink-50/60">
                    <td className="py-3 px-3 font-semibold text-ink-900">{p.full_name || '—'}</td>
                    <td className="py-3 px-3 font-mono text-ink-600">{p.email}</td>
                    <td className="py-3 px-3">
                      <div className="flex flex-col gap-1 items-start">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            p.role === 'superadmin'
                              ? 'bg-gold-100 text-gold-900 border border-gold-300'
                              : p.role === 'admin'
                              ? 'bg-brand-100 text-brand-900'
                              : 'bg-ink-100 text-ink-700'
                          }`}
                        >
                          {p.role}
                        </span>
                        {p.assigned_stores && p.assigned_stores.length > 0 && (
                          <span className="text-[10px] text-ink-500 font-medium">
                            Hubs: {p.assigned_stores.map(id => AVAILABLE_STORES.find(s => s.id === id)?.name || id).join(', ')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex flex-col gap-1 text-[10px]">
                        {p.can_manage_discount_toggles ? (
                          <span className="text-emerald-700 font-bold">✓ 20% Discount Control</span>
                        ) : (
                          <span className="text-ink-400">✕ No Discount Toggle</span>
                        )}
                        {p.can_manage_subscription_scheme ? (
                          <span className="text-emerald-700 font-bold">✓ Subscription Scheme Control</span>
                        ) : (
                          <span className="text-ink-400">✕ No Sub Scheme Toggle</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <select
                        className="rounded-lg border border-ink-200 bg-white px-2 py-1 text-xs font-medium text-ink-700"
                        value={p.role}
                        onChange={(e) => handleRoleChange(p.id, e.target.value as Profile['role'])}
                      >
                        <option value="customer">Customer</option>
                        <option value="admin">Admin</option>
                        <option value="superadmin">Super Admin</option>
                      </select>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(p.id, p.email)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
                        title="Permanently erase account and order history"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Erase
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
