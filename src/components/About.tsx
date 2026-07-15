import { MapPin, Clock, Users, Award, Heart, Sparkles } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function About() {
  const site = useSiteSettings();
  return (
    <section id="about" className="py-20 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:-rotate-1 transition-transform duration-300">
                  <img
                    src="https://images.pexels.com/photos/35989688/pexels-photo-35989688.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Shop Interior"
                    className="w-full h-52 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:rotate-1 transition-transform duration-300">
                  <img
                    src="https://images.pexels.com/photos/6650001/pexels-photo-6650001.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Leather Collection"
                    className="w-full h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:rotate-1 transition-transform duration-300">
                  <img
                    src="https://images.pexels.com/photos/21897118/pexels-photo-21897118.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Handbag Collection"
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl transform hover:-rotate-1 transition-transform duration-300">
                  <img
                    src="https://images.pexels.com/photos/1986996/pexels-photo-1986996.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Travel Bags"
                    className="w-full h-52 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-500 to-brand-600 text-white rounded-2xl shadow-xl px-8 py-4 flex items-center gap-4">
              <div className="text-center">
                <p className="text-3xl font-black">25+</p>
                <p className="text-xs font-medium text-brand-100">Years</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <p className="font-bold text-lg">Of Excellence</p>
                <p className="text-brand-100 text-xs">In Bag Retail</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              🏪 Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              A Legacy of <span className="gradient-text">Quality & Trust</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              <strong className="text-gray-900">Dad&apos;s Bag Shop</strong> has been the heart of Kudachi&apos;s bag market
              for over 25 years. What started as a small family shop has grown into the most trusted
              destination for premium bags in the region.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              We believe every journey deserves the perfect bag. Whether you&apos;re heading to school,
              traveling the world, or stepping into a boardroom — we have the right bag waiting
              for you. Our commitment to quality, affordable pricing, and exceptional customer
              service has earned us the love of thousands of families across Karnataka.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Users, text: "Family Owned & Operated" },
                { icon: Award, text: "Authorized Brand Dealer" },
                { icon: Heart, text: "Customer First Approach" },
                { icon: Sparkles, text: "Latest Collections Always" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center group-hover:bg-brand-500 transition-colors duration-300">
                    <item.icon size={18} className="text-brand-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Location */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-white" size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Visit Our Store</h4>
                   <p className="text-gray-500 text-sm">
                     {site.address}
                   </p>
                   <div className="flex items-center gap-2 mt-2 text-sm text-brand-600 font-medium">
                     <Clock size={14} />
                     <span>{site.workingHours}</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
