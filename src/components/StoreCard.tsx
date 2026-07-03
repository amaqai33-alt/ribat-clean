import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import type { Store } from '@/data/stores';

interface StoreCardProps {
  store: Store;
}

export default function StoreCard({ store }: StoreCardProps) {
  return (
    <Link
      to={`/store/${store.id}`}
      className="card-base card-hover group block"
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={store.image}
          alt={store.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-red-dark/70 to-transparent" />
      </div>

      {/* Logo overlapping image */}
      <div className="relative flex justify-center -mt-8">
        <div className="w-14 h-14 rounded-full border-[3px] border-white bg-bg-warm overflow-hidden shadow-md">
          <img
            src={store.logo}
            alt={store.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Info */}
      <div className="px-4 pb-4 text-center">
        <h3 className="font-cairo font-semibold text-base text-text-primary mt-2">
          {store.name}
        </h3>
        <p className="text-xs text-text-muted mt-1">{store.category}</p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-accent-gold fill-accent-gold" />
            <span className="text-text-primary font-medium">{store.rating}</span>
          </div>
          <span className="text-text-muted">
            {store.products} منتج
          </span>
        </div>
      </div>
    </Link>
  );
}
