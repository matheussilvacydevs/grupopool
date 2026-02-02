"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getItems, createItem, deleteItem } from "@/app/actions";

export interface SiteItem {
  id: string;
  section: string;
  title: string;
  description?: string | null;
  category?: string | null;
  src?: string | null;
  iconName?: string | null;
}

interface GlobalContextType {
  items: SiteItem[];
  addItem: (data: Omit<SiteItem, "id">) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  isLoggedIn: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  isAdminOpen: boolean;
  openAdmin: (section?: string) => void; // Aceita seção opcional
  closeAdmin: () => void;
  adminSection: string; // Estado da seção atual
  isLoading: boolean;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<SiteItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [adminSection, setAdminSection] = useState("gallery"); // Aba padrão

  const refreshData = async () => {
    setIsLoading(true);
    try {
      const dbItems = await getItems();
      setItems(dbItems as SiteItem[]);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const addItem = async (data: Omit<SiteItem, "id">) => {
    await createItem({
      section: data.section,
      title: data.title,
      category: data.category || undefined,
      description: data.description || undefined,
      src: data.src || undefined,
      iconName: data.iconName || undefined,
    });
    await refreshData();
  };

  const removeItem = async (id: string) => {
    await deleteItem(id);
    await refreshData();
  };

  const login = (password: string) => {
    if (password === "Eng@2025#") {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const openAdmin = (section?: string) => {
    if (section) {
      setAdminSection(section);
    }
    setIsAdminOpen(true);
  };

  return (
    <GlobalContext.Provider value={{ 
      items, 
      addItem, 
      removeItem, 
      isLoggedIn, 
      login, 
      logout: () => setIsLoggedIn(false),
      isAdminOpen, 
      openAdmin, 
      closeAdmin: () => setIsAdminOpen(false),
      adminSection,
      isLoading
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobal deve ser usado dentro de GlobalProvider");
  return context;
};