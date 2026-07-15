import { useEffect, useState, useRef } from "react";
import { Star, ShoppingBag, Heart, Eye, MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";
import { useProducts, Product } from "@/lib/products-context";

const PLACEHOLDER_IMAGE = "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800";

export default function FeaturedProducts() {
  const { products } = useProducts();
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);
  const site = useSiteSettings();

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = Number(entry.target.getAttribute("data-id"));
            setVisibleCards((prev) => new Set(prev).add(id));
          }
        });
      },
      { threshold: 0.1 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p.categoryName).filter(Boolean))];
  const filtered = activeCategory === "all" ? products : products.filter((p) => p.categoryName === activeCategory);

  const discount = (price: number, original: number | null) =>
    original ? Math.round(((original - price) / original) * 100) : 0;

  const getProductImage = (product: Product) => {
    return product.image && product.image.trim() !== "" ? product.image : PLACEHOLDER_IMAGE;
  };

  const handleWhatsAppInquiry = (product: Product) => {
    const discountPercent = discount(product.price, product.originalPrice);
    const productImage = getProductImage(product);
    
    // Clean the WhatsApp number (remove all non-numeric characters)
    const cleanWhatsApp = site.whatsapp.replace(/[^0-9]/g, '');
    
    // Create a simple, properly formatted message
    const messageParts = [
      "🛍️ *Product Inquiry - Dad's Bag Shop*",
      "",
      "I'm interested in this product:",
      "",
      `📦 *${product.name}*`,
      `💰 Price: ₹${product.price.toLocaleString('en-IN')}${product.originalPrice ? ` (${discountPercent}% OFF)` : ''}`,
      `📁 Category: ${product.categoryName || 'General'}`,
    ];
    
    if (product.colors && product.colors.length > 0) {
      messageParts.push(`🎨 Colors: ${product.colors.join(', ')}`);
    }
    
    if (product.rating) {
      messageParts.push(`⭐ Rating: ${product.rating}/5`);
    }
    
    messageParts.push("");
    messageParts.push(`🖼️ Product Image: ${productImage}`);
    messageParts.push("");
    messageParts.push("Please share more details and availability.");
    
    const message = messageParts.join('\n');
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp with the message
    const whatsappUrl = `https://wa.me/${cleanWhatsApp}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="products" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ✨ Our Collection
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="gradient-text">Featured</span> Products
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Handpicked premium bags that blend style, quality, and functionality
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as string)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30"
                  : "bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-600 border border-gray-200"
              }`}
            >
              {cat === "all" ? "All Products" : cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, idx) => (
            <div
              key={product.id}
              data-id={product.id}
              ref={(el) => {
                if (el && observerRef.current) observerRef.current.observe(el);
              }}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                visibleCards.has(product.id) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ animationDelay: `${(idx % 4) * 0.1}s`, transition: 'all 0.5s ease-out' }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56 bg-gray-100">
                <img
                  src={getProductImage(product)}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 hover:text-red-500 transition-colors">
                    <Heart size={16} />
                  </button>
                  <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-50 hover:text-brand-500 transition-colors">
                    <Eye size={16} />
                  </button>
                </div>

                {/* Discount Badge */}
                {product.originalPrice && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {discount(product.price, product.originalPrice)}% OFF
                  </div>
                )}

                {/* Category */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-xs font-medium px-3 py-1 rounded-full text-gray-700">
                  {product.categoryName}
                </div>

                {/* WhatsApp Interest Button - Floating */}
                <button
                  onClick={() => handleWhatsAppInquiry(product)}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 opacity-0 group-hover:opacity-100"
                  title="I'm Interested - WhatsApp"
                >
                  <MessageCircle size={18} className="text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors line-clamp-1">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={13}
                        className={
                          s <= Math.floor(product.rating ?? 0)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">({product.reviewCount || 0})</span>
                </div>

                {/* Colors */}
                {product.colors && product.colors.length > 0 && (
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="text-xs text-gray-400">Colors:</span>
                    {product.colors.slice(0, 4).map((color: string) => (
                      <span
                        key={color}
                        className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-brand-600">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                  <button className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 hover:bg-brand-500 hover:text-white transition-all duration-300">
                    <ShoppingBag size={18} />
                  </button>
                </div>

                {/* WhatsApp Inquiry Button */}
                <button
                  onClick={() => handleWhatsAppInquiry(product)}
                  className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-medium text-sm transition-all duration-300 group/btn"
                >
                  <MessageCircle size={16} />
                  I'm Interested - WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
