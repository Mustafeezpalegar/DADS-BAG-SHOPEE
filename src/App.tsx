import { useState } from "react";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { SiteSettingsProvider } from "@/lib/site-settings";
import { ProductsProvider } from "@/lib/products-context";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandsMarquee from "@/components/BrandsMarquee";
import FeaturedProducts from "@/components/FeaturedProducts";
import Categories from "@/components/Categories";
import WhyChooseUs from "@/components/WhyChooseUs";
import SpecialOffers from "@/components/SpecialOffers";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import AdminLogin from "@/components/AdminLogin";
import AdminPanel from "@/components/AdminPanel";

function AppContent() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const { isAdmin } = useAuth();

  const handleAdminClick = () => {
    if (isAdmin) {
      setShowAdminPanel(true);
    } else {
      setShowAdminLogin(true);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onAdminClick={handleAdminClick} />
      <Hero />
      <BrandsMarquee />
      <FeaturedProducts />
      <Categories />
      <WhyChooseUs />
      <SpecialOffers />
      <About />
      <Testimonials />
      <Contact />
      <Newsletter />
      <Footer />

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLogin
          onClose={() => {
            setShowAdminLogin(false);
            // If login was successful, open admin panel
            setTimeout(() => {
              const stored = localStorage.getItem("dadsbagshop_admin");
              if (stored === "true") {
                setShowAdminPanel(true);
              }
            }, 100);
          }}
        />
      )}

      {/* Admin Panel Modal */}
      {showAdminPanel && isAdmin && (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SiteSettingsProvider>
        <ProductsProvider>
          <AppContent />
        </ProductsProvider>
      </SiteSettingsProvider>
    </AuthProvider>
  );
}
