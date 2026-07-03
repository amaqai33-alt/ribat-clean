import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { trpc } from '@/providers/trpc';
import { Star } from 'lucide-react';

const categories = ['الكل', 'مستلزمات ركوب', 'أعلاف وشوادر', 'أدوات عناية', 'إكسسوارات', 'سرج', 'ملابس ركوب', 'معدات تدريب'];

export default function Stores() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');

  const { data: apiStores, isLoading } = trpc.admin.storesList.useQuery();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const filtered = (apiStores || []).filter((s: any) => {
    const ms = s.name.toLowerCase().includes(search.toLowerCase());
    const mc = activeCategory === 'الكل' || s.category === activeCategory;
    return ms && mc;
  });

  return (
    <div className="min-h-screen pb-16">
      {/* Header */}
      <div className="bg-brand py-8">
        <div className="container-fluid">
          <p className="text-white/50 text-sm mb-1">الرئيسية / المتاجر</p>
          <h1 className="font-cairo font-bold text-2xl lg:text-3xl text-white">متاجر المستلزمات</h1>
          <p className="text-white/60 text-sm mt-1">تصفح مجموعة واسعة من المتاجر المتخصصة</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface border-b border-border sticky top-14 z-30">
        <div className="container-fluid py-4">
          <div className="relative">
            <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="ابحث عن متجر..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 bg-bg border border-border rounded-xl text-text text-sm focus:outline-none focus:border-brand" />
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-brand text-white' : 'bg-bg text-text hover:bg-brand/10'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Store Grid */}
      <div className="container-fluid py-8">
        {isLoading ? (
          <div className="text-center py-20">
            <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((s: any) => (
              <Link key={s.id} to={`/store/${s.id}`} className="card-base card-hover group block">
                <div className="relative h-40 overflow-hidden">
                  <img src={s.image || s.logo || ''} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand/70 to-transparent" />
                </div>
                <div className="relative flex justify-center -mt-8">
                  <div className="w-14 h-14 rounded-full border-[3px] border-white bg-bg overflow-hidden shadow-md">
                    <img src={s.logo || s.image || ''} alt={s.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="px-4 pb-4 text-center">
                  <h3 className="font-cairo font-semibold text-base text-text mt-2">{s.name}</h3>
                  <p className="text-xs text-text-muted mt-1">{s.category}</p>
                  <div className="flex items-center justify-center gap-4 mt-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-gold fill-gold" />
                      <span className="text-text font-medium">{s.rating}</span>
                    </div>
                    <span className="text-text-muted">{s.productsCount} منتج</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search size={48} className="text-text-muted/30 mx-auto mb-4" />
            <p className="font-cairo font-semibold text-lg text-text">لا توجد متاجر مطابقة</p>
          </div>
        )}
      </div>
    </div>
  );
}
