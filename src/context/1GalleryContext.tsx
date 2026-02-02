"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
}

interface GalleryContextType {
  items: GalleryItem[];
  addItem: (item: GalleryItem) => void;
  removeItem: (id: string) => void; // NOVO: Função de remover
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  isLoggedIn: boolean; // NOVO: Estado global de login
  login: (password: string) => boolean; // NOVO: Função de login
}

const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

const INITIAL_ITEMS = [
  { id: "1", title: "Operação Industrial", category: "Indústria", src: "/images/gallery-1.jpg" },
  { id: "2", title: "Infraestrutura Elétrica", category: "Energia", src: "/images/gallery-2.jpg" },
  { id: "3", title: "Ambientes Técnicos", category: "Tecnologia", src: "/images/gallery-3.jpg" },
  { id: "4", title: "Produção e Manutenção", category: "Serviços", src: "/images/gallery-4.jpg" },
  { id: "5", title: "Energia & Sustentabilidade", category: "Solar", src: "/images/gallery-5.jpg" },
  { id: "6", title: "Engenharia Aplicada", category: "Projetos", src: "/images/gallery-6.jpg" },
];

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_ITEMS);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Login Global

  useEffect(() => {
    const saved = localStorage.getItem("pool-gallery-data");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  // Adicionar Item
  const addItem = (item: GalleryItem) => {
    const newItems = [item, ...items];
    setItems(newItems);
    localStorage.setItem("pool-gallery-data", JSON.stringify(newItems));
  };

  // Remover Item (NOVO)
  const removeItem = (id: string) => {
    // Filtra e mantem apenas os que NÃO tem o ID igual ao que queremos apagar
    const newItems = items.filter((item) => item.id !== id);
    setItems(newItems);
    localStorage.setItem("pool-gallery-data", JSON.stringify(newItems));
  };

  // Lógica de Login (NOVO)
  const login = (password: string) => {
    if (password === "Eng@2025#") {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  return (
    <GalleryContext.Provider 
      value={{ 
        items, 
        addItem, 
        removeItem,
        isAdminOpen, 
        openAdmin: () => setIsAdminOpen(true), 
        closeAdmin: () => setIsAdminOpen(false),
        isLoggedIn,
        login
      }}
    >
      {children}
    </GalleryContext.Provider>
  );
}

export const useGallery = () => {
  const context = useContext(GalleryContext);
  if (!context) throw new Error("useGallery deve ser usado dentro de GalleryProvider");
  return context;
};