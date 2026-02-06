"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, RotateCcw, Palette, ShoppingBag, Image as ImageIcon } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";

// --- LOJA DE CORES (Agora APENAS para detalhes e botões) ---
const PRESET_COLORS = [
  { id: "pool", name: "Azul Pool", primary: "#2563eb", logo: "original" },
  { id: "solar", name: "Laranja Solar", primary: "#f59e0b", logo: "original" },
  { id: "eco", name: "Verde Amazônia", primary: "#10b981", logo: "original" },
  { id: "industrial", name: "Vermelho Força", primary: "#dc2626", logo: "original" },
  { id: "ocean", name: "Ciano Marítimo", primary: "#0ea5e9", logo: "original" },
  { id: "cyber", name: "Roxo Cyber", primary: "#d946ef", logo: "original" },
  { id: "gold", name: "Amarelo Ouro", primary: "#fbbf24", logo: "original" },
  { id: "mono", name: "Cinza Tech", primary: "#737373", logo: "black" },
];

export function ThemeEditor() {
  const { isLoggedIn } = useGlobal();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(PRESET_COLORS[0]);

  // Carrega a cor salva
  useEffect(() => {
    const savedTheme = localStorage.getItem("site-accent-color");
    if (savedTheme) {
      const parsedTheme = JSON.parse(savedTheme);
      setTheme(parsedTheme);
      applyThemeToDOM(parsedTheme);
    } else {
      applyThemeToDOM(PRESET_COLORS[0]);
    }
  }, []);

  // --- A MÁGICA: ALTERA SÓ A COR PRIMÁRIA ---
  const applyThemeToDOM = (t: { primary: string, logo: string }) => {
    const root = document.documentElement;
    root.style.setProperty("--site-primary", t.primary);

    let logoFilter = "none";
    if (t.logo === "white") logoFilter = "brightness(0) invert(1)";
    if (t.logo === "black") logoFilter = "brightness(0)";
    root.style.setProperty("--site-logo-filter", logoFilter);
  };

  const selectPreset = (preset: typeof PRESET_COLORS[0]) => {
    setTheme(preset);
    applyThemeToDOM(preset);
  };

  const handleColorChange = (key: string, value: string) => {
    const newTheme = { ...theme, [key]: value };
    setTheme(newTheme);
    applyThemeToDOM(newTheme);
  };

  const saveTheme = () => {
    localStorage.setItem("site-accent-color", JSON.stringify(theme));
    alert("Cores de destaque salvas! O fundo segue o controle de Sol/Lua.");
    setIsOpen(false);
  };

  const resetTheme = () => {
    selectPreset(PRESET_COLORS[0]);
    localStorage.removeItem("site-accent-color");
  };

  if (!isLoggedIn) return null;

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-[90] bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-2xl shadow-indigo-500/30 transition-all hover:scale-110 active:scale-95 flex items-center gap-2"
        title="Mudar Cor de Destaque"
      >
        <ShoppingBag size={20} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-6 z-[100] w-[400px] bg-neutral-900 border border-white/10 rounded-3xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[70vh]"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-neutral-800/50">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <ShoppingBag className="text-indigo-400" size={20} /> Identidade Visual
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white bg-white/5 p-2 rounded-full"><X size={16} /></button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex-grow">
              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Cor dos Botões e Detalhes</p>
              
              <div className="grid grid-cols-2 gap-3 mb-8">
                {PRESET_COLORS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => selectPreset(preset)}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${theme.name === preset.name ? "bg-indigo-600/10 border-indigo-500" : "bg-black/30 border-white/5 hover:border-white/20"}`}
                  >
                    <div className="w-6 h-6 rounded-full border border-white/10 shadow-lg shrink-0" style={{ backgroundColor: preset.primary }} />
                    <span className="text-xs font-bold text-white text-left leading-tight">{preset.name}</span>
                  </button>
                ))}
              </div>

              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-1"><Palette size={14} /> Ajuste Manual</p>
              <div className="mb-6">
                <ColorPicker label="Cor Personalizada" value={theme.primary} onChange={(val) => handleColorChange("primary", val)} />
              </div>

              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-1"><ImageIcon size={14} /> Estilo da Logo</p>
              <div className="flex bg-black/50 p-1 rounded-xl border border-white/5">
                {[ { value: "white", label: "Branca" }, { value: "black", label: "Preta" }, { value: "original", label: "Original" } ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleColorChange("logo", opt.value)}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${theme.logo === opt.value ? "bg-indigo-600 text-white shadow-md" : "text-neutral-500 hover:text-white hover:bg-white/5"}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-white/10 bg-neutral-800/50">
              <button onClick={resetTheme} className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white text-sm font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"><RotateCcw size={16} /> Resetar</button>
              <button onClick={saveTheme} className="flex-[2] bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"><Check size={16} /> Salvar</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ColorPicker({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) {
  return (
    <div className="flex items-center justify-between bg-black/50 p-3 rounded-xl border border-white/5">
      <label className="text-sm font-medium text-neutral-300">{label}</label>
      <div className="flex items-center gap-2">
        <span className="text-xs text-neutral-500 font-mono bg-black/50 px-2 py-1 rounded">{value}</span>
        <input type="color" value={value || "#2563eb"} onChange={(e) => onChange(e.target.value)} className="w-8 h-8 rounded-full overflow-hidden border-0 p-0 cursor-pointer bg-transparent" />
      </div>
    </div>
  );
}