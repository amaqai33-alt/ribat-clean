import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Pill, Microscope, Truck, Stethoscope, ShoppingBag, Video,
  ChevronLeft, Shield, Clock, MapPin, Star,
} from 'lucide-react';
import { trpc } from '@/providers/trpc';
import { usePartners } from '@/context/PartnersContext';
import { useSite } from '@/context/SiteContext';

const services = [
  { icon: Pill, title: 'الصيدلية', link: '/pharmacies' },
  { icon: Microscope, title: 'المخبر البيطري', link: '/veterinary' },
  { icon: Truck, title: 'نقل الخيل', link: '/transport' },
  { icon: Stethoscope, title: 'البيطرة المتنقلة', link: '/veterinary' },
  { icon: ShoppingBag, title: 'المستلزمات', link: '/stores' },
  { icon: Video, title: 'استشارة أونلاين', link: '/veterinary' },
];

const features = [
  { icon: Shield, title: 'منتجات موثوقة', desc: 'من أفضل الماركات العالمية' },
  { icon: Clock, title: 'استشارات 24/7', desc: 'أطباء بيطريين متاحين دائماً' },
  { icon: MapPin, title: 'نقل بين المدن', desc: 'خدمة نقل آمنة لخيلك' },
];

const testimonials = [
  { id: 1, name: 'فهد العتيبي', role: 'مالك إسطبل', text: 'تجربة رائعة! استشارتي مع الطبيب كانت سريعة ومفيدة، رباط الخيل أفضل منصة للفروسية', rating: 5, avatar: 'ف' },
  { id: 2, name: 'سلطان القحطاني', role: 'فارس محترف', text: 'طلبت من المستلزمات ووصلت خلال يومين فقط، جودة عالية وأسعار منافسة', rating: 5, avatar: 'س' },
  { id: 3, name: 'عبدالله الدوسري', role: 'مدرب خيول', text: 'خدمة نقل الخيل ممتازة، واصلين في الوقت المحدد والخيل وصل بأمان', rating: 4, avatar: 'ع' },
];

export default function Home() {
  const { settings } = useSite();
  const { partners } = usePartners();
  const [activeBanner, setActiveBanner] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const { data: apiStores } = trpc.admin.storesList.useQuery();
  const { data: apiPharmacies } = trpc.admin.pharmaciesList.useQuery();

  const banners = [
    { id: 1, image: settings.banner1Image, title: settings.banner1Title, subtitle: settings.banner1Subtitle, link: '/stores' },
    { id: 2, image: settings.banner2Image, title: settings.banner2Title, subtitle: settings.banner2Subtitle, link: '/transport' },
  ];

  useEffect(() => { const timer = setInterval(() => setActiveBanner((p) => (p + 1) % banners.length), 6000); return () => clearInterval(timer); }, []);
  useEffect(() => { const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 5000); return () => clearInterval(timer); }, []);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const banner = banners[activeBanner];
  const featuredStores = (apiStores || []).slice(0, 6);
  const featuredPharmacies = (apiPharmacies || []).slice(0, 4);

  return (
    <div className="min-h-screen pb-16">
      {/* ===== HERO ===== */}
      {settings.showHero && (
        <section className="relative bg-brand overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1'%3E%3Cpath d='M20 20l20-20v40h-40z'/%3E%3C/g%3E%3C/svg%3E")` }} />
          <div className="container-fluid">
            <div className="flex items-center gap-6 py-10 lg:py-14">
              <div className="flex-1 min-w-0">
                <h1 className="font-cairo font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                  {settings.heroTitle}
                </h1>
                <p className="text-white/70 text-base sm:text-lg mt-4 max-w-xl">
                  {settings.heroSubtitle}
                </p>

              </div>
              <div className="hidden sm:block w-36 h-36 lg:w-48 lg:h-48 flex-shrink-0">
                <img src="/images/logo-ribat.png" alt="رباط الخيل" className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
            </div>
          </div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, i) => (
              <button key={i} onClick={() => setActiveBanner(i)} className={`w-2 h-2 rounded-full transition-colors ${i === activeBanner ? 'bg-gold' : 'bg-white/40'}`} />
            ))}
          </div>
        </section>
      )}

      {/* ===== SERVICES ===== */}
      {settings.showServices && (
        <section className="bg-surface rounded-t-3xl -mt-4 relative z-10 py-6 sm:py-8">
          <div className="container-fluid">
            <h2 className="font-cairo font-bold text-lg sm:text-xl text-text mb-5">خدماتنا</h2>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6">
              {services.map((s, i) => (
                <Link to={s.link} key={i} className="flex flex-col items-center gap-2.5 group">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-brand/10 rounded-2xl sm:rounded-3xl flex items-center justify-center group-hover:bg-brand transition-all duration-300 shadow-sm group-hover:shadow-md">
                    <s.icon size={28} className="text-brand group-hover:text-white transition-colors sm:hidden" />
                    <s.icon size={32} className="text-brand group-hover:text-white transition-colors hidden sm:block lg:hidden" />
                    <s.icon size={36} className="text-brand group-hover:text-white transition-colors hidden lg:block" />
                  </div>
                  <span className="text-xs sm:text-sm font-cairo font-medium text-text text-center leading-tight">{s.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== AD BANNER ===== */}
      {settings.showBanners && (
        <section className="container-fluid mt-6">
          <Link to={banner.link} className="block relative rounded-2xl overflow-hidden h-48 sm:h-56 lg:h-72">
            <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-brand/90 via-brand/50 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-end px-8 sm:px-12">
              <div className="text-right">
                <h3 className="font-cairo font-bold text-2xl sm:text-3xl text-white">{banner.title}</h3>
                <p className="text-white/70 text-sm sm:text-base mt-2">{banner.subtitle}</p>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ===== FEATURED PHARMACY PRODUCTS ===== */}
      {featuredPharmacies.length > 0 && settings.showFeaturedStores && (
        <section className="container-fluid py-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-cairo font-bold text-lg lg:text-xl text-text">منتجات من الصيدليات</h2>
            <Link to="/pharmacies" className="text-brand text-sm font-cairo font-medium flex items-center gap-1 hover:underline">الكل <ChevronLeft size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredPharmacies.map((p: any) => (
              <Link to={`/pharmacy/${p.id}`} key={p.id} className="bg-surface rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group">
                <div className="relative h-32 sm:h-36">
                  <img src={p.image || p.logo || ''} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 text-center">
                  <div className="w-12 h-12 rounded-full border-3 border-white bg-bg -mt-8 mx-auto shadow-md overflow-hidden">
                    <img src={p.logo || p.image || ''} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-cairo font-semibold text-sm text-text mt-1">{p.name}</h3>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star size={12} className="text-gold fill-gold" />
                    <span className="text-xs text-text">{p.rating}</span>
                    <span className="text-xs text-text-muted">({p.productsCount} منتج)</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===== FEATURES ===== */}
      {settings.showHowItWorks && (
        <section className="bg-brand py-10">
          <div className="container-fluid">
            <h2 className="font-cairo font-bold text-xl lg:text-2xl text-white text-center mb-6">مع رباط الخيل</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {features.map((f, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-5 text-center">
                  <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <f.icon size={28} className="text-gold" />
                  </div>
                  <p className="text-white font-cairo font-semibold text-base">{f.title}</p>
                  <p className="text-white/50 text-sm mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== FEATURED STORES ===== */}
      {featuredStores.length > 0 && settings.showFeaturedStores && (
        <section className="container-fluid py-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-cairo font-bold text-lg lg:text-xl text-text">متاجر مميزة</h2>
            <Link to="/stores" className="text-brand text-sm font-cairo font-medium flex items-center gap-1 hover:underline">الكل <ChevronLeft size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {featuredStores.map((s: any) => (
              <Link to={`/store/${s.id}`} key={s.id} className="bg-surface rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 group">
                <div className="relative h-32 sm:h-36">
                  <img src={s.image || s.logo || ''} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 text-center">
                  <div className="w-12 h-12 rounded-full border-3 border-white bg-bg -mt-8 mx-auto shadow-md overflow-hidden">
                    <img src={s.logo || s.image || ''} alt={s.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-cairo font-semibold text-sm text-text mt-1">{s.name}</h3>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star size={12} className="text-gold fill-gold" />
                    <span className="text-xs text-text">{s.rating}</span>
                    <span className="text-xs text-text-muted">({s.productsCount} منتج)</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===== TESTIMONIALS ===== */}
      {settings.showTestimonials && (
        <section className="container-fluid py-10">
          <div className="text-center mb-8">
            <p className="text-gold text-sm font-medium">آراء المستخدمين</p>
            <h2 className="font-cairo font-bold text-lg lg:text-xl text-text mt-1">ماذا يقول عملاؤنا</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-surface rounded-2xl p-5 shadow-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-brand text-white flex items-center justify-center font-cairo font-bold text-sm">{t.avatar}</div>
                  <div>
                    <p className="font-cairo font-semibold text-sm text-text">{t.name}</p>
                    <p className="text-xs text-text-muted">{t.role}</p>
                  </div>
                  <div className="mr-auto flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className={i < t.rating ? 'text-gold fill-gold' : 'text-border'} />
                    ))}
                  </div>
                </div>
                <p className="text-text text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              </div>
            ))}
          </div>
          {/* Carousel dots for mobile */}
          <div className="flex justify-center gap-2 mt-6 sm:hidden">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)} className={`w-2 h-2 rounded-full ${i === activeTestimonial ? 'bg-brand' : 'bg-border'}`} />
            ))}
          </div>
        </section>
      )}

      {/* ===== PARTNERS ===== */}
      {settings.showPartners && (
        <section className="bg-surface py-10 border-t border-border">
          <div className="container-fluid">
            <div className="text-center mb-6">
              <p className="text-gold text-sm font-medium">شركاؤنا</p>
              <h2 className="font-cairo font-bold text-lg text-text mt-1">شركاء النجاح</h2>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-3">
              {partners.map((p) => (
                <div key={p.id} className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-bg transition-colors">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-border"
                    />
                  ) : (
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-xs sm:text-sm font-cairo font-bold" style={{ backgroundColor: p.bgColor, color: p.color }}>
                      {p.initials || p.name?.slice(0, 2)}
                    </div>
                  )}
                  <span className="text-[10px] sm:text-xs text-text-muted text-center leading-tight">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
