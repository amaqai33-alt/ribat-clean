import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Stethoscope, Microscope, Home as HomeIcon } from 'lucide-react';
import { doctors, specialties } from '@/data/veterinary';

const services = [
  { icon: Stethoscope, title: 'استشارة بيطرية', desc: 'استشارة أونلاين مع طبيب بيطري', link: '/veterinary' },
  { icon: Microscope, title: 'المخبر البيطري', desc: 'فحوصات وتحاليل مخبرية', link: '/veterinary' },
  { icon: HomeIcon, title: 'البيطرة المتنقلة', desc: 'طبيب بيطري يزور مكانك', link: '/veterinary' },
];

export default function Veterinary() {
  const [search, setSearch] = useState('');
  const [activeSpecialty, setActiveSpecialty] = useState('الكل');
  const [availableOnly, setAvailableOnly] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const filtered = doctors.filter((d) => {
    const ms = d.name.toLowerCase().includes(search.toLowerCase());
    const msp = activeSpecialty === 'الكل' || d.specialty === activeSpecialty;
    const ma = !availableOnly || d.available;
    return ms && msp && ma;
  });
  return (
    <div className="min-h-screen pb-16">
      <div className="bg-brand py-8">
        <div className="container-fluid">
          <p className="text-white/50 text-sm mb-1">الرئيسية / الاستشارات البيطرية</p>
          <h1 className="font-cairo font-bold text-2xl lg:text-3xl text-white">الخدمات البيطرية</h1>
          <p className="text-white/60 text-sm mt-1">استشارات، فحوصات، وخدمات بيطرية متكاملة</p>
        </div>
      </div>
      {/* Services */}
      <div className="bg-surface border-b border-border">
        <div className="container-fluid py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <Link key={i} to={s.link} className="flex items-center gap-4 p-4 bg-bg rounded-xl hover:bg-brand/5 transition-colors group">
                <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-brand transition-colors">
                  <s.icon size={22} className="text-brand group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="font-cairo font-semibold text-sm text-text">{s.title}</h3>
                  <p className="text-text-muted text-xs">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="bg-surface border-b border-border sticky top-14 z-30">
        <div className="container-fluid py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input type="text" placeholder="ابحث عن طبيب..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full pr-10 pl-4 py-2.5 bg-bg border border-border rounded-xl text-text text-sm focus:outline-none focus:border-brand" />
            </div>
            <label className="flex items-center gap-2 text-text text-sm cursor-pointer whitespace-nowrap">
              <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} className="w-4 h-4 accent-brand" />
              متاح الآن فقط
            </label>
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {specialties.map((s) => (
              <button key={s} onClick={() => setActiveSpecialty(s)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeSpecialty === s ? 'bg-brand text-white' : 'bg-bg text-text hover:bg-brand/10'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Doctors Grid */}
      <div className="container-fluid py-8">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((doctor) => (
              <div key={doctor.id} className="bg-surface border border-border rounded-2xl overflow-hidden hover:shadow-card transition-all">
                <div className="h-1 bg-brand" />
                <div className="p-5 text-center">
                  <div className="w-20 h-20 rounded-full border-3 border-bg overflow-hidden mx-auto mb-4">
                    <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-cairo font-semibold text-base text-text">{doctor.name}</h3>
                  <p className="text-gold text-sm font-medium mt-1">{doctor.specialty}</p>
                  <div className="flex items-center justify-center gap-1 mt-3">
                    {[...Array(5)].map((_, i) => (<Star key={i} size={14} className={i < Math.floor(doctor.rating) ? 'text-gold fill-gold' : 'text-border'} />))}
                    <span className="text-text text-sm mr-1">{doctor.rating}</span>
                  </div>
                  <p className="text-text-muted text-xs mt-2">{doctor.experience} سنة خبرة</p>
                  <p className="text-text font-medium mt-3">الاستشارة: {doctor.price} ر.س</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className={`w-2 h-2 rounded-full ${doctor.available ? 'bg-success' : 'bg-text-muted'}`} />
                    <span className="text-sm text-text-muted">{doctor.available ? 'متاح الآن' : 'غير متاح'}</span>
                  </div>
                  <Link to={`/consultation/${doctor.id}`}
                    className={`block w-full mt-5 py-2.5 rounded-xl font-cairo font-semibold text-sm transition-colors ${doctor.available ? 'bg-brand text-white hover:bg-brand-dark' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                    onClick={(e) => { if (!doctor.available) e.preventDefault(); }}>
                    {doctor.available ? 'احجز استشارة' : 'غير متاح حالياً'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20"><Search size={48} className="text-text-muted/30 mx-auto mb-4" /><p className="font-cairo font-semibold text-lg text-text">لا يوجد أطباء مطابقين</p></div>
        )}
      </div>
    </div>
  );
}
