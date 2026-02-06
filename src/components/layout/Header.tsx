"use client";

import Image from "next/image";
import { Container } from "./Container";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { Settings, Sun, Moon } from "lucide-react"; 

import { useGlobal } from "@/context/GlobalContext";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // O SITE COMEÇA NO MODO ESCURO
  const [isDarkMode, setIsDarkMode] = useState(true); 

  const { openAdmin, isLoggedIn } = useGlobal();
  const [logoClicks, setLogoClicks] = useState(0);

  const { scrollY } = useScroll();

  // --- LÓGICA DO TEMA CLARO/ESCURO ---
  useEffect(() => {
    document.documentElement.classList.add("dark");
    const savedMode = localStorage.getItem("site-theme-mode");
    if (savedMode === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("site-theme-mode", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("site-theme-mode", "light");
    }
  };

  // --- LÓGICA DE SCROLL ---
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > 50) setIsScrolled(true); else setIsScrolled(false);
    if (latest > previous && latest > 150) setHidden(true); else setHidden(false);
  });

  // --- CLIQUE SECRETO ---
  const handleSecretClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);
    if (newCount >= 10) {
      openAdmin();
      setLogoClicks(0);
    }
  };

  // Definição de estilos dinâmicos para limpar o JSX
  const headerStyles = isScrolled
    ? isDarkMode
      ? "bg-black/80 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] border-white/5"
      : "bg-white/90 shadow-sm border-gray-200" // Modo claro mais sólido e limpo
    : "bg-transparent shadow-none border-transparent";

  const navContainerStyles = isDarkMode
    ? "bg-white/5 border-white/5 text-gray-300"
    : "bg-gray-100/50 border-gray-200 text-gray-600"; // Nav levemente cinza no modo claro

  return (
    <>
      <motion.header
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden && !open ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl border-b rounded-b-3xl ${headerStyles}`}
      >
        <Container>
          <div className="flex h-24 items-center justify-between">
            {/* --- LOGO DINÂMICA --- */}
            <div onClick={handleSecretClick} className="relative z-50 flex items-center gap-3 cursor-pointer select-none active:scale-95 transition-transform">
              <Image 
                src="/logos/Pool-Logo.png" 
                alt="Grupo Pool" 
                width={140} 
                height={50} 
                // Invert no modo Light para logos brancas virarem pretas
                className={`object-contain transition-all duration-300 ${!isDarkMode ? "invert brightness-0" : ""}`} 
                style={{ filter: isDarkMode ? "var(--site-logo-filter)" : "none" }}
              />
            </div>

            {/* NAV DESKTOP */}
            <nav className={`hidden md:flex items-center gap-1 px-6 py-2 rounded-full border backdrop-blur-sm transition-colors duration-300 ${navContainerStyles}`}>
              {[
                { name: "Home", href: "#home" },
                { name: "Empresas", href: "#companies" },
                { name: "Negócios", href: "#business" },
                { name: "Galeria", href: "#gallery" },
                { name: "Contato", href: "#contact" },
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  // Uso de hover:text-[var(--site-primary)] para puxar a cor definida
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-black/5 dark:hover:bg-white/10 hover:text-[var(--site-primary)]`}
                >
                  {item.name}
                </a>
              ))}

              {/* --- BOTÃO SOL E LUA ANIMADO --- */}
              <button 
                onClick={toggleTheme} 
                className={`ml-4 w-16 h-8 rounded-full p-1 relative flex items-center shadow-inner transition-colors duration-500 ${isDarkMode ? "bg-neutral-800" : "bg-sky-100 ring-1 ring-sky-200"}`}
                aria-label="Alternar Tema"
              >
                <span className="absolute left-2.5 text-yellow-500 opacity-80"><Sun size={14} /></span>
                <span className="absolute right-2.5 text-[var(--site-primary)] opacity-80"><Moon size={14} /></span>
                <motion.div 
                  initial={false}
                  animate={{ x: isDarkMode ? 32 : 0 }} 
                  className="w-6 h-6 bg-white rounded-full shadow-md z-10 flex items-center justify-center"
                >
                  {isDarkMode ? <Moon size={14} className="text-neutral-800" /> : <Sun size={14} className="text-yellow-500" />}
                </motion.div>
              </button>

              {/* BOTÃO PAINEL (ADMIN) */}
              {isLoggedIn && (
                <button onClick={() => openAdmin()} className="ml-4 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full font-bold text-xs transition-all shadow-lg animate-in fade-in zoom-in">
                  <Settings size={14} /> PAINEL
                </button>
              )}
            </nav>

            {/* BOTÃO MOBILE */}
            <div className="flex items-center gap-4 md:hidden">
              <button onClick={toggleTheme} className="p-2 transition-colors">
                {isDarkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-[var(--site-primary)]" />}
              </button>
              <button onClick={() => setOpen(!open)} className="relative z-50 p-2">
                <div className="flex flex-col gap-1.5">
                  <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className={`w-8 h-0.5 block transition-transform ${isDarkMode ? "bg-white" : "bg-black"}`} />
                  <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className={`w-8 h-0.5 block transition-opacity ${isDarkMode ? "bg-white" : "bg-black"}`} />
                  <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className={`w-8 h-0.5 block transition-transform ${isDarkMode ? "bg-white" : "bg-black"}`} />
                </div>
              </button>
            </div>
          </div>
        </Container>
      </motion.header>

      {/* --- MENU MOBILE DRAWER --- */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setOpen(false)} 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" 
            />
            
            <motion.aside 
              initial={{ y: "100%" }} 
              animate={{ y: "0%" }} 
              exit={{ y: "100%" }} 
              transition={{ type: "spring", damping: 25, stiffness: 200 }} 
              className={`fixed bottom-0 left-0 right-0 h-[65vh] z-50 border-t rounded-t-[2.5rem] p-8 shadow-2xl ${
                isDarkMode 
                  ? "bg-[#0a0a0a] border-white/10 text-white" 
                  : "bg-white border-gray-200 text-gray-900"
              }`}
            >
              <div className="flex flex-col h-full">
                
                {/* Puxador do Drawer */}
                <div className="flex items-center justify-center mb-8">
                  <div className={`w-12 h-1 rounded-full ${isDarkMode ? "bg-neutral-800" : "bg-gray-300"}`} />
                </div>
                
                {/* Cabeçalho do Menu Mobile */}
                <div className={`flex items-center gap-4 mb-8 pb-8 border-b ${isDarkMode ? "border-white/5" : "border-gray-100"}`}>
                   <div className="relative w-12 h-12">
                     <Image 
                       src="/logos/Pool-Logo.png" 
                       alt="Pool" 
                       fill 
                       className={`object-contain ${!isDarkMode ? "invert brightness-0" : ""}`} 
                     />
                   </div>
                   <div>
                      <h3 className="font-bold text-lg">Menu</h3>
                      <p className={`text-xs ${isDarkMode ? "text-neutral-500" : "text-gray-400"}`}>Navegação Rápida</p>
                   </div>
                </div>

                {/* Links do Menu Mobile */}
                <nav className="flex flex-col gap-4 text-lg overflow-y-auto">
                  {[ 
                    { label: "Home", href: "#home" }, 
                    { label: "Empresas", href: "#companies" }, 
                    { label: "Negócios", href: "#business" }, 
                    { label: "Galeria", href: "#gallery" }, 
                    { label: "Contato", href: "#contact" }, 
                  ].map((item) => (
                    <motion.a 
                      key={item.href} 
                      href={item.href} 
                      onClick={() => setOpen(false)} 
                      className={`transition-all duration-300 flex items-center gap-3 ${
                        isDarkMode 
                          ? "text-neutral-300 hover:text-white" 
                          : "text-gray-600 hover:text-black"
                      }`}
                    >
                      {/* Bolinha usando a cor primária dinâmica */}
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--site-primary)]"></span>
                      {item.label}
                    </motion.a>
                  ))}
                </nav>

              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}