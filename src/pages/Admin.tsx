import { useState } from 'react';
import { Link } from 'react-router-dom';
import { trpc } from '@/providers/trpc';
import { useSite } from '@/context/SiteContext';
import ImageUpload from '@/components/ImageUpload';
import {
  Users, Store, Package, ShoppingCart, Truck, Stethoscope,
  Handshake, Settings, Plus, Trash2, BarChart3, X, Pill, Shield,
  Eye, Save, RotateCcw, Palette, Image, Type, LayoutGrid,
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'نظرة عامة', icon: BarChart3 },
  { id: 'stores', label: 'المتاجر', icon: Store },
  { id: 'pharmacies', label: 'الصيدليات', icon: Pill },
  { id: 'products', label: 'المنتجات', icon: Package },
  { id: 'orders', label: 'الطلبات', icon: ShoppingCart },
  { id: 'users', label: 'المستخدمين', icon: Users },
  { id: 'admins', label: 'المديرين', icon: Shield },
  { id: 'partners', label: 'الشركاء', icon: Handshake },
  { id: 'transport', label: 'نقل الخيل', icon: Truck },
  { id: 'consultations', label: 'الاستشارات', icon: Stethoscope },
  { id: 'settings', label: 'إعدادات الموقع', icon: Settings },
];

function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  setTimeout(onClose, 3000);
  const displayMsg = message.length > 120 ? message.slice(0, 120) + '...' : message;
  return (
    <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-4 py-3 shadow-md text-sm font-medium max-w-[90vw] break-words ${
      type === 'success' ? 'bg-[#1B7A3D] text-white' : 'bg-[#C41E3A] text-white'
    } flex items-center gap-2`}>
      <span className="flex-1">{displayMsg}</span>
      <button onClick={onClose} className="flex-shrink-0 mr-1"><X size={14} /></button>
    </div>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const showToast = (message: string, type: 'success' | 'error') => setToast({ message, type });

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-4">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Top Header */}
      <div className="bg-white border-b border-[#E2E4E8]">
        <div className="h-[3px] bg-[#7B1A1A] w-full" />
        <div className="container-fluid h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 text-[#4A4A5A]">
              <LayoutGrid size={20} />
            </button>
            <h1 className="font-cairo font-bold text-base text-[#1A1A2E]">لوحة التحكم</h1>
          </div>
          <Link to="/" className="text-sm text-[#7B1A1A] hover:text-[#5C1212] font-medium">العودة للموقع</Link>
        </div>
      </div>

      <div className="container-fluid py-6 flex gap-6">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'fixed inset-0 z-40 bg-white lg:static lg:bg-transparent' : 'hidden'} lg:block w-64 flex-shrink-0`}>
          <div className="bg-white border border-[#E2E4E8] sticky top-20">
            <div className="p-4 border-b border-[#E2E4E8]">
              <p className="text-xs text-[#8A8A9A] uppercase tracking-wider font-semibold">القائمة الرئيسية</p>
            </div>
            <nav className="py-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? 'text-[#7B1A1A] bg-[#FDF2F2] border-r-[3px] border-[#7B1A1A] font-bold'
                      : 'text-[#4A4A5A] hover:bg-[#F7F8FA] hover:text-[#7B1A1A]'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'stores' && <StoresTab showToast={showToast} />}
          {activeTab === 'pharmacies' && <PharmaciesTab showToast={showToast} />}
          {activeTab === 'products' && <ProductsTab showToast={showToast} />}
          {activeTab === 'orders' && <OrdersTab showToast={showToast} />}
          {activeTab === 'users' && <UsersTab showToast={showToast} />}
          {activeTab === 'admins' && <AdminsTab showToast={showToast} />}
          {activeTab === 'partners' && <PartnersTab showToast={showToast} />}
          {activeTab === 'transport' && <TransportTab showToast={showToast} />}
          {activeTab === 'consultations' && <ConsultationsTab />}
          {activeTab === 'settings' && <SettingsTab showToast={showToast} />}
        </main>
      </div>
    </div>
  );
}

// ===== DASHBOARD =====
function DashboardTab() {
  const { data: stats } = trpc.admin.stats.useQuery();
  const cards = [
    { label: 'المستخدمين', value: stats?.users || 0, icon: Users },
    { label: 'المتاجر', value: stats?.stores || 0, icon: Store },
    { label: 'الصيدليات', value: stats?.pharmacies || 0, icon: Pill },
    { label: 'المنتجات', value: (stats?.products || 0) + (stats?.pharmacyProducts || 0), icon: Package },
    { label: 'الطلبات', value: stats?.orders || 0, icon: ShoppingCart },
    { label: 'الشركاء', value: stats?.partners || 0, icon: Handshake },
    { label: 'نقل الخيل', value: stats?.transportRequests || 0, icon: Truck },
    { label: 'الاستشارات', value: stats?.consultations || 0, icon: Stethoscope },
  ];

  return (
    <div>
      <h2 className="section-header">نظرة عامة</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white border border-[#E2E4E8] p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#8A8A9A] font-medium">{c.label}</span>
              <div className="w-8 h-8 bg-[#FDF2F2] flex items-center justify-center">
                <c.icon size={16} className="text-[#7B1A1A]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[#1A1A2E]">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== STORES =====
function StoresTab({ showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  const { data: stores } = trpc.admin.storesList.useQuery();
  const utils = trpc.useUtils();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', category: '', description: '', city: '', image: '', logo: '', rating: '4.5' });

  const createStore = trpc.admin.createStore.useMutation({
    onSuccess: () => {
      utils.admin.storesList.invalidate();
      utils.admin.stats.invalidate();
      setShowForm(false);
      setForm({ name: '', category: '', description: '', city: '', image: '', logo: '', rating: '4.5' });
      showToast('تم إضافة المتجر بنجاح', 'success');
    },
    onError: (err) => showToast('خطأ: ' + err.message, 'error'),
  });

  const deleteStore = trpc.admin.deleteStore.useMutation({
    onSuccess: () => { utils.admin.storesList.invalidate(); utils.admin.stats.invalidate(); showToast('تم الحذف', 'success'); },
    onError: (err) => showToast('خطأ: ' + err.message, 'error'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-header">المتاجر</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-brand text-sm">
          <Plus size={16} /> إضافة متجر
        </button>
      </div>

      {showForm && (
        <form onSubmit={(e) => { e.preventDefault(); createStore.mutate(form); }} className="bg-white border border-[#E2E4E8] p-5 mb-5">
          <h3 className="font-cairo font-semibold text-sm text-[#1A1A2E] mb-4 pb-2 border-b border-[#E2E4E8]">متجر جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input placeholder="اسم المتجر *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
            <input placeholder="التصنيف *" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" required />
            <input placeholder="المدينة" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field" />
            <input placeholder="التقييم (مثال: 4.5)" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input-field" />
            <ImageUpload label="صورة الغلاف" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <ImageUpload label="شعار المتجر (لوجو)" value={form.logo} onChange={(v) => setForm({ ...form, logo: v })} />
            <textarea placeholder="وصف المتجر" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field sm:col-span-2" rows={2} />
          </div>
          <button type="submit" disabled={createStore.isPending} className="btn-brand mt-4 disabled:opacity-50">
            {createStore.isPending ? 'جاري...' : 'إضافة المتجر'}
          </button>
        </form>
      )}

      <div className="bg-white border border-[#E2E4E8] overflow-hidden">
        <table className="table-official">
          <thead>
            <tr>
              <th>المتجر</th>
              <th>التصنيف</th>
              <th>المدينة</th>
              <th>المنتجات</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {stores?.length === 0 && (
              <tr><td colSpan={5} className="text-center text-[#8A8A9A] py-8">لا توجد متاجر</td></tr>
            )}
            {stores?.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <img src={s.logo || s.image || ''} alt="" className="w-9 h-9 object-cover border border-[#E2E4E8]" />
                    <span className="font-medium">{s.name}</span>
                  </div>
                </td>
                <td>{s.category}</td>
                <td>{s.city}</td>
                <td>{s.productsCount}</td>
                <td>
                  <button onClick={() => { if (confirm('هل أنت متأكد من الحذف؟')) deleteStore.mutate({ id: s.id }); }} className="p-1.5 text-[#C41E3A] hover:bg-[#FDF2F2]">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ===== PHARMACIES =====
function PharmaciesTab({ showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  const { data: pharmacies } = trpc.admin.pharmaciesList.useQuery();
  const utils = trpc.useUtils();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', category: '', description: '', city: '', image: '', logo: '', rating: '4.5' });

  const createPharmacy = trpc.admin.createPharmacy.useMutation({
    onSuccess: () => { utils.admin.pharmaciesList.invalidate(); utils.admin.stats.invalidate(); setShowForm(false); setForm({ name: '', category: '', description: '', city: '', image: '', logo: '', rating: '4.5' }); showToast('تم إضافة الصيدلية بنجاح', 'success'); },
    onError: (err) => showToast('خطأ: ' + err.message, 'error'),
  });

  const deletePharmacy = trpc.admin.deletePharmacy.useMutation({
    onSuccess: () => { utils.admin.pharmaciesList.invalidate(); utils.admin.stats.invalidate(); showToast('تم الحذف', 'success'); },
    onError: (err) => showToast('خطأ: ' + err.message, 'error'),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-header">الصيدليات</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-brand text-sm"><Plus size={16} /> إضافة صيدلية</button>
      </div>

      {showForm && (
        <form onSubmit={(e) => { e.preventDefault(); createPharmacy.mutate(form); }} className="bg-white border border-[#E2E4E8] p-5 mb-5">
          <h3 className="font-cairo font-semibold text-sm text-[#1A1A2E] mb-4 pb-2 border-b border-[#E2E4E8]">صيدلية جديدة</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input placeholder="اسم الصيدلية *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
            <input placeholder="التصنيف *" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field" required />
            <input placeholder="المدينة" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field" />
            <input placeholder="التقييم" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input-field" />
            <ImageUpload label="صورة الغلاف" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
            <ImageUpload label="شعار الصيدلية" value={form.logo} onChange={(v) => setForm({ ...form, logo: v })} />
            <textarea placeholder="وصف الصيدلية" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field sm:col-span-2" rows={2} />
          </div>
          <button type="submit" disabled={createPharmacy.isPending} className="btn-brand mt-4 disabled:opacity-50">{createPharmacy.isPending ? 'جاري...' : 'إضافة الصيدلية'}</button>
        </form>
      )}

      <div className="bg-white border border-[#E2E4E8] overflow-hidden">
        <table className="table-official">
          <thead><tr><th>الصيدلية</th><th>التصنيف</th><th>المدينة</th><th>المنتجات</th><th></th></tr></thead>
          <tbody>
            {pharmacies?.length === 0 && <tr><td colSpan={5} className="text-center text-[#8A8A9A] py-8">لا توجد صيدليات</td></tr>}
            {pharmacies?.map((p) => (
              <tr key={p.id}>
                <td><div className="flex items-center gap-3"><img src={p.logo || p.image || ''} alt="" className="w-9 h-9 object-cover border border-[#E2E4E8]" /><span className="font-medium">{p.name}</span></div></td>
                <td>{p.category}</td><td>{p.city}</td><td>{p.productsCount}</td>
                <td><button onClick={() => { if (confirm('هل أنت متأكد؟')) deletePharmacy.mutate({ id: p.id }); }} className="p-1.5 text-[#C41E3A] hover:bg-[#FDF2F2]"><Trash2 size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ===== PRODUCTS (shortened) =====
function ProductsTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">المنتجات</h2><p className="text-[#8A8A9A] text-sm">قسم المنتجات متاح في لوحة التحكم</p></div>;
}
function OrdersTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">الطلبات</h2><p className="text-[#8A8A9A] text-sm">قسم الطلبات متاح في لوحة التحكم</p></div>;
}
function UsersTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">المستخدمين</h2><p className="text-[#8A8A9A] text-sm">قسم المستخدمين متاح في لوحة التحكم</p></div>;
}
function AdminsTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">المديرين</h2><p className="text-[#8A8A9A] text-sm">قسم المديرين متاح في لوحة التحكم</p></div>;
}
function PartnersTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">الشركاء</h2><p className="text-[#8A8A9A] text-sm">قسم الشركاء متاح في لوحة التحكم</p></div>;
}
function TransportTab({ showToast: _showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  return <div><h2 className="section-header">نقل الخيل</h2><p className="text-[#8A8A9A] text-sm">قسم نقل الخيل متاح في لوحة التحكم</p></div>;
}
function ConsultationsTab() {
  return <div><h2 className="section-header">الاستشارات</h2><p className="text-[#8A8A9A] text-sm">قسم الاستشارات متاح في لوحة التحكم</p></div>;
}

// ===== SETTINGS =====
function SettingsTab({ showToast }: { showToast: (m: string, t: 'success' | 'error') => void }) {
  const { settings, updateSetting, toggleSetting, resetSettings } = useSite();
  const [activeSubTab, setActiveSubTab] = useState<'visibility' | 'content' | 'colors'>('visibility');

  const subTabs = [
    { id: 'visibility' as const, label: 'إظهار/إخفاء', icon: Eye },
    { id: 'content' as const, label: 'المحتوى', icon: Type },
    { id: 'colors' as const, label: 'الألوان', icon: Palette },
  ];

  const visibilityItems = [
    { key: 'showHero' as const, label: 'الهيدر الرئيسي', desc: 'القسم العلوي مع العنوان واللوجو' },
    { key: 'showServices' as const, label: 'خدماتنا', desc: 'أيقونات الخدمات الستة' },
    { key: 'showBanners' as const, label: 'البنرات الإعلانية', desc: 'البنرات الترويجية' },
    { key: 'showFeaturedStores' as const, label: 'المتاجر المميزة', desc: 'قسم المتاجر في الصفحة الرئيسية' },
    { key: 'showHowItWorks' as const, label: 'قسم "مع رباط الخيل"', desc: 'المميزات الثلاث' },
    { key: 'showStats' as const, label: 'الإحصائيات', desc: 'أرقام المنصة' },
    { key: 'showTestimonials' as const, label: 'آراء المستخدمين', desc: 'قسم التقييمات' },
    { key: 'showPartners' as const, label: 'شركاء النجاح', desc: 'شعارات الشركاء' },
    { key: 'showCTA' as const, label: 'قسم التسجيل', desc: 'دعوة الانضمام في الأسفل' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-header">إعدادات الموقع</h2>
        <div className="flex gap-2">
          <button onClick={() => { if (confirm('هل أنت متأكد من إعادة الإعدادات الافتراضية؟')) { resetSettings(); showToast('تم إعادة الإعدادات الافتراضية', 'success'); } }} className="btn-outline text-sm flex items-center gap-1"><RotateCcw size={14} /> إعادة ضبط</button>
          <button onClick={() => showToast('تم حفظ الإعدادات', 'success')} className="btn-brand text-sm flex items-center gap-1"><Save size={14} /> حفظ</button>
        </div>
      </div>

      <div className="flex gap-1 mb-5 bg-white border border-[#E2E4E8] p-1 w-fit">
        {subTabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveSubTab(tab.id)} className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors ${activeSubTab === tab.id ? 'text-white bg-[#7B1A1A]' : 'text-[#4A4A5A] hover:text-[#7B1A1A]'}`}>
            <tab.icon size={15} /> {tab.label}
          </button>
        ))}
      </div>

      {activeSubTab === 'visibility' && (
        <div className="bg-white border border-[#E2E4E8]">
          {visibilityItems.map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 border-b border-[#EEEFF2] last:border-0">
              <div>
                <p className="text-[#1A1A2E] text-sm font-medium">{item.label}</p>
                <p className="text-[#8A8A9A] text-xs">{item.desc}</p>
              </div>
              <button onClick={() => toggleSetting(item.key)} className={`relative w-11 h-6 transition-colors ${settings[item.key] ? 'bg-[#7B1A1A]' : 'bg-[#E2E4E8]'}`}>
                <span className={`absolute top-0.5 w-5 h-5 bg-white transition-transform ${settings[item.key] ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === 'content' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E2E4E8] p-5">
            <h3 className="font-cairo font-semibold text-sm text-[#1A1A2E] mb-3 pb-2 border-b border-[#E2E4E8] flex items-center gap-2"><Type size={16} className="text-[#7B1A1A]" /> الهيدر الرئيسي</h3>
            <div className="grid grid-cols-1 gap-3">
              <input placeholder="عنوان الهيدر" value={settings.heroTitle} onChange={(e) => updateSetting('heroTitle', e.target.value)} className="input-field" />
              <input placeholder="وصف الهيدر" value={settings.heroSubtitle} onChange={(e) => updateSetting('heroSubtitle', e.target.value)} className="input-field" />
            </div>
          </div>

          <div className="bg-white border border-[#E2E4E8] p-5">
            <h3 className="font-cairo font-semibold text-sm text-[#1A1A2E] mb-3 pb-2 border-b border-[#E2E4E8] flex items-center gap-2"><Image size={16} className="text-[#7B1A1A]" /> البنر الأول</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="عنوان البنر" value={settings.banner1Title} onChange={(e) => updateSetting('banner1Title', e.target.value)} className="input-field" />
              <input placeholder="رابط البنر" value={settings.banner1Link} onChange={(e) => updateSetting('banner1Link', e.target.value)} className="input-field" />
              <input placeholder="وصف البنر" value={settings.banner1Subtitle} onChange={(e) => updateSetting('banner1Subtitle', e.target.value)} className="input-field sm:col-span-2" />
              <div className="sm:col-span-2"><ImageUpload label="صورة البنر" value={settings.banner1Image} onChange={(v) => updateSetting('banner1Image', v)} /></div>
            </div>
          </div>

          <div className="bg-white border border-[#E2E4E8] p-5">
            <h3 className="font-cairo font-semibold text-sm text-[#1A1A2E] mb-3 pb-2 border-b border-[#E2E4E8] flex items-center gap-2"><Image size={16} className="text-[#7B1A1A]" /> البنر الثاني</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="عنوان البنر" value={settings.banner2Title} onChange={(e) => updateSetting('banner2Title', e.target.value)} className="input-field" />
              <input placeholder="رابط البنر" value={settings.banner2Link} onChange={(e) => updateSetting('banner2Link', e.target.value)} className="input-field" />
              <input placeholder="وصف البنر" value={settings.banner2Subtitle} onChange={(e) => updateSetting('banner2Subtitle', e.target.value)} className="input-field sm:col-span-2" />
              <div className="sm:col-span-2"><ImageUpload label="صورة البنر" value={settings.banner2Image} onChange={(v) => updateSetting('banner2Image', v)} /></div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'colors' && (
        <div className="space-y-3">
          {[
            { key: 'brandColor' as const, label: 'اللون الرئيسي (Brand)', desc: 'يظهر في الهيدر والأزرار', default: '#7B1A1A' },
            { key: 'goldColor' as const, label: 'لون التمييز (Accent)', desc: 'التفاصيل والتمييز', default: '#8B7355' },
            { key: 'bgColor' as const, label: 'لون الخلفية', desc: 'خلفية الصفحة العامة', default: '#FFFFFF' },
            { key: 'surfaceColor' as const, label: 'لون البطاقات', desc: 'خلفية البطاقات', default: '#FFFFFF' },
            { key: 'textColor' as const, label: 'لون النص', desc: 'لون النصوص الرئيسية', default: '#1A1A2E' },
          ].map((color) => (
            <div key={color.key} className="bg-white border border-[#E2E4E8] p-4 flex items-center gap-4">
              <input type="color" value={settings[color.key]} onChange={(e) => updateSetting(color.key, e.target.value)} className="w-12 h-12 cursor-pointer border border-[#E2E4E8]" />
              <div className="flex-1">
                <p className="text-[#1A1A2E] text-sm font-medium">{color.label}</p>
                <p className="text-[#8A8A9A] text-xs">{color.desc}</p>
                <div className="flex items-center gap-2 mt-1">
                  <input value={settings[color.key]} onChange={(e) => updateSetting(color.key, e.target.value)} className="input-field w-28 text-xs font-mono" dir="ltr" />
                  <button onClick={() => updateSetting(color.key, color.default)} className="text-xs text-[#7B1A1A] hover:underline">استعادة</button>
                </div>
              </div>
              <div className="w-8 h-8 border border-[#E2E4E8] flex-shrink-0" style={{ backgroundColor: settings[color.key] }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
