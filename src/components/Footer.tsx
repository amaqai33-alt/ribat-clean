import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const quickLinks = [
  { path: '/', label: 'الرئيسية' },
  { path: '/stores', label: 'المتاجر' },
  { path: '/pharmacies', label: 'الصيدليات' },
  { path: '/veterinary', label: 'استشارة بيطرية' },
  { path: '/transport', label: 'نقل الخيل' },
];

const supportLinks = [
  { path: '#', label: 'الأسئلة الشائعة' },
  { path: '#', label: 'الشروط والأحكام' },
  { path: '#', label: 'سياسة الخصوصية' },
  { path: '#', label: 'سياسة الإرجاع' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      {/* Main Content */}
      <div className="container-fluid py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/images/logo-ribat.png" alt="رباط الخيل" className="w-10 h-10 object-contain" />
              <span className="font-cairo font-bold text-lg">رباط الخيل</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              منصة شاملة لخدمات الفروسية في المملكة العربية السعودية. نقدم حلولاً رقمية متكاملة لتطوير قطاع الفروسية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cairo font-semibold text-base mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/60 hover:text-gold transition-colors text-sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-cairo font-semibold text-base mb-4">الدعم</h4>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-white/60 hover:text-gold transition-colors text-sm">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-cairo font-semibold text-base mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <span>9200xxxxx</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <span>support@ribat-alkhayl.sa</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={16} className="text-gold flex-shrink-0" />
                <span>مكة المكرمة، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Clock size={16} className="text-gold flex-shrink-0" />
                <span>الدعم 24/7</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-fluid py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">&copy; 2025 رباط الخيل. جميع الحقوق محفوظة</p>
          <div className="flex items-center gap-4">
            <Link to="#" className="text-white/40 hover:text-gold text-xs transition-colors">الشروط</Link>
            <Link to="#" className="text-white/40 hover:text-gold text-xs transition-colors">الخصوصية</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
