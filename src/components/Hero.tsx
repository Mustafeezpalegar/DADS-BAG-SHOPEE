import { ArrowRight, Star, TrendingUp, Award, Truck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-brand-950 to-gray-900">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1920')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        {/* Floating Orbs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-gold-400/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '0.3s' }} />

        {/* Pattern overlay */}
        <div className="absolute inset-0 pattern-dots opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            {/* Badge */}
            <div className="animate-fade-in-down inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-brand-200">🏪 Trusted Since Generations</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="animate-fade-in-up block">
                <span className="text-brand-400">DAD&apos;S</span>
              </span>
              <span className="animate-fade-in-up delay-200 block">BAG SHOP</span>
              <span className="animate-fade-in-up delay-400 block text-3xl md:text-4xl font-medium text-gray-300 mt-2">
                Kudachi, 591311
              </span>
            </h1>

            <p className="animate-fade-in-up delay-500 text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
              Discover premium quality bags for every occasion — from stylish handbags to rugged travel
              luggage. Your one-stop destination for bags that make a statement.
            </p>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up delay-600 flex flex-wrap gap-4 mb-10">
              <a
                href="#products"
                className="group flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-brand-500/30 transition-all"
              >
                Shop Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </a>
              <a
                href="#categories"
                className="flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Browse Categories
              </a>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up delay-700 grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-black text-brand-400">5000+</p>
                <p className="text-xs text-gray-400 mt-1">Happy Customers</p>
              </div>
              <div className="text-center border-x border-white/10">
                <p className="text-3xl md:text-4xl font-black text-brand-400">500+</p>
                <p className="text-xs text-gray-400 mt-1">Bag Varieties</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-black text-brand-400">25+</p>
                <p className="text-xs text-gray-400 mt-1">Years Trust</p>
              </div>
            </div>
          </div>

          {/* Right - Featured Cards */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Main Image Card */}
              <div className="animate-scale-in delay-300 relative rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.pexels.com/photos/6648416/pexels-photo-6648416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Bag Collection"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold text-xl">Premium Collection</p>
                  <p className="text-gray-300 text-sm mt-1">Handpicked luxury bags</p>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div className="animate-fade-in-left delay-500 absolute -left-8 top-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Best Seller</p>
                  <p className="text-xs text-gray-500">Travel Bags 🔥</p>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="animate-fade-in-right delay-600 absolute -right-4 bottom-20 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-float" style={{ animationDelay: '0.2s' }}>
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center">
                  <Award className="text-brand-600" size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">Top Rated</p>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Badge 3 */}
              <div className="animate-fade-in-up delay-700 absolute right-10 -top-6 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-2xl shadow-xl px-5 py-3 animate-float" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center gap-2">
                  <Truck size={18} />
                  <span className="font-bold text-sm">Free Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C360,100 720,0 1080,60 C1260,90 1380,50 1440,40 L1440,100 L0,100 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
