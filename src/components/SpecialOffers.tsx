import { Timer, ArrowRight, Percent, Gift, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export default function SpecialOffers() {
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 3; hours = 23; minutes = 59; seconds = 59; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-gray-900 via-brand-950 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="text-white">
            <span className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-500/30 rounded-full px-4 py-2 mb-6">
              <Zap size={16} className="text-yellow-400" />
              <span className="text-sm font-medium text-brand-200">Limited Time Offer</span>
            </span>

            <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Mega Sale <br />
              <span className="text-brand-400">Up to 50% OFF</span>
            </h2>

            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              Don&apos;t miss our biggest sale of the season! Premium bags at unbeatable prices.
              Visit our store in Kudachi today!
            </p>

            {/* Countdown */}
            <div className="flex gap-4 mb-10">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Mins" },
                { value: timeLeft.seconds, label: "Secs" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center mb-2 px-4 py-3">
                    <span className="text-3xl font-black text-brand-400">
                      {String(item.value).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-brand-500/30 transition-all"
            >
              Shop the Sale
              <ArrowRight size={20} />
            </a>
          </div>

          {/* Right - Offer Cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                icon: Percent,
                title: "Flat 30% OFF",
                subtitle: "On School Bags",
                color: "from-blue-500 to-blue-600",
                bg: "bg-blue-500/10",
              },
              {
                icon: Gift,
                title: "Buy 2 Get 1",
                subtitle: "On Ladies Bags",
                color: "from-pink-500 to-rose-600",
                bg: "bg-pink-500/10",
              },
              {
                icon: Timer,
                title: "Flash Deal",
                subtitle: "Travel Bags ₹999",
                color: "from-green-500 to-emerald-600",
                bg: "bg-green-500/10",
              },
              {
                icon: Zap,
                title: "50% OFF",
                subtitle: "Leather Collection",
                color: "from-amber-500 to-amber-600",
                bg: "bg-amber-500/10",
              },
            ].map((offer) => (
              <div
                key={offer.title}
                className={`${offer.bg} backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:scale-105 hover:shadow-xl transition-all duration-300 group cursor-pointer`}
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${offer.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <offer.icon className="text-white" size={22} />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{offer.title}</h3>
                <p className="text-gray-400 text-sm">{offer.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
