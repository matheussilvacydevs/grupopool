"use client";

import { Pencil } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";

interface AdminEditButtonProps {
  section: string; // Ex: "services", "hero"
  className?: string;
}

export function AdminEditButton({ section, className = "" }: AdminEditButtonProps) {
  const { isLoggedIn, openAdmin } = useGlobal();

  if (!isLoggedIn) return null;

  return (
    <button
      onClick={() => openAdmin(section)}
      className={`
        inline-flex items-center gap-2 
        bg-blue-600 hover:bg-blue-500 text-white 
        px-3 py-1.5 rounded-full 
        text-xs font-bold uppercase tracking-wide 
        shadow-lg shadow-blue-900/20 
        transition-all hover:scale-105 active:scale-95
        border border-white/10
        backdrop-blur-md
        z-50
        ${className}
      `}
      title={`Editar seção ${section}`}
    >
      <Pencil size={12} />
      <span>Editar</span>
    </button>
  );
}