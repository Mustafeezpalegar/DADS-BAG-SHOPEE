import { ArrowRight } from "lucide-react";

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
}

const categories: Category[] = [
  {
    id: 1,
    name: "School Bags",
    slug: "school-bags",
    description: "Durable & stylish bags for students of all ages",
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 2,
    name: "Travel Bags",
    slug: "travel-bags",
    description: "Adventure-ready bags for every journey",
    image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 3,
    name: "Ladies Handbags",
    slug: "ladies-handbags",
    description: "Elegant & trendy handbags for every occasion",
    image: "https://images.pexels.com/photos/1204464/pexels-photo-1204464.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 4,
    name: "Laptop Bags",
    slug: "laptop-bags",
    description: "Professional bags for your tech essentials",
    image: "https://images.pexels.com/photos/2422476/pexels-photo-2422476.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 5,
    name: "Leather Bags",
    slug: "leather-bags",
    description: "Premium leather craftsmanship",
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: 6,
    name: "Luggage",
    slug: "luggage",
    description: "Sturdy luggage for hassle-free travel",
    image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const categoryIcons: Record<string, string> = {
  "school-bags": "🎒",
  "travel-bags": "✈️",
  "ladies-handbags": "👜",
  "laptop-bags": "💼",
  "leather-bags": "🧳",
  luggage: "🧳",
};

const categoryColors: Record<string, string> = {
  "school-bags": "from-blue-500 to-blue-600",
  "travel-bags": "from-green-500 to-emerald-600",
  "ladies-handbags": "from-pink-500 to-rose-600",
  "laptop-bags": "from-purple-500 to-violet-600",
  "leather-bags": "from-amber-600 to-yellow-700",
  luggage: "from-red-500 to-rose-600",
};

export default function Categories() {
  return (
    <section id="categories" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-100 text-brand-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            📂 Browse by Category
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Shop by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Find the perfect bag from our wide range of categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <a
              key={cat.id}
              href="#products"
              className="group relative rounded-2xl overflow-hidden h-72 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={cat.image || ""}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${
                  categoryColors[cat.slug] || "from-brand-500 to-brand-600"
                } opacity-60 group-hover:opacity-75 transition-opacity duration-300`}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <span className="text-4xl mb-3">{categoryIcons[cat.slug] || "👝"}</span>
                <h3 className="text-2xl font-bold mb-1">{cat.name}</h3>
                <p className="text-white/80 text-sm mb-4">{cat.description}</p>
                <div className="flex items-center gap-2 text-sm font-semibold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span>Explore Collection</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-white/30 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-white/30 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
