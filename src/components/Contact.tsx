import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageCircle, Globe, Share2 } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function Contact() {
  const site = useSiteSettings();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate form submission (no backend available)
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-100 text-brand-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            📞 Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Have a question? We&apos;d love to hear from you. Visit us or send a message!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Info Cards */}
            {[
              {
                icon: MapPin,
                title: "Our Location",
                detail: site.address,
                color: "bg-red-50 text-red-500",
              },
              {
                icon: Phone,
                title: "Call Us",
                detail: site.phone,
                color: "bg-green-50 text-green-500",
              },
              {
                icon: Mail,
                title: "Email Us",
                detail: site.email,
                color: "bg-blue-50 text-blue-500",
              },
              {
                icon: Clock,
                title: "Working Hours",
                detail: `${site.workingHours}\n${site.sundayHours}`,
                color: "bg-purple-50 text-purple-500",
              },
            ].map((info) => (
              <div
                key={info.title}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className={`w-12 h-12 ${info.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <info.icon size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{info.title}</h4>
                  <p className="text-gray-500 text-sm whitespace-pre-line mt-0.5">{info.detail}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {[
                  { icon: Globe, color: "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white" },
                  { icon: Share2, color: "bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white" },
                  { icon: MessageCircle, color: "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white" },
                ].map((social, i) => (
                  <button
                    key={i}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${social.color}`}
                  >
                    <social.icon size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Send us a Message</h3>

              {status === "success" ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-green-500" size={40} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h4>
                  <p className="text-gray-500">Thank you! We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all resize-none"
                      placeholder="Tell us what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-gradient-to-r from-brand-500 to-brand-600 text-white py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-brand-500/30 transition-all disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p className="text-red-500 text-sm text-center">Something went wrong. Please try again.</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-80">
          <iframe
            src={site.mapEmbed || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15354.01!2d74.7!3d16.62!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1067b0e3a64c5%3A0x1a4b0f9b9e7f4b0!2sKudachi%2C%20Karnataka%20591311!5e0!3m2!1sen!2sin!4v1703000000000!5m2!1sen!2sin"}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Dad's Bag Shop Location"
          />
        </div>
      </div>
    </section>
  );
}
