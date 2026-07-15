import { useState } from "react";
import {
  X,
  Settings,
  Package,
  LogOut,
  Save,
  Plus,
  Pencil,
  Trash2,
  Phone,
  MapPin,
  Clock,
  Globe,
  MessageCircle,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useSiteSettingsContext } from "@/lib/site-settings";
import { useProducts, Product } from "@/lib/products-context";

interface AdminPanelProps {
  onClose: () => void;
}

type Tab = "settings" | "products";

export default function AdminPanel({ onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<Tab>("settings");
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Admin Panel
            </h2>
            <p className="text-brand-100 text-sm">Manage your shop settings and products</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${
              activeTab === "settings"
                ? "text-brand-600 border-b-2 border-brand-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Settings size={18} />
            Site Settings
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-2 px-6 py-4 font-medium text-sm transition-colors ${
              activeTab === "products"
                ? "text-brand-600 border-b-2 border-brand-500"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Package size={18} />
            Products
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "settings" ? <SettingsTab /> : <ProductsTab />}
        </div>
      </div>
    </div>
  );
}

function SettingsTab() {
  const { settings, updateSettings } = useSiteSettingsContext();
  const [formData, setFormData] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all";

  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Phone size={18} className="text-brand-500" />
          Contact Information
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputClass}
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              WhatsApp Number (without +)
            </label>
            <input
              type="text"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              className={inputClass}
              placeholder="919876543210"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={inputClass}
              placeholder="contact@example.com"
            />
          </div>
        </div>
      </div>

      {/* Address */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin size={18} className="text-brand-500" />
          Address
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className={inputClass}
              placeholder="Main Road, Near Bus Stand..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className={inputClass}
              placeholder="Kudachi"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
            <input
              type="text"
              value={formData.pincode}
              onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              className={inputClass}
              placeholder="591311"
            />
          </div>
        </div>
      </div>

      {/* Working Hours */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Clock size={18} className="text-brand-500" />
          Working Hours
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Regular Hours</label>
            <input
              type="text"
              value={formData.workingHours}
              onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
              className={inputClass}
              placeholder="9:00 AM - 9:00 PM"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sunday Hours</label>
            <input
              type="text"
              value={formData.sundayHours}
              onChange={(e) => setFormData({ ...formData, sundayHours: e.target.value })}
              className={inputClass}
              placeholder="Sunday: 10:00 AM - 6:00 PM"
            />
          </div>
        </div>
      </div>

      {/* Map */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Globe size={18} className="text-brand-500" />
          Google Map
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Map Embed URL</label>
            <input
              type="text"
              value={formData.mapEmbed}
              onChange={(e) => setFormData({ ...formData, mapEmbed: e.target.value })}
              className={inputClass}
              placeholder="https://www.google.com/maps/embed?..."
            />
            <p className="text-xs text-gray-400 mt-1">
              Get this from Google Maps → Share → Embed → Copy src URL
            </p>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <MessageCircle size={18} className="text-brand-500" />
          Social Media
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
            <input
              type="url"
              value={formData.facebook}
              onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
              className={inputClass}
              placeholder="https://facebook.com/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
            <input
              type="url"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
              className={inputClass}
              placeholder="https://instagram.com/..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
            <input
              type="url"
              value={formData.youtube}
              onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
              className={inputClass}
              placeholder="https://youtube.com/..."
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all ${
            saved
              ? "bg-green-500 text-white"
              : "bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:shadow-lg hover:shadow-brand-500/30"
          }`}
        >
          <Save size={18} />
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

function ProductsTab() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const categories = ["School Bags", "Travel Bags", "Ladies Handbags", "Laptop Bags", "Leather Bags", "Luggage"];

  return (
    <div>
      {/* Add Product Button */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900">All Products ({products.length})</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-4 py-2 rounded-xl font-medium text-sm hover:shadow-lg transition-all"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Product Form Modal */}
      {(isAdding || editingProduct) && (
        <ProductForm
          product={editingProduct}
          categories={categories}
          onSave={(product) => {
            if (editingProduct) {
              updateProduct(editingProduct.id, product);
            } else {
              addProduct(product);
            }
            setEditingProduct(null);
            setIsAdding(false);
          }}
          onClose={() => {
            setEditingProduct(null);
            setIsAdding(false);
          }}
        />
      )}

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-brand-200 transition-colors"
          >
            <div className="flex gap-4">
              <img
                src={product.image || "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800"}
                alt={product.name}
                className="w-20 h-20 object-cover rounded-lg bg-gray-200"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800";
                }}
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-900 text-sm truncate">{product.name}</h4>
                <p className="text-xs text-gray-500">{product.categoryName}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-brand-600 font-bold">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setEditingProduct(product)}
                className="flex-1 flex items-center justify-center gap-1 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
              >
                <Pencil size={14} />
                Edit
              </button>
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to delete this product?")) {
                    deleteProduct(product.id);
                  }
                }}
                className="flex items-center justify-center gap-1 bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProductFormProps {
  product: Product | null;
  categories: string[];
  onSave: (product: Omit<Product, "id">) => void;
  onClose: () => void;
}

function ProductForm({ product, categories, onSave, onClose }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    price: product?.price || 0,
    originalPrice: product?.originalPrice || 0,
    image: product?.image || "",
    categoryName: product?.categoryName || categories[0],
    inStock: product?.inStock ?? true,
    featured: product?.featured ?? true,
    rating: product?.rating || 4.5,
    reviewCount: product?.reviewCount || 0,
    colors: product?.colors?.join(", ") || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, "-"),
      colors: formData.colors.split(",").map((c) => c.trim()).filter(Boolean),
      originalPrice: formData.originalPrice || null,
    });
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm transition-all";

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          {product ? "Edit Product" : "Add New Product"}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
                placeholder="Safari Voyager Trolley Bag"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={formData.categoryName || ""}
                onChange={(e) => setFormData({ ...formData, categoryName: e.target.value })}
                className={inputClass}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL <span className="text-gray-400 font-normal">(optional - leave empty for placeholder)</span>
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className={inputClass}
                placeholder="https://... (paste image URL or leave empty)"
              />
              <p className="text-xs text-gray-400 mt-1">
                💡 Tip: Right-click any image online → "Copy image address" and paste here
              </p>
              {formData.image && (
                <div className="mt-2 flex items-center gap-3">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-16 h-16 object-cover rounded-lg border"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <span className="text-xs text-green-600">✓ Image preview</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className={inputClass}
                placeholder="2999"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (₹)</label>
              <input
                type="number"
                value={formData.originalPrice || ""}
                onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) || 0 })}
                className={inputClass}
                placeholder="4999 (for showing discount)"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={inputClass}
                rows={2}
                placeholder="Premium quality trolley bag with 360° wheels"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Colors (comma separated)</label>
              <input
                type="text"
                value={formData.colors}
                onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                className={inputClass}
                placeholder="Black, Blue, Red"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating || ""}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                className={inputClass}
                placeholder="4.5"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.inStock}
                  onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700">In Stock</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
                />
                <span className="text-sm text-gray-700">Featured</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-brand-500 to-brand-600 text-white px-4 py-3 rounded-xl font-medium hover:shadow-lg transition-all"
            >
              {product ? "Update Product" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
