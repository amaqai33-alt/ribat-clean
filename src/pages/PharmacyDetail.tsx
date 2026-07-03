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

export default function PharmacyDetail() {
  const { id } = useParams<{ id: string }>();
  const pharmacyId = Number(id);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const { data: pharmacy, isLoading: pharmacyLoading } = trpc.admin.pharmacyById.useQuery(
    { id: pharmacyId },
    { enabled: !!pharmacyId }
  );

  const { data: pharmacyProductsList, isLoading: productsLoading } = trpc.admin.pharmacyProductsList.useQuery(
    { pharmacyId },
    { enabled: !!pharmacyId }
  );

  const filteredProducts = useMemo(() => {
    if (!pharmacyProductsList) return [];
    let filtered = [...pharmacyProductsList];
    if (search) filtered = filtered.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()));
    switch (sortBy) {
      case 'price-asc': filtered.sort((a: any, b: any) => parseFloat(a.price) - parseFloat(b.price)); break;
      case 'price-desc': filtered.sort((a: any, b: any) => parseFloat(b.price) - parseFloat(a.price)); break;
      case 'newest': filtered.sort((a: any, b: any) => b.id - a.id); break;
    }
    return filtered;
  }, [pharmacyProductsList, search, sortBy]);

  if (pharmacyLoading) {
    return (
      <div className="min-h-screen pt-14 flex items-center justify-center bg-bg">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!pharmacy) return (
    <div className="min-h-screen pt-14 flex items-center justify-center bg-bg">
      <div className="text-center">
        <p className="font-cairo font-bold text-xl text-text mb-4">الصيدلية غير موجودة</p>
        <Link to="/pharmacies" className="btn-brand">العودة</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-14 bg-bg">
      <div className="relative bg-brand py-12">
        <div className="absolute inset-0 overflow-hidden">
          <img src={pharmacy.image || pharmacy.logo || ''} alt={pharmacy.name} className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/80 to-transparent" />
        </div>
        <div className="relative container-fluid text-center">
          <div className="w-24 h-24 rounded-full border-4 border-white bg-bg overflow-hidden mx-auto shadow-xl mb-4">
            <img src={pharmacy.logo || pharmacy.image || ''} alt={pharmacy.name} className="w-full h-full object-cover" />
          </div>
          <h1 className="font-cairo font-bold text-3xl text-white mb-2">{pharmacy.name}</h1>
          <p className="text-gold font-medium mb-3">{pharmacy.category}</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(parseFloat(pharmacy.rating || '4.5')) ? 'text-gold fill-gold' : 'text-white/30'} />
              ))}
            </div>
            <span className="text-white/80 text-sm">{pharmacy.rating} ({pharmacy.productsCount} منتج)</span>
          </div>
          <p className="text-white/60 max-w-lg mx-auto text-sm mb-4">{pharmacy.description}</p>
          <div className="flex items-center justify-center gap-4 text-white/50 text-sm">
            <span>{pharmacy.productsCount} منتج</span><span>·</span><span>{pharmacy.city}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-border sticky top-14 z-30">
        <div className="container-fluid py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="ابحث في الصيدلية..." value={search}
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
          <Link to="/pharmacies" className="flex items-center gap-1 text-brand font-medium text-sm hover:underline">
            <ArrowRight size={16} />العودة للصيدليات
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
                storeName: pharmacy.name,
                storeId: pharmacy.id,
                category: p.category || '',
              }} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Search size={48} className="text-text-muted/30 mx-auto mb-4" />
            <p className="font-cairo font-semibold text-lg text-text">لا توجد منتجات</p>
          </div>
        )}
      </div>
    </div>
  );
}
