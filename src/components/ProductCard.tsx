import { useState } from 'react';
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/stores';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      storeName: product.storeName,
    });
    setQuantity(1);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleIncrement = () => {
    setQuantity((q) => q + 1);
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      storeName: product.storeName,
    });
  };

  const handleDecrement = () => {
    if (quantity <= 1) {
      setQuantity(0);
    } else {
      setQuantity((q) => q - 1);
    }
  };

  return (
    <div className="card-base group relative">
      {/* Toast */}
      {showToast && (
        <div className="absolute top-3 right-3 z-10 bg-success text-white text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-lg animate-fade-in-up">
          <Check size={14} />
          تمت الإضافة
        </div>
      )}

      {/* Image */}
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        {/* Store Badge */}
        <span className="absolute top-3 right-3 bg-bg-warm/95 text-text-primary text-xs font-medium px-2.5 py-1 rounded-full">
          {product.storeName}
        </span>
        {product.oldPrice && (
          <span className="absolute top-3 left-3 bg-error/90 text-white text-xs font-bold px-2 py-1 rounded-full">
            خصم
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm text-text-primary font-medium line-clamp-2 min-h-[40px]">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mt-2">
          <span className="font-cairo font-bold text-lg text-primary-red">
            {product.price.toLocaleString()} ر.س
          </span>
          {product.oldPrice && (
            <span className="text-sm text-text-muted line-through">
              {product.oldPrice.toLocaleString()} ر.س
            </span>
          )}
        </div>

        {/* Add to Cart */}
        {quantity === 0 ? (
          <button
            onClick={handleAdd}
            className="w-full mt-3 bg-primary-red text-white font-cairo font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-red-dark transition-colors"
          >
            <ShoppingCart size={16} />
            أضف للسلة
          </button>
        ) : (
          <div className="flex items-center gap-2 mt-3 bg-bg-warm rounded-xl p-1.5">
            <button
              onClick={handleDecrement}
              className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-accent-gold/20 transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="flex-1 text-center font-semibold text-text-primary">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-accent-gold/20 transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
