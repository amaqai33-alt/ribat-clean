import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogIn, User, Settings, ShoppingCart } from 'lucide-react';

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch { setUser(null); }
    }
  }, [location.pathname]);

  return (
    <header className="bg-white border-b border-[#E2E4E8] sticky top-0 z-50">
      {/* Top bar - red line */}
      <div className="h-[3px] bg-[#7B1A1A] w-full" />
      
      <div className="container-fluid">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#7B1A1A] rounded-sm flex items-center justify-center">
              <img src="/images/logo-ribat.png" alt="" className="w-7 h-7 object-contain" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-cairo font-bold text-base text-[#1A1A2E] leading-tight">رباط الخيل</h1>
              <p className="text-[10px] text-[#8A8A9A] leading-tight -mt-0.5">منصة الفروسية الشاملة</p>
            </div>
          </Link>

          {/* Center nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: '/', label: 'الرئيسية' },
              { to: '/stores', label: 'المتاجر' },
              { to: '/pharmacies', label: 'الصيدليات' },
              { to: '/veterinary', label: 'البيطرة' },
              { to: '/transport', label: 'النقل' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === item.to
                    ? 'text-[#7B1A1A] font-bold border-b-2 border-[#7B1A1A]'
                    : 'text-[#4A4A5A] hover:text-[#7B1A1A]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              className="p-2 text-[#4A4A5A] hover:text-[#7B1A1A] hover:bg-[#FDF2F2] transition-colors"
            >
              <ShoppingCart size={18} />
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#7B1A1A] bg-[#FDF2F2] border border-[#F5C6C6] hover:bg-[#F5C6C6] transition-colors"
                >
                  <User size={16} />
                  <span className="hidden sm:inline">{user.name || 'حسابي'}</span>
                </Link>
                {(user.role === 'admin' || user.role === 'superadmin') && (
                  <Link
                    to="/admin"
                    className="p-2 text-[#8A8A9A] hover:text-[#7B1A1A] hover:bg-[#FDF2F2] transition-colors"
                  >
                    <Settings size={18} />
                  </Link>
                )}
              </div>
            ) : (
              <Link
                to="/login-otp"
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#7B1A1A] hover:bg-[#5C1212] transition-colors"
              >
                <LogIn size={16} />
                <span>تسجيل الدخول</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
