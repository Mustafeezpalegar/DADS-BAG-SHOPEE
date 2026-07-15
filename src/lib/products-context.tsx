import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  originalPrice: number | null;
  image: string;
  categoryName: string | null;
  inStock: boolean;
  featured: boolean;
  rating: number | null;
  reviewCount: number | null;
  colors: string[];
}

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "Safari Voyager Trolley Bag",
    slug: "safari-voyager-trolley",
    description: "Premium quality trolley bag with 360° wheels",
    price: 3499,
    originalPrice: 5999,
    image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Travel Bags",
    inStock: true,
    featured: true,
    rating: 4.5,
    reviewCount: 128,
    colors: ["Black", "Blue", "Red"],
  },
  {
    id: 2,
    name: "Wildcraft School Backpack",
    slug: "wildcraft-school-backpack",
    description: "Durable backpack with multiple compartments",
    price: 1299,
    originalPrice: 1999,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "School Bags",
    inStock: true,
    featured: true,
    rating: 4.8,
    reviewCount: 256,
    colors: ["Navy", "Green", "Grey"],
  },
  {
    id: 3,
    name: "Lavie Elegant Handbag",
    slug: "lavie-elegant-handbag",
    description: "Stylish handbag for everyday use",
    price: 2199,
    originalPrice: 3499,
    image: "https://images.pexels.com/photos/1204464/pexels-photo-1204464.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Ladies Handbags",
    inStock: true,
    featured: true,
    rating: 4.6,
    reviewCount: 89,
    colors: ["Brown", "Tan", "Black"],
  },
  {
    id: 4,
    name: "American Tourister Laptop Bag",
    slug: "at-laptop-bag",
    description: "Professional laptop bag with padded compartment",
    price: 1899,
    originalPrice: 2999,
    image: "https://images.pexels.com/photos/2422476/pexels-photo-2422476.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Laptop Bags",
    inStock: true,
    featured: true,
    rating: 4.7,
    reviewCount: 167,
    colors: ["Black", "Grey"],
  },
  {
    id: 5,
    name: "Hidesign Leather Messenger",
    slug: "hidesign-leather-messenger",
    description: "Genuine leather messenger bag",
    price: 4999,
    originalPrice: 7999,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Leather Bags",
    inStock: true,
    featured: true,
    rating: 4.9,
    reviewCount: 45,
    colors: ["Tan", "Brown"],
  },
  {
    id: 6,
    name: "VIP Aristocrat Luggage Set",
    slug: "vip-aristocrat-luggage",
    description: "3-piece luggage set with TSA lock",
    price: 8999,
    originalPrice: 14999,
    image: "https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Luggage",
    inStock: true,
    featured: true,
    rating: 4.4,
    reviewCount: 78,
    colors: ["Silver", "Black", "Blue"],
  },
  {
    id: 7,
    name: "Skybags Campus Backpack",
    slug: "skybags-campus-backpack",
    description: "Trendy backpack for college students",
    price: 999,
    originalPrice: 1599,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "School Bags",
    inStock: true,
    featured: true,
    rating: 4.3,
    reviewCount: 312,
    colors: ["Red", "Blue", "Black", "Pink"],
  },
  {
    id: 8,
    name: "Caprese Tote Bag",
    slug: "caprese-tote-bag",
    description: "Spacious tote bag with zip closure",
    price: 2799,
    originalPrice: 4299,
    image: "https://images.pexels.com/photos/1204464/pexels-photo-1204464.jpeg?auto=compress&cs=tinysrgb&w=800",
    categoryName: "Ladies Handbags",
    inStock: true,
    featured: true,
    rating: 4.5,
    reviewCount: 134,
    colors: ["Beige", "Black", "Wine"],
  },
];

interface ProductsContextType {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
}

const ProductsContext = createContext<ProductsContextType | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(defaultProducts);

  useEffect(() => {
    const stored = localStorage.getItem("dadsbagshop_products");
    if (stored) {
      try {
        setProducts(JSON.parse(stored));
      } catch {
        // Use defaults if parsing fails
      }
    }
  }, []);

  const saveToStorage = (newProducts: Product[]) => {
    localStorage.setItem("dadsbagshop_products", JSON.stringify(newProducts));
  };

  const addProduct = (product: Omit<Product, "id">) => {
    setProducts((prev) => {
      const newId = Math.max(...prev.map((p) => p.id), 0) + 1;
      const newProducts = [...prev, { ...product, id: newId }];
      saveToStorage(newProducts);
      return newProducts;
    });
  };

  const updateProduct = (id: number, updates: Partial<Product>) => {
    setProducts((prev) => {
      const newProducts = prev.map((p) => (p.id === id ? { ...p, ...updates } : p));
      saveToStorage(newProducts);
      return newProducts;
    });
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => {
      const newProducts = prev.filter((p) => p.id !== id);
      saveToStorage(newProducts);
      return newProducts;
    });
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductsProvider");
  }
  return context;
}
