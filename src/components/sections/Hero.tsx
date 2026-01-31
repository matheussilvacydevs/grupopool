"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { motion, AnimatePresence } from "framer-motion";

// CONFIGURAÇÃO DOS SLIDES
// Adicionei o campo 'type' para identificar se é video ou imagem
// Renomeei 'videoSrc' para apenas 'src' para ficar mais genérico
const SLIDES = [
  {
    id: 1,
    type: "video", // Importante: definir se é video ou image
    title: "Tecnologia, engenharia e inovação para empresas que pensam grande",
    description: "Desenvolvemos soluções digitais sob medida, com foco em performance, segurança e escala.",
    src: "/videos/Amazon-Trafos.mp4", 
  },
  {
    id: 2,
    type: "video",
    title: "Infraestrutura Crítica e Alta Disponibilidade",
    description: "Garantimos a operação contínua do seu negócio com redes robustas e monitoramento 24/7.",
    src: "/videos/solaer-energy.mp4",
  },
  {
    id: 3,
    type: "video",
    title: "Energia e Soluções Industriais",
    description: "Engenharia elétrica aplicada a grandes desafios no coração da Amazônia.",
    src: "/videos/pool-eletrica.mp4",
  },
  {
    id: 4,
    type: "image", // AQUI ESTÁ A IMAGEM
    title: "Excelência em Altura",
    description: "Soluções robustas com a Tropical Escadas.",
    src: "/logos/tropical-escadas.png", // Imagem estática
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Rotação automática dos slides a cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide]; // Atalho para o slide atual

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* --- CAMADA 1: MÍDIA DE FUNDO (VIDEO OU IMAGEM) --- */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          {/* VERIFICAÇÃO LÓGICA: É VÍDEO OU IMAGEM? */}
          {slide.type === "video" ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover opacity-60"
            >
              <source src={slide.src} type="video/mp4" />
            </video>
          ) : (
            // Se for imagem, renderizamos a tag img com um leve efeito de zoom (scale)
            <motion.img
              src={slide.src}
              alt={slide.title}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6, ease: "linear" }} // Efeito sutil de movimento na imagem estática
              className="h-full w-full object-cover opacity-60"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* --- CAMADA 2: O GRADIENTE (LAYER ESCURO) --- */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* --- CAMADA 3: CONTEÚDO --- */}
      <div className="relative z-20 flex h-full items-center pt-16">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl font-bold leading-tight text-white md:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                {slide.description}
              </p>

              <div className="mt-10 flex gap-4">
                <a
                  href="#portfolio"
                  className="rounded-md bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 hover:scale-105"
                >
                  Ver Portfólio
                </a>

                <a
                  href="#contact"
                  className="rounded-md border border-white/20 px-6 py-3 text-gray-300 transition hover:border-white hover:text-white"
                >
                  Entrar em Contato
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* INDICADORES (BOLINHAS) */}
          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-30">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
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