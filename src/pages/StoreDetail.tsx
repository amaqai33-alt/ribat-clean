import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { trpc } from '@/providers/trpc';
import ProductCard from '@/components/ProductCard';

const sortOptions = [
  { value: 'popular', label: 'الأكثر مبيعاً' },
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-asc', label: 'السعر: من الأقل' },
  { value: 'price-desc', label: 'السعر: من الأعلى' },
];

export default function StoreDetail() {
  const { id } = useParams<{ id: string }>();
  const storeId = Number(id);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const { data: store, isLoading: storeLoading } = trpc.admin.storeById.useQuery(
    { id: storeId },
    { enabled: !!storeId }
  );

  const { data: storeProducts, isLoading: productsLoading } = trpc.admin.storeProductsList.useQuery(
    { storeId },
    { enabled: !!storeId }
  );

  const filteredProducts = useMemo(() => {
    if (!storeProducts) return [];
    let filtered = [...storeProducts];
    if (search) filtered = filtered.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()));
    switch (sortBy) {
      case 'price-asc': filtered.sort((a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)); break;
      case 'price-desc': filtered.sort((a: any, b: any) => parseFloat(b.price) - parseFloat(a.price)); break;
      case 'newest': filtered.sort((a: any, b: any) => b.id - a.id); break;
    }
    return filtered;
  }, [storeProducts, search, sortBy]);

  if (storeLoading) {
    return (
      <div className="min-h-screen pt-14 flex items-center justify-center bg-bg">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!store) return (
    <div className="min-h-screen pt-14 flex items-center justify-center bg-bg">
      <div className="text-center">
        <p className="font-cairo font-bold text-xl text-text mb-4">المتجر غير موجود</p>
        <Link to="/stores" className="btn-brand">العودة للمتاجر</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-14 bg-bg">
      <div className="relative bg-brand py-12">
        <div className="absolute inset-0 overflow-hidden">
          <img src={store.image || store.logo || ''} alt={store.name} className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/80 to-transparent" />
        </div>
        <div className="relative container-fluid text-center">
          <div className="w-24 h-24 rounded-full border-4 border-white bg-bg overflow-hidden mx-auto shadow-xl mb-4">
            <img src={store.logo || store.image || ''} alt={store.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">{store.name}</h1>
          <p className="text-gold font-medium mb-3">{store.category}</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(parseFloat(store.rating || '4.5')) ? 'text-gold fill-gold' : 'text-white/30'} />
              ))}
            </div>
            <span className="text-white/80 text-sm">{store.rating} ({store.productsCount} منتج)</span>
          </div>
          <p className="text-white/60 max-w-lg mx-auto text-sm mb-4">{store.description}</p>
          <div className="flex items-center justify-center gap-4 text-white/50 text-sm">
            <span>{store.productsCount} منتج</span><span>·</span><span>{store.city}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-border sticky top-14 z-30">
        <div className="container-fluid py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="ابحث في المتجر..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pr-10 pl-4 py-2.5 bg-bg border border-border rounded-xl text-text text-sm focus:outline-none focus:border-brand" />
            </div>
            <div className="relative">
              <SlidersHorizontal size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="pr-10 pl-4 py-2.5 bg-bg border border-border rounded-xl text-text text-sm focus:outline-none focus:border-brand appearance-none cursor-pointer">
                {sortOptions.map((opt) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid py-8">
        <div className="flex items-center justify-between mb-6">
          <Link to="/stores" className="flex items-center gap-1 text-brand font-medium text-sm hover:underline">
            <ArrowRight size={16} />العودة للمتاجر
          </Link>
          <p className="text-text-muted text-sm">{filteredProducts.length} منتج</p>
        </div>
        {productsLoading ? (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((p: any) => (
              <ProductCard key={p.id} product={{
                id: p.id,
                name: p.name,
                price: parseFloat(p.price),
                oldPrice: p.oldPrice ? parseFloat(p.oldPrice) : undefined,
                image: p.image || '',
                storeName: store.name,
                storeId: store.id,
                category: p.category || '',
              }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Search size={48} className="text-text-muted/30 mx-auto mb-4" />
            <p className="font-cairo font-semibold text-lg text-text">لا توجد منتجات مطابقة</p>
          </div>
        )}
      </div>
    </div>
  );
}
