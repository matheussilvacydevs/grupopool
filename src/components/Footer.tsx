"use client";

import { Container } from "@/components/layout/Container";
import { Instagram, Facebook, Youtube, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-white/10 pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-sm text-neutral-400">
          
          {/* --- COLUNA 1: SOBRE --- */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="text-white text-lg font-bold mb-2">Grupo Pool</h4>
              <p className="leading-relaxed text-neutral-500">
                Engenharia, energia e indústria atuando de forma integrada
                para atender demandas reais com eficiência e responsabilidade
                em toda a região Amazônica.
              </p>
            </div>
          </div>

          {/* --- COLUNA 2: EMPRESAS --- */}
          <div>
            <h4 className="text-white font-semibold mb-6">Nossas Empresas</h4>
            <ul className="space-y-3">
              {[
                "Pool Engenharia",
                "Pool Postes de Fibra",
                "Amazontrafos",
                "Solar Energy da Amazônia",
                "Tropical Cabos",
                "Tropical Escadas",
                "Pool Elétrica",
              ].map((item) => (
                <li key={item}>
                  <a href="#companies" className="hover:text-blue-500 transition-colors duration-200 block">
                    • {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* --- COLUNA 3: NAVEGAÇÃO --- */}
          <div>
            <h4 className="text-white font-semibold mb-6">Navegação Rápida</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "Serviços", href: "#services" },
                { label: "Empresas", href: "#companies" },
                { label: "Galeria", href: "#gallery" },
                { label: "Contato", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* --- COLUNA 4: CONTATO & SOCIAL --- */}
          <div>
            <h4 className="text-white font-semibold mb-6">Fale Conosco</h4>
            <ul className="space-y-4">
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">Telefone</span>
                <a href="tel:+559236592267" className="text-white hover:text-blue-500 transition">
                  (92) 3659-2267
                </a>
              </li>
              
              <li className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">Email</span>
                <a href="mailto:pool@poolengenharia.com" className="hover:text-white transition">
                  pool@poolengenharia.com
                </a>
              </li>

              <li className="pt-4">
                <div className="flex gap-4">
                  {/* Instagram Icon */}
                  <a 
                    href="https://www.instagram.com/grupo.pool/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300 group"
                    aria-label="Instagram do Grupo Pool"
                  >
                    <Instagram size={20} className="text-neutral-400 group-hover:text-white transition-colors" />
                  </a>
                  
                  {/* Facebook Icon */}
                  <a 
                    href="https://www.facebook.com/pooleletrica/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 group"
                    aria-label="Facebook da Pool Elétrica"
                  >
                    <Facebook size={20} className="text-neutral-400 group-hover:text-white transition-colors" />
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* --- RODAPÉ COM CRÉDITOS --- */}
        <div className="mt-16 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>© {currentYear} Grupo Pool — Todos os direitos reservados.</p>
          
          <div className="flex items-center gap-1">
            <span>Desenvolvido por</span>
            <a 
              href="https://github.com/matheussilvacydevs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-blue-400 font-medium transition-colors flex items-center gap-1 group"
            >
              Matheus Silva
              <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -translate-y-0.5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}