"use client";

import Image from "next/image";
import { Container } from "./Container";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* HEADER FIXO */}
      <header className="w-full sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-white/5">
        <Container>
          <div className="flex h-20 items-center justify-between">
            {/* LOGO */}
            <a href="#home" className="flex items-center gap-3">
              <Image
                src="/logos/Pool-Logo.png"
                alt="Grupo Pool"
                width={140}
                height={50}
                className="object-contain"
              />
            </a>

            {/* NAV DESKTOP */}
            <nav className="hidden md:flex gap-8 text-sm text-muted">
              <a href="#home" className="hover:text-white transition">
                Home
              </a>
              <a href="#companies" className="hover:text-white transition">
                Empresas
              </a>
              <a href="#business" className="hover:text-white transition">
                Negócios
              </a>
              <a href="#gallery" className="hover:text-white transition">
                Galeria
              </a>
              <a href="#contact" className="hover:text-white transition">
                Contato
              </a>
            </nav>

            {/* BOTÃO MOBILE */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-white text-xl"
            >
              ☰
            </button>
          </div>
        </Container>
      </header>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 z-40"
            />

            {/* DRAWER (MEIA TELA) */}
            <motion.aside
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="
                fixed bottom-0 left-0 right-0
                h-[50vh]
                bg-neutral-950
                z-50
                border-t border-white/10
                rounded-t-2xl
                p-8
              "
            >
              {/* HEADER DO DRAWER */}
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                  {/* LOGO */}
                  <div className="w-16 h-16 flex items-center justify-center">
                    <Image
                      src="/logos/Pool-Logo.png"
                      alt="Grupo Pool"
                      width={64}
                      height={64}
                      className="object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-white font-semibold">Grupo Pool</p>
                    <span className="text-xs text-neutral-400">
                      Engenharia & Energia
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="text-neutral-400 hover:text-white transition"
                >
                  ✕
                </button>
              </div>

              {/* NAVEGAÇÃO MOBILE */}
              <nav className="flex flex-col gap-6 text-lg">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Empresas", href: "#companies" },
                  { label: "Negócios", href: "#business" },
                  { label: "Galeria", href: "#gallery" },
                  { label: "Contato", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-neutral-300 hover:text-white transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              {/* FOOTER DO DRAWER */}
              <div className="absolute bottom-6 left-8 right-8 text-sm text-neutral-500">
                <p>(92) 3659-2267</p>
                <p>pool@poolengenharia.com</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
