import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { trpc } from '@/providers/trpc';
import { Phone, ArrowLeft, Loader2, Mail, Lock, User, Shield, Eye, EyeOff } from 'lucide-react';

type LoginMode = 'user' | 'admin';
type UserStep = 'phone' | 'code';
type AdminStep = 'check' | 'create' | 'login';

// Format API errors into readable messages
function formatError(err: any): string {
  if (!err) return 'حدث خطأ غير معروف';
  // If the error message contains HTML (from static hosting fallback)
  if (err.message && err.message.includes('<!DOCTYPE')) {
    return 'الـ Backend غير متاح على هذا الرابط. شغّل الموقع محلياً: npm run dev';
  }
  if (err.message && err.message.includes('<')) {
    return 'الـ Backend غير متاح. شغّل: npm run dev';
  }
  // tRPC network error
  if (err.message === 'Unable to fetch') {
    return 'لا يمكن الاتصال بالخادم. شغّل الموقع محلياً: npm run dev';
  }
  return err.message || 'حدث خطأ غير متوقع';
}

export default function LoginOTP() {
  const [mode, setMode] = useState<LoginMode>('user');
  const [userStep, setUserStep] = useState<UserStep>('phone');
  const [adminStep, setAdminStep] = useState<AdminStep>('check');

  // User fields
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  // Admin fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');

  // Check if first admin exists
  const { data: firstAdminCheck, isLoading: checkingAdmin } = trpc.adminAuth.checkFirstAdmin.useQuery();

  // When switching to admin mode, determine which form to show
  useEffect(() => {
    if (mode === 'admin') {
      if (firstAdminCheck?.exists) {
        setAdminStep('login');
      } else {
        setAdminStep('create');
      }
    }
  }, [mode, firstAdminCheck]);

  // User OTP mutations
  const sendMutation = trpc.otp.send.useMutation({
    onSuccess: () => setUserStep('code'),
    onError: (err) => setError(formatError(err)),
  });

  const verifyMutation = trpc.otp.verify.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/';
    },
    onError: (err) => setError(formatError(err)),
  });

  // Admin mutations
  const createFirstAdminMutation = trpc.adminAuth.createFirstAdmin.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/admin';
    },
    onError: (err) => setError(formatError(err)),
  });

  const adminLoginMutation = trpc.adminAuth.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/admin';
    },
    onError: (err) => setError(formatError(err)),
  });

  // User handlers
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (phone.length < 9) { setError('أدخل رقم جوال صحيح'); return; }
    sendMutation.mutate({ phone });
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (code.length !== 4) { setError('أدخل الرمز المكون من 4 أرقام'); return; }
    verifyMutation.mutate({ phone, code });
  };

  // Admin handlers
  const handleCreateFirstAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!adminName.trim()) { setError('أدخل الاسم'); return; }
    if (!email.trim()) { setError('أدخل البريد الإلكتروني'); return; }
    if (!password.trim() || password.length < 4) { setError('كلمة المرور يجب أن تكون 4 أحرف على الأقل'); return; }
    if (password !== confirmPassword) { setError('كلمتا المرور غير متطابقتين'); return; }
    createFirstAdminMutation.mutate({ email, password, name: adminName });
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('أدخل البريد الإلكتروني'); return; }
    if (!password.trim()) { setError('أدخل كلمة المرور'); return; }
    adminLoginMutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen bg-brand flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-6">
          <img src="/images/logo-ribat.png" alt="رباط الخيل" className="w-20 h-20 mx-auto mb-3" />
          <h1 className="font-cairo font-bold text-2xl text-white">رباط الخيل</h1>
          <p className="text-white/60 text-sm mt-1">تسجيل الدخول</p>
        </div>

        {/* Mode Toggle */}
        <div className="bg-white/10 rounded-xl p-1 mb-6 flex">
          <button
            onClick={() => { setMode('user'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              mode === 'user' ? 'bg-white text-brand' : 'text-white/70 hover:text-white'
            }`}
          >
            <User size={16} /> مستخدم
          </button>
          <button
            onClick={() => { setMode('admin'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              mode === 'admin' ? 'bg-white text-brand' : 'text-white/70 hover:text-white'
            }`}
          >
            <Shield size={16} /> أدمن
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-error text-xs rounded-lg text-center">
              {error}
            </div>
          )}

          {mode === 'user' ? (
            /* ===== USER OTP LOGIN ===== */
            userStep === 'phone' ? (
              <form onSubmit={handleSend}>
                <label className="block text-text font-medium text-sm mb-2">رقم الجوال</label>
                <div className="relative">
                  <Phone size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="tel"
                    placeholder="05xxxxxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sendMutation.isPending}
                  className="w-full mt-4 btn-brand flex items-center justify-center gap-2"
                >
                  {sendMutation.isPending ? <Loader2 size={18} className="animate-spin" /> : 'إرسال الرمز'}
                </button>
                <p className="text-text-muted text-xs text-center mt-3">الرمز التجريبي: 1234</p>
              </form>
            ) : (
              <form onSubmit={handleVerify}>
                <button type="button" onClick={() => setUserStep('phone')} className="flex items-center gap-1 text-brand text-sm mb-4">
                  <ArrowLeft size={16} /> تغيير الرقم
                </button>
                <p className="text-text-muted text-sm mb-2">تم إرسال الرمز إلى {phone}</p>
                <label className="block text-text font-medium text-sm mb-2">رمز التحقق</label>
                <input
                  type="text"
                  placeholder="1234"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className="w-full px-4 py-3 bg-bg border border-border rounded-xl text-text text-center text-2xl font-mono tracking-[0.5em] focus:outline-none focus:border-brand"
                  dir="ltr"
                />
                <button
                  type="submit"
                  disabled={verifyMutation.isPending}
                  className="w-full mt-4 btn-brand flex items-center justify-center gap-2"
                >
                  {verifyMutation.isPending ? <Loader2 size={18} className="animate-spin" /> : 'تأكيد'}
                </button>
              </form>
            )
          ) : (
            /* ===== ADMIN LOGIN / CREATE ===== */
            checkingAdmin ? (
              <div className="text-center py-8">
                <Loader2 size={24} className="animate-spin text-brand mx-auto" />
                <p className="text-text-muted text-sm mt-2">جاري التحقق...</p>
              </div>
            ) : adminStep === 'create' ? (
              /* ===== CREATE FIRST ADMIN ===== */
              <form onSubmit={handleCreateFirstAdmin}>
                <div className="text-center mb-4">
                  <Shield size={32} className="text-brand mx-auto mb-2" />
                  <p className="text-brand font-cairo font-bold text-base">إنشاء أول أدمن</p>
                  <p className="text-text-muted text-xs mt-1">أنت أول شخص يسجل - أنشئ حساب الأدمن</p>
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">الاسم *</label>
                <div className="relative mb-3">
                  <User size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="text"
                    placeholder="اسم المدير"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                  />
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">البريد الإلكتروني *</label>
                <div className="relative mb-3">
                  <Mail size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">كلمة المرور *</label>
                <div className="relative mb-3">
                  <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-10 pl-12 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">تأكيد كلمة المرور *</label>
                <div className="relative mb-4">
                  <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                </div>

                <button
                  type="submit"
                  disabled={createFirstAdminMutation.isPending}
                  className="w-full btn-brand flex items-center justify-center gap-2"
                >
                  {createFirstAdminMutation.isPending ? <Loader2 size={18} className="animate-spin" /> : 'إنشاء حساب الأدمن'}
                </button>
              </form>
            ) : (
              /* ===== ADMIN LOGIN ===== */
              <form onSubmit={handleAdminLogin}>
                <div className="text-center mb-4">
                  <Shield size={32} className="text-brand mx-auto mb-2" />
                  <p className="text-brand font-cairo font-bold text-base">دخول الأدمن</p>
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">البريد الإلكتروني</label>
                <div className="relative mb-3">
                  <Mail size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pr-10 pl-4 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                </div>

                <label className="block text-text font-medium text-sm mb-1.5">كلمة المرور</label>
                <div className="relative mb-4">
                  <Lock size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-10 pl-12 py-3 bg-bg border border-border rounded-xl text-text focus:outline-none focus:border-brand"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={adminLoginMutation.isPending}
                  className="w-full btn-brand flex items-center justify-center gap-2"
                >
                  {adminLoginMutation.isPending ? <Loader2 size={18} className="animate-spin" /> : 'تسجيل الدخول'}
                </button>
              </form>
            )
          )}

          {/* Back to home */}
          <div className="mt-4 text-center">
            <Link to="/" className="text-text-muted text-xs hover:text-brand transition-colors">
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
