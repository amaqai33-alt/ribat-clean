import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { trpc } from '@/providers/trpc';
import {
  Wallet, Phone, User, LogOut, ChevronLeft, CreditCard, ArrowUp, ArrowDown,
  ShoppingBag, Stethoscope, Shield, MapPin, Plus, X, Pencil, Home, Building, Trash2,
} from 'lucide-react';

interface LocalUser {
  id: number;
  name: string;
  phone: string;
  role: string;
  avatar?: string;
  email?: string;
}

export default function Profile() {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  const [toast, setToast] = useState('');

  const [addressForm, setAddressForm] = useState({
    label: '', city: '', district: '', street: '', building: '', apartment: '', zipCode: '', isDefault: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch { setUser(null); }
    }
  }, []);

  const utils = trpc.useUtils();

  const { data: wallet } = trpc.wallet.get.useQuery(
    { userId: user?.id || 0 }, { enabled: !!user }
  );
  const { data: txList } = trpc.wallet.transactions.useQuery(
    { walletId: wallet?.id || 0 }, { enabled: !!wallet }
  );
  const { data: addressesList } = trpc.addresses.list.useQuery(
    { userId: user?.id || 0 }, { enabled: !!user }
  );

  // Mutations
  const updateAvatar = trpc.auth.updateProfile.useMutation({
    onSuccess: (data) => {
      if (user && data.user) {
        const updated = { ...user, avatar: data.user.avatar || undefined };
        setUser(updated);
        localStorage.setItem('user', JSON.stringify(updated));
      }
      setToast('تم تحديث الصورة');
      setTimeout(() => setToast(''), 2000);
    },
  });

  const createAddress = trpc.addresses.create.useMutation({
    onSuccess: () => {
      utils.addresses.list.invalidate();
      resetAddressForm();
      setToast('تم إضافة العنوان');
      setTimeout(() => setToast(''), 2000);
    },
  });

  const updateAddress = trpc.addresses.update.useMutation({
    onSuccess: () => {
      utils.addresses.list.invalidate();
      resetAddressForm();
      setToast('تم تحديث العنوان');
      setTimeout(() => setToast(''), 2000);
    },
  });

  const deleteAddress = trpc.addresses.delete.useMutation({
    onSuccess: () => {
      utils.addresses.list.invalidate();
      setToast('تم حذف العنوان');
      setTimeout(() => setToast(''), 2000);
    },
  });

  const resetAddressForm = () => {
    setAddressForm({ label: '', city: '', district: '', street: '', building: '', apartment: '', zipCode: '', isDefault: false });
    setShowAddressForm(false);
    setEditingAddress(null);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressForm.label.trim() || !addressForm.city.trim()) return;
    if (editingAddress) {
      updateAddress.mutate({ id: editingAddress.id, ...addressForm });
    } else {
      createAddress.mutate({ userId: user?.id || 0, ...addressForm });
    }
  };

  const startEditAddress = (addr: any) => {
    setEditingAddress(addr);
    setAddressForm({
      label: addr.label, city: addr.city, district: addr.district || '', street: addr.street || '',
      building: addr.building || '', apartment: addr.apartment || '', zipCode: addr.zipCode || '',
      isDefault: addr.isDefault,
    });
    setShowAddressForm(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-brand/10 flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-brand" />
          </div>
          <p className="text-text mb-2 font-medium">يجب تسجيل الدخول أولاً</p>
          <p className="text-text-muted text-sm mb-6">سجل دخولك للوصول إلى حسابك ومحفظتك</p>
          <Link to="/login-otp" className="btn-brand px-8">تسجيل الدخول</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 bg-bg">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 bg-success text-white rounded-lg shadow-lg text-sm font-medium">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="bg-brand py-8">
        <div className="container-fluid">
          <div className="flex items-center gap-4">
            {/* Avatar with upload */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-white/20 overflow-hidden flex items-center justify-center text-white font-cairo font-bold text-xl border-2 border-white/40">
                {user.avatar ? (
                  <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                ) : (
                  user.name?.charAt(0) || 'U'
                )}
              </div>
              <label className="absolute -bottom-1 -left-1 w-6 h-6 bg-gold rounded-full flex items-center justify-center cursor-pointer shadow-md">
                <Pencil size={12} className="text-white" />
                <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    const base64 = reader.result as string;
                    updateAvatar.mutate({ avatar: base64 });
                  };
                  reader.readAsDataURL(file);
                }} />
              </label>
            </div>
            <div>
              <h1 className="font-cairo font-bold text-xl text-white">{user.name}</h1>
              <p className="text-white/60 text-sm flex items-center gap-1">
                <Phone size={14} /> {user.phone}
              </p>
              {(user.role === 'admin' || user.role === 'superadmin') && (
                <span className="inline-flex items-center gap-1 bg-gold/20 text-gold text-xs px-2 py-0.5 rounded-full mt-1">
                  <Shield size={10} /> مدير
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Card */}
      <div className="container-fluid -mt-6">
        <div className="bg-gradient-to-br from-brand to-brand-dark rounded-2xl p-5 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet size={20} className="text-gold" />
              <span className="text-white/80 text-sm">المحفظة</span>
            </div>
            <span className="text-gold text-xs font-medium">SAR</span>
          </div>
          <p className="text-3xl font-bold mt-3">
            {wallet ? parseFloat(wallet.balance).toLocaleString() : '0'}
            <span className="text-sm font-normal text-white/60 mr-1">ر.س</span>
          </p>
          <div className="flex gap-3 mt-4">
            <button className="flex-1 bg-white/10 rounded-xl py-2.5 text-sm font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-1">
              <ArrowDown size={16} /> شحن
            </button>
            <button className="flex-1 bg-white/10 rounded-xl py-2.5 text-sm font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-1">
              <ArrowUp size={16} /> سحب
            </button>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="container-fluid mt-6">
        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
          <Link to="/cart" className="flex items-center gap-3 p-4 border-b border-border hover:bg-bg transition-colors">
            <ShoppingBag size={20} className="text-brand" />
            <span className="flex-1 text-text text-sm">سلة التسوق</span>
            <ChevronLeft size={16} className="text-text-muted" />
          </Link>
          <Link to="/orders" className="flex items-center gap-3 p-4 border-b border-border hover:bg-bg transition-colors">
            <CreditCard size={20} className="text-brand" />
            <span className="flex-1 text-text text-sm">طلباتي</span>
            <ChevronLeft size={16} className="text-text-muted" />
          </Link>
          <Link to="/consultations" className="flex items-center gap-3 p-4 border-b border-border hover:bg-bg transition-colors">
            <Stethoscope size={20} className="text-brand" />
            <span className="flex-1 text-text text-sm">استشاراتي</span>
            <ChevronLeft size={16} className="text-text-muted" />
          </Link>
          {(user.role === 'admin' || user.role === 'superadmin') && (
            <Link to="/admin" className="flex items-center gap-3 p-4 border-b border-border hover:bg-bg transition-colors">
              <Shield size={20} className="text-gold" />
              <span className="flex-1 text-text text-sm font-medium">لوحة التحكم</span>
              <ChevronLeft size={16} className="text-text-muted" />
            </Link>
          )}
          <button onClick={handleLogout} className="w-full flex items-center gap-3 p-4 text-error hover:bg-red-50 transition-colors">
            <LogOut size={20} />
            <span className="flex-1 text-sm text-right">تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* ===== MY ADDRESSES ===== */}
      <div className="container-fluid mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-cairo font-bold text-base text-text flex items-center gap-2">
            <MapPin size={18} className="text-brand" /> عنواني
          </h2>
          {!showAddressForm && (
            <button onClick={() => setShowAddressForm(true)} className="text-brand text-sm flex items-center gap-1">
              <Plus size={16} /> إضافة
            </button>
          )}
        </div>

        {/* Address Form */}
        {showAddressForm && (
          <form onSubmit={handleAddressSubmit} className="bg-surface rounded-xl p-4 shadow-sm border border-border mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-cairo font-semibold text-sm text-text">
                {editingAddress ? 'تعديل العنوان' : 'عنوان جديد'}
              </h3>
              <button type="button" onClick={resetAddressForm} className="p-1 text-text-muted hover:text-text">
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="العنوان (مثال: المنزل، العمل) *" value={addressForm.label}
                onChange={(e) => setAddressForm({ ...addressForm, label: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" required />
              <input placeholder="المدينة *" value={addressForm.city}
                onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" required />
              <input placeholder="الحي" value={addressForm.district}
                onChange={(e) => setAddressForm({ ...addressForm, district: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" />
              <input placeholder="الشارع" value={addressForm.street}
                onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" />
              <input placeholder="المبنى" value={addressForm.building}
                onChange={(e) => setAddressForm({ ...addressForm, building: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" />
              <input placeholder="الشقة" value={addressForm.apartment}
                onChange={(e) => setAddressForm({ ...addressForm, apartment: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" />
              <input placeholder="الرمز البريدي" value={addressForm.zipCode}
                onChange={(e) => setAddressForm({ ...addressForm, zipCode: e.target.value })}
                className="px-3 py-2.5 bg-bg border border-border rounded-lg text-sm" />
              <label className="flex items-center gap-2 px-3 py-2.5 cursor-pointer">
                <input type="checkbox" checked={addressForm.isDefault}
                  onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                  className="rounded" />
                <span className="text-text text-sm">العنوان الافتراضي</span>
              </label>
            </div>
            <button type="submit" disabled={createAddress.isPending || updateAddress.isPending}
              className="w-full mt-3 btn-brand text-sm py-2.5 disabled:opacity-50">
              {editingAddress ? 'تحديث العنوان' : 'إضافة العنوان'}
            </button>
          </form>
        )}

        {/* Addresses List */}
        <div className="space-y-3">
          {addressesList?.length === 0 && (
            <p className="text-center text-text-muted text-sm py-4">لا توجد عناوين مسجلة</p>
          )}
          {addressesList?.map((addr) => (
            <div key={addr.id} className={`bg-surface rounded-xl p-4 shadow-sm border ${addr.isDefault ? 'border-gold/50' : 'border-border'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {addr.label.includes('عمل') ? <Building size={18} className="text-brand" /> : <Home size={18} className="text-brand" />}
                  <div>
                    <p className="text-text text-sm font-medium flex items-center gap-2">
                      {addr.label}
                      {addr.isDefault && <span className="text-[10px] bg-gold/20 text-gold px-1.5 py-0.5 rounded-full">افتراضي</span>}
                    </p>
                    <p className="text-text-muted text-xs mt-0.5">
                      {addr.city}{addr.district ? `، ${addr.district}` : ''}{addr.street ? `، ${addr.street}` : ''}
                      {addr.building ? `، مبنى ${addr.building}` : ''}{addr.apartment ? `، شقة ${addr.apartment}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => startEditAddress(addr)} className="p-1.5 text-text-muted hover:text-brand rounded-lg">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => { if (confirm('هل أنت متأكد من الحذف؟')) deleteAddress.mutate({ id: addr.id }); }}
                    className="p-1.5 text-text-muted hover:text-error rounded-lg">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      {txList && txList.length > 0 && (
        <div className="container-fluid mt-6">
          <h2 className="font-cairo font-bold text-base text-text mb-3">آخر العمليات</h2>
          <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
            {txList.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 border-b border-border last:border-0">
                <div>
                  <p className="text-text text-sm">{tx.description}</p>
                  <p className="text-text-muted text-xs">{new Date(tx.createdAt).toLocaleDateString('ar-SA')}</p>
                </div>
                <span className={`font-bold text-sm ${tx.type === 'deposit' || tx.type === 'refund' ? 'text-success' : 'text-brand'}`}>
                  {tx.type === 'deposit' || tx.type === 'refund' ? '+' : '-'}{parseFloat(tx.amount).toLocaleString()} ر.س
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
