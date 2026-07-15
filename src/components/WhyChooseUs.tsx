import { Shield, RefreshCcw, Award, Heart, Sparkles, BadgePercent } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "100% Genuine Products",
    description: "We guarantee authenticity on every bag. Only original brands and premium materials.",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
  },
  {
    icon: BadgePercent,
    title: "Best Prices Guaranteed",
    description: "Competitive pricing with regular discounts. Best value for your money in Kudachi.",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
  },
  {
    icon: Award,
    title: "25+ Years of Trust",
    description: "Serving Kudachi and surrounding areas with quality bags for over two decades.",
    color: "from-brand-500 to-brand-600",
    bgColor: "bg-brand-50",
    textColor: "text-brand-600",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "Hassle-free return and exchange policy. Your satisfaction is our priority.",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
  },
  {
    icon: Sparkles,
    title: "Latest Trends",
    description: "Always stocked with the latest designs and trending styles from top brands.",
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    textColor: "text-pink-600",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description: "Expert guidance to help you pick the perfect bag for any occasion or need.",
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    textColor: "text-red-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-yellow-100 text-yellow-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            💎 Why Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Why Choose <span className="gradient-text">Dad&apos;s Bag Shop</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We&apos;re not just a shop — we&apos;re a family tradition dedicated to providing the best bags in town
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient border on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`}
                style={{ padding: "2px" }}
              >
                <div className="bg-white rounded-2xl w-full h-full" />
              </div>

              <div className="relative z-10">
                <div
                  className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={feature.textColor} size={26} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
