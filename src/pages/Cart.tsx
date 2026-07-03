import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, Tag, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [discount, setDiscount] = useState(0);
  const shipping = 50;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'WELCOME15') { setPromoStatus('success'); setDiscount(Math.round(totalPrice * 0.15)); }
    else { setPromoStatus('error'); setDiscount(0); }
  };
  const finalTotal = totalPrice + shipping - discount;

  if (items.length === 0) return (
    <div className="min-h-screen pt-[72px] bg-bg-cream flex items-center justify-center px-4">
      <div className="text-center">
        <ShoppingCart size={80} className="text-text-muted/30 mx-auto mb-4" />
        <p className="font-cairo font-semibold text-xl text-text-primary mb-2">سلة المشتريات فارغة</p>
        <p className="text-text-muted text-sm mb-6">ابدأ التسوق واكتشف منتجاتنا</p>
        <Link to="/stores" className="btn-outline">تصفح المتاجر</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-[72px] bg-bg-cream">
      <div className="section-padding">
        <div className="container-main px-4 sm:px-6 lg:px-12">
          <h1 className="font-cairo font-bold text-2xl text-text-primary mb-8">سلة المشتريات ({items.length} منتج)</h1>
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="bg-white rounded-2xl border border-border-light overflow-hidden">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 border-b border-border-light last:border-0">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-primary-red font-medium">{item.storeName}</p>
                      <p className="text-sm text-text-primary font-medium truncate">{item.name}</p>
                      <p className="text-primary-red font-bold mt-1">{item.price.toLocaleString()} ر.س</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1 bg-bg-warm rounded-lg p-1">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center bg-white rounded-md hover:bg-accent-gold/20"><Minus size={14} /></button>
                          <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center bg-white rounded-md hover:bg-accent-gold/20"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/stores" className="inline-flex items-center gap-1 text-primary-red font-medium text-sm mt-4 hover:text-primary-red-light"><ArrowLeft size={16} />مواصلة التسوق</Link>
            </div>
            <div className="lg:w-96">
              <div className="bg-bg-warm rounded-2xl p-6 sticky top-24">
                <h3 className="font-cairo font-semibold text-lg text-text-primary mb-5">ملخص الطلب</h3>
                <div className="space-y-3 mb-5">
                  <div className="flex justify-between text-sm"><span className="text-text-primary">المجموع</span><span className="font-medium">{totalPrice.toLocaleString()} ر.س</span></div>
                  <div className="flex justify-between text-sm"><span className="text-text-primary">الشحن</span><span className="font-medium">{shipping} ر.س</span></div>
                  {discount > 0 && <div className="flex justify-between text-sm"><span className="text-success">الخصم</span><span className="font-medium text-success">-{discount.toLocaleString()} ر.س</span></div>}
                </div>
                <div className="border-t border-border-light pt-4 mb-5">
                  <div className="flex justify-between"><span className="font-cairo font-semibold text-text-primary">الإجمالي</span><span className="font-cairo font-bold text-xl text-primary-red">{finalTotal.toLocaleString()} ر.س</span></div>
                </div>
                <div className="mb-5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
                      <input type="text" placeholder="أدخل كود الخصم" value={promoCode} onChange={(e) => { setPromoCode(e.target.value); setPromoStatus('idle'); }}
                        className="w-full pr-10 pl-3 py-2.5 bg-white border border-border-light rounded-xl text-sm text-text-primary focus:outline-none focus:border-primary-red" />
                    </div>
                    <button onClick={handlePromo} className="px-4 py-2.5 bg-primary-red text-white font-cairo font-semibold text-sm rounded-xl hover:bg-primary-red-dark">تطبيق</button>
                  </div>
                  {promoStatus === 'success' && <p className="text-success text-xs mt-2 flex items-center gap-1"><Check size={14} />تم تطبيق الخصم</p>}
                  {promoStatus === 'error' && <p className="text-error text-xs mt-2">كود غير صالح</p>}
                </div>
                <Link to="/payment" className="block w-full text-center btn-primary">إتمام الشراء</Link>
                <div className="flex items-center justify-center gap-3 mt-4"><span className="text-text-muted text-[10px]">Visa</span><span className="text-text-muted text-[10px]">Mastercard</span><span className="text-text-muted text-[10px]">Apple Pay</span><span className="text-text-muted text-[10px]">STC Pay</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
