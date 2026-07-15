import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SiteSettings {
  shopName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  workingHours: string;
  workingDays: string;
  sundayHours: string;
  mapUrl: string;
  mapEmbed: string;
  facebook: string;
  instagram: string;
  youtube: string;
}

const defaultSettings: SiteSettings = {
  shopName: "DAD'S BAG SHOP",
  tagline: "Premium Bags & Luggage Since Generations",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "contact@dadsbagshop.com",
  address: "Main Road, Near Bus Stand, Kudachi - 591311, Karnataka, India",
  city: "Kudachi",
  pincode: "591311",
  workingHours: "9:00 AM - 9:00 PM",
  workingDays: "Monday - Saturday",
  sundayHours: "Sunday: 10:00 AM - 6:00 PM",
  mapUrl: "https://maps.google.com/?q=Kudachi+591311",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d958.4767567402498!2d74.68498266952026!3d16.628712799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc106ea5bcbcd55%3A0xea51c6c2f6a7b6e1!2sDad&#39;s%20Bag%20Shop!5e0!3m2!1sen!2sin!4v1702000000000!5m2!1sen!2sin",
  facebook: "https://facebook.com/dadsbagshop",
  instagram: "https://instagram.com/dadsbagshop",
  youtube: "https://youtube.com/@dadsbagshop",
};

interface SiteSettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
}

const SiteSettingsContext = createContext<SiteSettingsContextType | null>(null);

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);

  useEffect(() => {
    const stored = localStorage.getItem("dadsbagshop_settings");
    if (stored) {
      try {
        setSettings({ ...defaultSettings, ...JSON.parse(stored) });
      } catch {
        // Use defaults if parsing fails
      }
    }
  }, []);

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem("dadsbagshop_settings", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <SiteSettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error("useSiteSettings must be used within a SiteSettingsProvider");
  }
  return context.settings;
}

export function useSiteSettingsContext() {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error("useSiteSettingsContext must be used within a SiteSettingsProvider");
  }
  return context;
}
