import { useState, useEffect } from "react";
import { ShoppingBag, Menu, X, Phone, MapPin, Search, Lock, Settings } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";
import { useAuth } from "@/lib/auth-context";

interface NavbarProps {
  onAdminClick: () => void;
}

export default function Navbar({ onAdminClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const site = useSiteSettings();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Products", href: "#products" },
    { name: "Categories", href: "#categories" },
    { name: "About", href: "#about" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-brand-800 via-brand-700 to-brand-800 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone size={13} />
              <span className="hidden sm:inline">{site.phone}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              <span className="hidden sm:inline truncate max-w-[200px]">{site.city}, {site.pincode}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <span className="inline-block">🎉</span>
              <span className="font-medium">Flat 20% OFF on all Travel Bags!</span>
            </div>
            {/* Admin Link */}
            <button
              onClick={onAdminClick}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors border-l border-white/20 pl-4"
            >
              {isAdmin ? <Settings size={12} /> : <Lock size={12} />}
              <span className="text-xs font-medium">{isAdmin ? "Admin Panel" : "Admin"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-brand-500/5 py-2"
            : "bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span className="gradient-text">DAD&apos;S</span>{" "}
                <span className="text-gray-800">BAG SHOP</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">
                Kudachi • Since Generations
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 rounded-xl hover:bg-brand-50 transition-colors text-gray-600 hover:text-brand-600"
            >
              <Search size={20} />
            </button>

            {/* Admin Button (Desktop) */}
            <button
              onClick={onAdminClick}
              className="hidden md:flex items-center gap-1.5 p-2.5 rounded-xl hover:bg-brand-50 transition-colors text-gray-500 hover:text-brand-600"
              title={isAdmin ? "Open Admin Panel" : "Admin Login"}
            >
              {isAdmin ? <Settings size={18} /> : <Lock size={18} />}
            </button>

            <a
              href="#contact"
              className="hidden md:flex bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-brand-500/30 transition-all"
            >
              Get in Touch
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-brand-50 transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-xl border-t">
            <div className="max-w-3xl mx-auto p-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search for bags, luggage, accessories..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t">
            <div className="p-4 space-y-1">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-brand-50 hover:text-brand-600 font-medium transition-all animate-fade-in-up"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  {link.name}
                </a>
              ))}

              {/* Admin Link in Mobile */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onAdminClick();
                }}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-700 font-medium transition-all"
              >
                {isAdmin ? <Settings size={16} /> : <Lock size={16} />}
                {isAdmin ? "Admin Panel" : "Admin Login"}
              </button>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center mt-4 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-6 py-3 rounded-xl font-semibold"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
