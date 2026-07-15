import { useEffect, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string | null;
  rating: number;
  comment: string;
  avatar: string | null;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Kudachi",
    rating: 5,
    comment: "Best bag shop in the area! I bought a Lavie handbag for my sister's wedding and everyone loved it. The quality is amazing and prices are very reasonable. Highly recommended!",
    avatar: null,
  },
  {
    id: 2,
    name: "Rajesh Patil",
    location: "Belgaum",
    rating: 5,
    comment: "I've been buying school bags for my kids from Dad's Bag Shop for years. They're durable, stylish, and affordable. The staff is very helpful and friendly.",
    avatar: null,
  },
  {
    id: 3,
    name: "Sneha Kulkarni",
    location: "Gokak",
    rating: 5,
    comment: "Bought a Safari trolley bag for my trip to Goa. Excellent quality and smooth wheels. The shop has a great collection of travel bags. Will definitely come back!",
    avatar: null,
  },
  {
    id: 4,
    name: "Mohammed Hussain",
    location: "Athani",
    rating: 4,
    comment: "Good variety of laptop bags and backpacks. Found the perfect American Tourister bag for my office use. Fair prices and genuine products.",
    avatar: null,
  },
  {
    id: 5,
    name: "Anita Desai",
    location: "Raibag",
    rating: 5,
    comment: "The leather bag collection is stunning! Bought a Hidesign bag and it's worth every rupee. Dad's Bag Shop is my go-to place for quality bags.",
    avatar: null,
  },
  {
    id: 6,
    name: "Vikram Joshi",
    location: "Kudachi",
    rating: 5,
    comment: "Family-run business with excellent customer service. They helped me choose the perfect luggage set for my daughter going abroad. Thank you!",
    avatar: null,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const avatarColors = [
    "from-brand-400 to-brand-600",
    "from-blue-400 to-blue-600",
    "from-green-400 to-green-600",
    "from-purple-400 to-purple-600",
    "from-pink-400 to-pink-600",
    "from-amber-400 to-amber-600",
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white pattern-dots">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-green-100 text-green-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            💬 Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Real reviews from real customers who love shopping with us
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
            {/* Quote icon */}
            <Quote className="absolute top-6 right-6 text-brand-100" size={80} />

            <div className="relative z-10">
              {testimonials.map((testimonial, idx) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    idx === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                  }`}
                >
                  {idx === current && (
                    <div className="text-center">
                      {/* Avatar */}
                      <div
                        className={`w-20 h-20 bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold shadow-lg`}
                      >
                        {testimonial.avatar || testimonial.name.charAt(0)}
                      </div>

                      {/* Stars */}
                      <div className="flex justify-center gap-1 mb-6">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={22}
                            className={
                              s <= testimonial.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>

                      {/* Comment */}
                      <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-6 italic max-w-2xl mx-auto">
                        &ldquo;{testimonial.comment}&rdquo;
                      </p>

                      {/* Name & Location */}
                      <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                      {testimonial.location && (
                        <p className="text-brand-500 text-sm font-medium mt-1">📍 {testimonial.location}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center hover:bg-brand-50 hover:text-brand-600 transition-all"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === current ? "w-8 bg-brand-500" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center hover:bg-brand-50 hover:text-brand-600 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {[
            { number: "4.8", label: "Average Rating", icon: "⭐" },
            { number: "5000+", label: "Happy Customers", icon: "😊" },
            { number: "99%", label: "Satisfaction Rate", icon: "💯" },
            { number: "500+", label: "5-Star Reviews", icon: "🌟" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <p className="text-2xl md:text-3xl font-black gradient-text">{stat.number}</p>
              <p className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
