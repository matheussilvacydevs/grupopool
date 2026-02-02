"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { motion, AnimatePresence } from "framer-motion";

// CONFIGURAÇÃO DOS SLIDES
// DICA: Para o mobile ficar perfeito (sem cortar), crie versões verticais (9:16) dos vídeos
// e coloque o caminho em 'srcMobile'.
const SLIDES = [
  {
    id: 1,
    type: "video",
    title: "Indústria de Transformadores Elétricos",
    description: "A AmazonTrafos atua na fabricação de transformadores elétricos desenvolvidos para atender sistemas de distribuição e subestações. Produtos projetados para garantir eficiência energética e confiabilidade.",
    srcDesktop: "/videos/Amazon-Trafos.mp4",
    srcMobile: "/videos/Amazon-Trafos.mp4", // Ideal: usar vídeo vertical aqui
  },
  {
    id: 2,
    type: "video",
    title: "Energia Limpa e Sustentável",
    description: "A Solar Energy da Amazônia implanta sistemas fotovoltaicos para geração de energia limpa. Compromisso socioambiental reduzindo a dependência de combustíveis fósseis na região.",
    srcDesktop: "/videos/solar-energy.mp4",
    srcMobile: "/videos/solar-energy.mp4",
  },
  {
    id: 3,
    type: "video",
    title: "Comércio e Distribuição Elétrica",
    description: "A Pool Elétrica é a unidade especializada na venda de materiais elétricos. Atende Manaus e toda a região Norte com soluções completas para iluminação, redes e infraestrutura.",
    srcDesktop: "/videos/pool-eletrica.mp4",
    srcMobile: "/videos/pool-eletrica.mp4",
  },
  {
    id: 4,
    type: "video", // Mudei para video conforme seu arquivo, se for imagem mude para "image"
    title: "Fabricação de Cabos Especiais",
    description: "A Tropical Cabos fabrica condutores elétricos e de comunicação. Soluções para baixa e média tensão, além de fibra óptica para projetos industriais e de infraestrutura crítica.",
    srcDesktop: "/videos/tropical-cabos.mp4",
    srcMobile: "/videos/tropical-cabos.mp4",
  },
  {
    id: 5,
    type: "video", 
    title: "Soluções em Acesso e Altura",
    description: "A Tropical Escadas fabrica estruturas de acesso para ambientes industriais e obras. Produtos desenvolvidos com foco total em resistência, segurança e conformidade técnica.",
    srcDesktop: "/videos/tropical-escadas.mp4",
    srcMobile: "/videos/tropical-escadas.mp4",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Rotação automática (aumentei para 8s para dar tempo de ler os textos maiores)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* --- CAMADA 1: MÍDIA DE FUNDO --- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          {/* LÓGICA DE VÍDEO */}
          {slide.type === "video" ? (
            <>
              {/* VÍDEO DESKTOP (Escondido no celular) */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="hidden md:block h-full w-full object-cover opacity-60"
              >
                <source src={slide.srcDesktop} type="video/mp4" />
              </video>

              {/* VÍDEO MOBILE (Escondido no PC) */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="block md:hidden h-full w-full object-cover opacity-60"
              >
                <source src={slide.srcMobile} type="video/mp4" />
              </video>
            </>
          ) : (
            // LÓGICA DE IMAGEM (Com efeito Ken Burns / Zoom lento)
            <motion.div
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "linear" }}
              className="h-full w-full"
            >
              {/* Imagem Desktop */}
              <img 
                src={slide.srcDesktop} 
                alt={slide.title}
                className="hidden md:block h-full w-full object-cover opacity-60"
              />
              {/* Imagem Mobile */}
              <img 
                src={slide.srcMobile} 
                alt={slide.title}
                className="block md:hidden h-full w-full object-cover opacity-60"
              />
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* --- CAMADA 2: GRADIENTE INTELIGENTE --- */}
      {/* Mobile: Escuro embaixo (to-t) | Desktop: Escuro na esquerda (to-r) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent md:bg-gradient-to-r md:from-black md:via-black/70" />

      {/* --- CAMADA 3: CONTEÚDO --- */}
      <div className="relative z-20 flex h-full items-end md:items-center pb-20 md:pb-0 pt-16">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30 }} // No mobile, anima de baixo pra cima
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <h1 className="text-3xl font-bold leading-tight text-white md:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-4 text-base text-gray-200 md:mt-6 md:text-xl md:text-gray-300 leading-relaxed line-clamp-4 md:line-clamp-none">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#portfolio"
                  className="rounded-md bg-blue-600 px-6 py-3 text-center font-medium text-white transition hover:bg-blue-700 hover:scale-105 shadow-lg shadow-blue-900/20"
                >
                  Conhecer Soluções
                </a>

                <a
                  href="#contact"
                  className="rounded-md border border-white/20 px-6 py-3 text-center text-white transition hover:bg-white/10 hover:border-white"
                >
                  Falar com Especialista
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* INDICADORES (BOLINHAS) */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-30 md:bottom-10">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === currentSlide ? "w-8 bg-blue-500" : "w-2 bg-white/30 hover:bg-white"
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}