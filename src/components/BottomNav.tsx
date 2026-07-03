import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Stethoscope, Truck, LogIn, User } from 'lucide-react';
import { useState, useEffect } from 'react';

const navItems = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/stores', label: 'المتاجر', icon: ShoppingBag },
  { path: '/veterinary', label: 'البيطرة', icon: Stethoscope },
  { path: '/transport', label: 'النقل', icon: Truck },
];

export default function BottomNav() {
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch { setUser(null); }
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  if (location.pathname.startsWith('/consultation')) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E2E4E8]">
      {/* Red top line */}
      <div className="h-[2px] bg-[#7B1A1A] w-full absolute top-0 left-0" />
      
      <div className="max-w-lg mx-auto flex items-center justify-around h-14">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-colors ${
                isActive ? 'text-[#7B1A1A]' : 'text-[#8A8A9A] hover:text-[#4A4A5A]'
              }`}
            >
              <item.icon size={18} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}

        {/* Account / Login */}
        <Link
          to={user ? '/profile' : '/login-otp'}
          className={`flex flex-col items-center justify-center gap-0.5 w-16 h-full transition-colors ${
            location.pathname === '/profile' || location.pathname === '/login-otp'
              ? 'text-[#7B1A1A]'
              : 'text-[#8A8A9A] hover:text-[#4A4A5A]'
          }`}
        >
          {user ? <User size={18} /> : <LogIn size={18} />}
          <span className="text-[10px] font-medium">{user ? 'حسابي' : 'دخول'}</span>
        </Link>
      </div>
    </nav>
  );
}
