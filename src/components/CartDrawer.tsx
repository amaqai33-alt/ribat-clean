import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, totalPrice } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-full sm:w-[420px] bg-bg-cream z-[70] shadow-2xl transform transition-transform duration-400 flex flex-col ${
          isCartOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border-light bg-primary-red">
          <h2 className="font-cairo font-bold text-lg text-white">
            سلة المشتريات
            {items.length > 0 && (
              <span className="text-sm font-normal text-white/60 mr-2">
                ({items.length} منتج)
              </span>
            )}
          </h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="إغلاق"
          >
            <X size={20} className="text-white" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart size={64} className="text-text-muted/30 mb-4" />
              <p className="font-cairo font-semibold text-lg text-text-primary mb-2">
                سلة المشتريات فارغة
              </p>
              <p className="text-text-muted text-sm mb-6">
                ابدأ التسوق واكتشف منتجاتنا
              </p>
              <Link
                to="/stores"
                onClick={() => setIsCartOpen(false)}
                className="btn-outline text-sm"
              >
                تصفح المتاجر
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-white rounded-xl border border-border-light"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-primary-red font-medium mb-0.5">
                      {item.storeName}
                    </p>
                    <p className="text-sm text-text-primary font-medium truncate">
                      {item.name}
                    </p>
                    <p className="text-primary-red font-bold text-sm mt-1">
                      {item.price} ر.س
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center bg-bg-warm rounded-md hover:bg-accent-gold/20 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center bg-bg-warm rounded-md hover:bg-accent-gold/20 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="mr-auto p-1.5 text-error hover:bg-error/10 rounded-md transition-colors"
                        aria-label="حذف"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-border-light bg-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-text-primary font-medium">الإجمالي</span>
              <span className="font-cairo font-bold text-xl text-primary-red">
                {totalPrice.toLocaleString()} ر.س
              </span>
            </div>
            <Link
              to="/cart"
              onClick={() => setIsCartOpen(false)}
              className="block w-full text-center btn-primary"
            >
              إتمام الشراء
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
