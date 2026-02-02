"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";

interface AdminDeleteButtonProps {
  section: string;
  id: string;
  className?: string;
}

export function AdminDeleteButton({ section, id, className = "top-2 right-2" }: AdminDeleteButtonProps) {
  const { isLoggedIn, removeItem } = useGlobal();
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isLoggedIn) return null;

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`ADMIN: Tem certeza que deseja remover este item de "${section}"?`)) {
      try {
        setIsDeleting(true);
        await removeItem(id);
      } catch (error) {
        console.error(error);
        setIsDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className={`
        absolute z-50 flex items-center justify-center
        bg-red-600/90 hover:bg-red-700 text-white 
        p-2 rounded-full shadow-lg backdrop-blur-md 
        transition-all hover:scale-110 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isDeleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
    </button>
  );
}