import { ShoppingBag, MapPin, Phone, Mail, Clock, Heart, ChevronUp } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function Footer() {
  const site = useSiteSettings();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 relative">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
                <ShoppingBag className="text-white" size={22} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  DAD&apos;S BAG SHOP
                </h3>
                <p className="text-xs text-gray-500">Kudachi, 591311</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Your trusted destination for premium bags and luggage in Kudachi. Quality products, fair
              prices, and exceptional service since 25+ years.
            </p>
            <div className="flex gap-3">
              {["📘", "📸", "💬"].map((emoji, i) => (
                <button
                  key={i}
                  className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-brand-500 transition-all duration-300"
                >
                  <span>{emoji}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "#home" },
                { name: "Products", href: "#products" },
                { name: "Categories", href: "#categories" },
                { name: "About Us", href: "#about" },
                { name: "Testimonials", href: "#testimonials" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-brand-400 transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Categories</h4>
            <ul className="space-y-3">
              {["School Bags", "Travel Bags", "Ladies Handbags", "Laptop Bags", "Leather Bags", "Luggage"].map(
                (cat) => (
                  <li key={cat}>
                    <a
                      href="#categories"
                      className="text-sm text-gray-400 hover:text-brand-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-brand-400 transition-colors" />
                      {cat}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-400 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-400">{site.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-brand-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">{site.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-brand-400 flex-shrink-0" />
                <p className="text-sm text-gray-400">{site.email}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-brand-400 mt-1 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p>{site.workingHours}</p>
                  <p>{site.sundayHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            © 2024 Dad&apos;s Bag Shop, Kudachi. Made with
            <Heart size={14} className="text-red-500 fill-red-500" />
            All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl hover:shadow-brand-500/30 transition-all z-50"
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  );
}
