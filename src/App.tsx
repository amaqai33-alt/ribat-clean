import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { SiteProvider } from '@/context/SiteContext';
import { PartnersProvider } from '@/context/PartnersContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';
import CartDrawer from '@/components/CartDrawer';
import Home from '@/pages/Home';
import Stores from '@/pages/Stores';
import StoreDetail from '@/pages/StoreDetail';
import Pharmacies from '@/pages/Pharmacies';
import PharmacyDetail from '@/pages/PharmacyDetail';
import Veterinary from '@/pages/Veterinary';
import Consultation from '@/pages/Consultation';
import Transport from '@/pages/Transport';
import Cart from '@/pages/Cart';
import Payment from '@/pages/Payment';
import Admin from '@/pages/Admin';
import Login from "./pages/Login"
import LoginOTP from "@/pages/LoginOTP"
import Profile from "@/pages/Profile"
import NotFound from "./pages/NotFound"

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SiteProvider>
      <PartnersProvider>
        <CartProvider>
          <ScrollToTop />
          <Header />
          <CartDrawer />
          <main className="pt-14 min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stores" element={<Stores />} />
              <Route path="/store/:id" element={<StoreDetail />} />
              <Route path="/pharmacies" element={<Pharmacies />} />
              <Route path="/pharmacy/:id" element={<PharmacyDetail />} />
              <Route path="/veterinary" element={<Veterinary />} />
              <Route path="/consultation/:id" element={<Consultation />} />
              <Route path="/transport" element={<Transport />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/login" element={<Login />} />
              <Route path="/login-otp" element={<LoginOTP />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <BottomNav />
        </CartProvider>
      </PartnersProvider>
    </SiteProvider>
  );
}
