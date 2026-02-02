"use client";

import Image from "next/image";
import { Container } from "./Container";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";
import { Settings } from "lucide-react"; // Ícone do painel

// 1. IMPORTAÇÃO DO CONTEXTO GLOBAL (Onde está o login e o admin)
import { useGlobal } from "@/context/GlobalContext";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 2. USANDO O CONTEXTO GLOBAL
  const { openAdmin, isLoggedIn } = useGlobal();
  const [logoClicks, setLogoClicks] = useState(0);

  const { scrollY } = useScroll();

  // Lógica para esconder/mostrar ao rolar
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    // Detecta se saiu do topo para adicionar background mais forte
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Se estiver descendo E já passou de 150px, esconde.
    // Se estiver subindo, mostra.
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // 3. FUNÇÃO DE CLIQUE SECRETO (10 Cliques na logo)
  const handleSecretClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);

    // Se chegar a 10 cliques, abre o modal
    if (newCount >= 10) {
      openAdmin(); // Abre sem seção específica
      setLogoClicks(0); // Reseta a contagem
    }
  };

  return (
    <>
      {/* HEADER ANIMADO */}
      <motion.header
        // Variantes de animação (Show/Hide)
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden && !open ? "hidden" : "visible"} // Não esconde se o menu mobile estiver aberto
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`
          fixed top-0 left-0 right-0 z-50 
          transition-all duration-300
          ${
            isScrolled
              ? "bg-black/80 backdrop-blur-xl border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]"
              : "bg-transparent border-transparent shadow-none"
          }
          border-b rounded-b-3xl 
        `}
      >
        <Container>
          <div className="flex h-24 items-center justify-between">
            {/* LOGO - GATILHO DE CLIQUE */}
            <div 
              onClick={handleSecretClick}
              className="relative z-50 flex items-center gap-3 cursor-pointer select-none active:scale-95 transition-transform"
            >
              <Image
                src="/logos/Pool-Logo.png"
                alt="Grupo Pool"
                width={140}
                height={50}
                className="object-contain"
              />
            </div>

            {/* NAV DESKTOP (Com efeito de Hover melhorado) */}
            <nav className="hidden md:flex items-center gap-1 bg-white/5 px-6 py-2 rounded-full border border-white/5 backdrop-blur-sm">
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
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 font-medium"
                >
                  {item.name}
                </a>
              ))}

              {/* === BOTÃO PAINEL (DESKTOP) - SÓ APARECE SE LOGADO === */}
              {isLoggedIn && (
                <button
                  onClick={() => openAdmin()}
                  className="ml-4 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full font-bold text-xs transition-all shadow-lg shadow-red-900/20 animate-in fade-in zoom-in"
                >
                  <Settings size={14} />
                  PAINEL
                </button>
              )}
            </nav>

            {/* BOTÃO MOBILE (Hambúrguer animado) */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden relative z-50 p-2 text-white"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="w-8 h-0.5 bg-white block transition-transform"
                />
                <motion.span
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  className="w-8 h-0.5 bg-white block transition-opacity"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="w-8 h-0.5 bg-white block transition-transform"
                />
              </div>
            </button>
          </div>
        </Container>
      </motion.header>

      {/* MENU MOBILE (Drawer) */}
      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            />

            {/* DRAWER */}
            <motion.aside
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="
                fixed bottom-0 left-0 right-0
                h-[65vh] 
                bg-[#0a0a0a]
                z-50
                border-t border-white/10
                rounded-t-[2.5rem]
                p-8
                shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.8)]
              "
            >
              <div className="flex flex-col h-full">
                {/* Header do Drawer */}
                <div className="flex items-center justify-center mb-8">
                  <div className="w-12 h-1 bg-neutral-800 rounded-full" />
                </div>

                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/5">
                   <div className="relative w-12 h-12">
                     <Image
                        src="/logos/Pool-Logo.png"
                        alt="Pool Icon"
                        fill
                        className="object-contain"
                     />
                   </div>
                   <div>
                      <h3 className="text-white font-bold text-lg">Menu</h3>
                      <p className="text-neutral-500 text-xs">Navegação Rápida</p>
                   </div>
                </div>

                {/* Links */}
                <nav className="flex flex-col gap-4 text-lg overflow-y-auto">
                  {[
                    { label: "Home", href: "#home" },
                    { label: "Empresas", href: "#companies" },
                    { label: "Negócios", href: "#business" },
                    { label: "Galeria", href: "#gallery" },
                    { label: "Contato", href: "#contact" },
                  ].map((item, i) => (
                    <motion.a
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-neutral-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600/50"></span>
                      {item.label}
                    </motion.a>
                  ))}

                  {/* === BOTÃO PAINEL (MOBILE) - SÓ APARECE SE LOGADO === */}
                  {isLoggedIn && (
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      onClick={() => {
                        setOpen(false); // Fecha o menu mobile
                        openAdmin();    // Abre o modal admin
                      }}
                      className="mt-4 flex items-center gap-3 text-red-400 hover:text-red-300 font-bold bg-red-500/10 p-4 rounded-xl border border-red-500/20"
                    >
                      <Settings size={20} />
                      PAINEL ADMINISTRATIVO
                    </motion.button>
                  )}
                </nav>

                {/* Footer do Drawer */}
                <div className="mt-auto pt-6 border-t border-white/5 flex justify-between items-center text-xs text-neutral-500">
                  <p>© 2026 Grupo Pool</p>
                  <p>pool@poolengenharia.com</p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}