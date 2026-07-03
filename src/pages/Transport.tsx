import { useState, useEffect } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { cities, horseTypes, timePreferences } from '@/data/transport';

interface FormData { fromCity: string; toCity: string; horseCount: number; horseType: string; date: string; timePreference: string; ownerName: string; phone: string; notes: string; agreeTerms: boolean; }
interface FormErrors { [key: string]: string; }

export default function Transport() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<FormData>({ fromCity: '', toCity: '', horseCount: 1, horseType: '', date: '', timePreference: '', ownerName: '', phone: '', notes: '', agreeTerms: false });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fromCity) e.fromCity = 'اختر مدينة الانطلاق';
    if (!form.toCity) e.toCity = 'اختر مدينة الوصول';
    if (form.fromCity === form.toCity && form.fromCity) e.toCity = 'يجب اختيار مدينة مختلفة';
    if (!form.horseType) e.horseType = 'اختر نوع الخيل';
    if (!form.date) e.date = 'اختر تاريخ النقل';
    else { const s = new Date(form.date), t = new Date(); t.setHours(0,0,0,0); if (s < t) e.date = 'يجب أن يكون التاريخ في المستقبل'; }
    if (!form.timePreference) e.timePreference = 'اختر وقت التفضيل';
    if (!form.ownerName.trim()) e.ownerName = 'أدخل اسم المالك';
    if (!form.phone.trim()) e.phone = 'أدخل رقم الجوال';
    else if (!/^05\d{8}$/.test(form.phone.trim())) e.phone = 'رقم غير صالح';
    if (!form.agreeTerms) e.agreeTerms = 'يجب الموافقة';
    setErrors(e); return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!validate()) return; setLoading(true); setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500); };
  const chg = (f: keyof FormData, v: string | number | boolean) => { setForm((p) => ({ ...p, [f]: v })); if (errors[f]) setErrors((p) => { const u = { ...p }; delete u[f]; return u; }); };
  const ic = (f: string) => `w-full px-4 py-3 bg-bg border rounded-xl text-text text-sm focus:outline-none focus:border-brand ${errors[f] ? 'border-error' : 'border-border'}`;

  if (submitted) return (
    <div className="min-h-screen pt-14 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <CheckCircle size={64} className="text-success mx-auto mb-4" />
        <h2 className="font-cairo font-bold text-2xl text-text mb-2">تم إرسال طلبك بنجاح!</h2>
        <p className="text-text-muted mb-2">سنتواصل معك خلال 24 ساعة</p>
        <p className="font-cairo font-semibold text-brand mb-6">رقم الطلب: TR-2025-00184</p>
        <button onClick={() => { setSubmitted(false); setForm({ fromCity: '', toCity: '', horseCount: 1, horseType: '', date: '', timePreference: '', ownerName: '', phone: '', notes: '', agreeTerms: false }); }} className="btn-brand">طلب جديد</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-16">
      <div className="bg-brand py-8">
        <div className="container-fluid">
          <h1 className="font-cairo font-bold text-2xl lg:text-3xl text-white">نقل الخيل</h1>
          <p className="text-white/60 text-sm mt-1">خدمة آمنة وموثوقة لنقل خيلك بين المدن</p>
        </div>
      </div>
      <div className="container-fluid py-8">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl overflow-hidden mb-6">
            <img src="/images/transport-hero.jpg" alt="نقل الخيل" className="w-full h-48 sm:h-64 object-cover" />
          </div>
          <div className="bg-surface rounded-2xl shadow-card border-t-4 border-brand p-6 sm:p-8">
            <h2 className="font-cairo font-bold text-xl text-text mb-6 text-center">تفاصيل طلب النقل</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-text text-sm font-medium mb-1.5">من مدينة <span className="text-error">*</span></label><select value={form.fromCity} onChange={(e) => chg('fromCity', e.target.value)} className={ic('fromCity')}><option value="">اختر</option>{cities.map((c) => (<option key={c} value={c}>{c}</option>))}</select>{errors.fromCity && <p className="text-error text-xs mt-1">{errors.fromCity}</p>}</div>
                <div><label className="block text-text text-sm font-medium mb-1.5">إلى مدينة <span className="text-error">*</span></label><select value={form.toCity} onChange={(e) => chg('toCity', e.target.value)} className={ic('toCity')}><option value="">اختر</option>{cities.map((c) => (<option key={c} value={c}>{c}</option>))}</select>{errors.toCity && <p className="text-error text-xs mt-1">{errors.toCity}</p>}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-text text-sm font-medium mb-1.5">عدد الخيول <span className="text-error">*</span></label><input type="number" min={1} max={10} value={form.horseCount} onChange={(e) => chg('horseCount', Number(e.target.value))} className={ic('horseCount')} />{errors.horseCount && <p className="text-error text-xs mt-1">{errors.horseCount}</p>}</div>
                <div><label className="block text-text text-sm font-medium mb-1.5">نوع الخيل <span className="text-error">*</span></label><select value={form.horseType} onChange={(e) => chg('horseType', e.target.value)} className={ic('horseType')}><option value="">اختر</option>{horseTypes.map((t) => (<option key={t} value={t}>{t}</option>))}</select>{errors.horseType && <p className="text-error text-xs mt-1">{errors.horseType}</p>}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-text text-sm font-medium mb-1.5">تاريخ النقل <span className="text-error">*</span></label><input type="date" value={form.date} onChange={(e) => chg('date', e.target.value)} className={ic('date')} />{errors.date && <p className="text-error text-xs mt-1">{errors.date}</p>}</div>
                <div><label className="block text-text text-sm font-medium mb-1.5">وقت التفضيل <span className="text-error">*</span></label><select value={form.timePreference} onChange={(e) => chg('timePreference', e.target.value)} className={ic('timePreference')}><option value="">اختر</option>{timePreferences.map((t) => (<option key={t} value={t}>{t}</option>))}</select>{errors.timePreference && <p className="text-error text-xs mt-1">{errors.timePreference}</p>}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="block text-text text-sm font-medium mb-1.5">اسم المالك <span className="text-error">*</span></label><input type="text" placeholder="الاسم الكامل" value={form.ownerName} onChange={(e) => chg('ownerName', e.target.value)} className={ic('ownerName')} />{errors.ownerName && <p className="text-error text-xs mt-1">{errors.ownerName}</p>}</div>
                <div><label className="block text-text text-sm font-medium mb-1.5">رقم الجوال <span className="text-error">*</span></label><input type="tel" placeholder="05xxxxxxxx" value={form.phone} onChange={(e) => chg('phone', e.target.value)} className={ic('phone')} />{errors.phone && <p className="text-error text-xs mt-1">{errors.phone}</p>}</div>
              </div>
              <div><label className="block text-text text-sm font-medium mb-1.5">ملاحظات</label><textarea rows={3} placeholder="ملاحظات إضافية..." value={form.notes} onChange={(e) => chg('notes', e.target.value)} className={ic('notes')} /></div>
              <div><label className="flex items-start gap-2 cursor-pointer"><input type="checkbox" checked={form.agreeTerms} onChange={(e) => chg('agreeTerms', e.target.checked)} className="w-4 h-4 mt-0.5 accent-brand" /><span className="text-sm text-text">أوافق على شروط نقل الخيل</span></label>{errors.agreeTerms && <p className="text-error text-xs mt-1">{errors.agreeTerms}</p>}</div>
              <button type="submit" disabled={loading} className="w-full btn-brand flex items-center justify-center gap-2 disabled:opacity-70">{loading ? (<><Loader2 size={18} className="animate-spin" />جاري الإرسال...</>) : 'إرسال الطلب'}</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
