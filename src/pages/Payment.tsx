import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HandCoins, CreditCard, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const methods = [
  { id: 'cod', icon: HandCoins, title: 'الدفع عند الاستلام', desc: 'ادفع نقداً عند الاستلام', fee: 15 },
  { id: 'card', icon: CreditCard, title: 'بطاقة ائتمانية', desc: 'الدفع بأمان باستخدام بطاقتك', fee: 0 },
  { id: 'applepay', icon: () => <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M17.72 9.73c-.04-1.54.63-2.71 1.98-3.57-.75-1.08-1.89-1.67-3.38-1.78-1.42-.11-2.94.83-3.5.83-.58 0-1.97-.79-3.04-.79C6.27 4.49 3 6.9 3 10.83c0 1.17.21 2.38.64 3.63.57 1.58 2.63 5.46 4.78 5.4 1.14-.03 1.94-.81 3.42-.81 1.44 0 2.19.81 3.46.78 2.42-.04 4.05-4.12 4.6-5.71-2.92-1.38-2.7-4.03-2.18-5.39zM14.8 3.5c1.24-1.5 2.1-3.58 1.87-5.5-1.68.08-3.6 1.1-4.74 2.56-1.14 1.42-2.1 3.63-1.84 5.54 1.93.15 3.66-.84 4.71-2.6z" /></svg>, title: 'Apple Pay', desc: 'الدفع السريع بـ Apple Pay', fee: 0 },
  { id: 'stcpay', icon: () => <span className="text-xs font-bold text-[#5C2684]">STC</span>, title: 'STC Pay', desc: 'الدفع عبر محفظة STC Pay', fee: 0 },
];

export default function Payment() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [selected, setSelected] = useState('cod');
  const [processing, setProcessing] = useState(false);
  const [cardForm, setCardForm] = useState({ number: '', expiry: '', cvv: '', holder: '' });

  useEffect(() => { window.scrollTo(0, 0); if (items.length === 0) navigate('/cart'); }, [items, navigate]);

  const shipping = 50;
  const fee = methods.find((m) => m.id === selected)?.fee || 0;
  const total = totalPrice + shipping + fee;

  const handleConfirm = () => {
    setProcessing(true);
    setTimeout(() => { clearCart(); setProcessing(false); navigate('/?payment=success'); }, 2000);
  };

  return (
    <div className="min-h-screen pt-[72px] bg-bg-cream">
      <div className="section-padding">
        <div className="container-main px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <h2 className="font-cairo font-bold text-xl text-text-primary mb-6">اختر طريقة الدفع</h2>
              <div className="space-y-3">
                {methods.map((m) => (
                  <button key={m.id} onClick={() => setSelected(m.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-right transition-colors ${selected === m.id ? 'border-primary-red bg-primary-red/5' : 'border-border-light hover:border-accent-gold'}`}>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${selected === m.id ? 'border-primary-red' : 'border-border-light'}`}>
                      {selected === m.id && <div className="w-2.5 h-2.5 rounded-full bg-primary-red" />}
                    </div>
                    <div className="w-10 h-10 bg-bg-warm rounded-lg flex items-center justify-center flex-shrink-0"><m.icon size={24} className="text-text-primary" /></div>
                    <div className="flex-1"><p className="font-cairo font-semibold text-text-primary text-sm">{m.title}</p><p className="text-text-muted text-xs">{m.desc}</p></div>
                    {m.fee > 0 && <span className="text-error text-xs font-medium">+{m.fee} ر.س</span>}
                  </button>
                ))}
              </div>
              {selected === 'card' && (
                <div className="mt-6 bg-white rounded-2xl border border-border-light p-6 space-y-4">
                  <div><label className="block text-text-primary text-sm font-medium mb-1.5">رقم البطاقة</label><input type="text" placeholder="0000 0000 0000 0000" maxLength={19} value={cardForm.number} onChange={(e) => setCardForm((p) => ({ ...p, number: e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ') }))} className="w-full px-4 py-3 bg-bg-warm border border-border-light rounded-xl text-text-primary text-sm font-mono focus:outline-none focus:border-primary-red" /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-text-primary text-sm font-medium mb-1.5">تاريخ الانتهاء</label><input type="text" placeholder="MM/YY" maxLength={5} value={cardForm.expiry} onChange={(e) => setCardForm((p) => ({ ...p, expiry: e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2') }))} className="w-full px-4 py-3 bg-bg-warm border border-border-light rounded-xl text-text-primary text-sm font-mono focus:outline-none focus:border-primary-red" /></div>
                    <div><label className="block text-text-primary text-sm font-medium mb-1.5">CVV</label><input type="text" placeholder="123" maxLength={3} value={cardForm.cvv} onChange={(e) => setCardForm((p) => ({ ...p, cvv: e.target.value.replace(/\D/g, '') }))} className="w-full px-4 py-3 bg-bg-warm border border-border-light rounded-xl text-text-primary text-sm font-mono focus:outline-none focus:border-primary-red" /></div>
                  </div>
                  <div><label className="block text-text-primary text-sm font-medium mb-1.5">اسم حامل البطاقة</label><input type="text" placeholder="الاسم كما يظهر على البطاقة" value={cardForm.holder} onChange={(e) => setCardForm((p) => ({ ...p, holder: e.target.value }))} className="w-full px-4 py-3 bg-bg-warm border border-border-light rounded-xl text-text-primary text-sm focus:outline-none focus:border-primary-red" /></div>
                </div>
              )}
            </div>
            <div className="lg:w-96">
              <div className="bg-bg-warm rounded-2xl p-6 sticky top-24">
                <h3 className="font-cairo font-semibold text-lg text-text-primary mb-5">ملخص الطلب</h3>
                <div className="space-y-3 mb-5 max-h-48 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0"><p className="text-xs text-text-primary truncate">{item.name}</p><p className="text-text-muted text-[10px]">x{item.quantity}</p></div>
                      <span className="text-primary-red text-xs font-bold">{(item.price * item.quantity).toLocaleString()} ر.س</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border-light pt-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-text-muted">المجموع</span><span className="text-text-primary">{totalPrice.toLocaleString()} ر.س</span></div>
                  <div className="flex justify-between text-sm"><span className="text-text-muted">الشحن</span><span className="text-text-primary">{shipping} ر.س</span></div>
                  {fee > 0 && <div className="flex justify-between text-sm"><span className="text-text-muted">رسوم</span><span className="text-text-primary">{fee} ر.س</span></div>}
                  <div className="flex justify-between font-cairo font-bold text-lg pt-2 border-t border-border-light"><span className="text-text-primary">الإجمالي</span><span className="text-primary-red">{total.toLocaleString()} ر.س</span></div>
                </div>
                <button onClick={handleConfirm} disabled={processing} className="w-full mt-6 btn-primary flex items-center justify-center gap-2 disabled:opacity-70">
                  {processing ? (<><Loader2 size={18} className="animate-spin" />جاري المعالجة...</>) : (<><CheckCircle size={18} />تأكيد الدفع — {total.toLocaleString()} ر.س</>)}
                </button>
                <button onClick={() => navigate('/cart')} className="w-full mt-3 flex items-center justify-center gap-1 text-primary-red font-medium text-sm hover:text-primary-red-light"><ArrowRight size={16} />العودة للسلة</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
