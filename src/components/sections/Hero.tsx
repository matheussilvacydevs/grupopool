"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import {
  Youtube,
  HardDrive,
  Trash2,
  GripVertical,
  X,
  Check,
  Plus,
  LayoutGrid,
} from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";

/* =========================
   SLIDES PADRÃO (FIXOS)
========================= */
const DEFAULT_SLIDES = [
  {
    id: "default-1",
    title: "Indústria de Transformadores Elétricos",
    description: "Fabricação de transformadores para atender subestações.",
    src: "/videos/Amazon-Trafos.mp4",
  },
  {
    id: "default-2",
    title: "Energia Limpa e Sustentável",
    description: "Sistemas fotovoltaicos para geração de energia limpa.",
    src: "/videos/solar-energy.mp4",
  },
  {
    id: "default-3",
    title: "Comércio e Distribuição Elétrica",
    description: "Venda de materiais elétricos para toda a região Norte.",
    src: "/videos/pool-eletrica.mp4",
  },
  {
    id: "default-4",
    title: "Fabricação de Cabos Especiais",
    description:
      "Condutores elétricos e fibra óptica para projetos industriais.",
    src: "/videos/tropical-cabos.mp4",
  },
  {
    id: "default-5",
    title: "Soluções em Acesso e Altura",
    description:
      "Estruturas de acesso para ambientes industriais e obras.",
    src: "/videos/tropical-escadas.mp4",
  },
];

/* =========================
   HERO THEME (SEMPRE ESCURO)
========================= */
const HERO_THEME = {
  // Fundo sempre preto/escuro
  wrapper: "bg-black",
  overlay:
    "bg-gradient-to-t from-black via-black/75 to-transparent md:bg-gradient-to-r md:from-black md:via-black/70",
  title: "text-white",
  text: "text-neutral-200",
  // Opacidade fixa para garantir leitura
  videoOpacity: "opacity-60",
  buttonPrimary:
    "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/30",
  buttonSecondary:
    "border border-white/30 text-white hover:bg-white/10",
  dotActive: "bg-blue-500 w-8",
  dotInactive:
    "bg-white/30 hover:bg-white/60 w-2",
};

export function Hero() {
  const { items, isLoggedIn, removeItem, openAdmin } = useGlobal();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isManagerOpen, setIsManagerOpen] = useState(false);

  const dbSlides = items ? items.filter((i) => i.section === "hero") : [];
  
  // Combina slides padrão com os do banco
  const [slides, setSlides] = useState([
    ...DEFAULT_SLIDES,
    ...dbSlides,
  ]);

  useEffect(() => {
    setSlides([...DEFAULT_SLIDES, ...dbSlides]);
  }, [items]);

  const slide = slides[currentSlide] || slides[0];

  /* =========================
     AUTO SLIDE
  ========================= */
  useEffect(() => {
    if (slides.length <= 1 || isManagerOpen) return;
    const t = setInterval(
      () =>
        setCurrentSlide(
          (p) => (p + 1) % slides.length
        ),
      8000
    );
    return () => clearInterval(t);
  }, [slides.length, isManagerOpen]);

  /* =========================
     MEDIA HELPERS (CORRIGIDOS)
  ========================= */
  // Aceita string, null ou undefined
  const getYouTubeId = (url?: string | null) => {
    if (!url) return null;
    const m = url.match(
      /^.*(youtu.be\/|v=)([^#&?]{11}).*/
    );
    return m ? m[2] : null;
  };

  const isNativeVideo = (url?: string | null) =>
    !!url &&
    (url.endsWith(".mp4") ||
      url.endsWith(".webm") ||
      url.includes("/videos/"));

  const ytId = getYouTubeId(slide.src);

  /* =========================
     DELETE
  ========================= */
  const handleDelete = async (id: string) => {
    if (id.startsWith("default")) {
      alert("Vídeos padrão não podem ser apagados.");
      return;
    }
    await removeItem(id);
  };

  return (
    <section
      id="home"
      // Forçamos bg-black para evitar flash branco no carregamento
      className={`relative h-screen w-full overflow-hidden ${HERO_THEME.wrapper}`}
    >
      {/* ================= ADMIN FLOAT ================= */}
      {isLoggedIn && (
        <div className="absolute top-28 right-4 z-[60] flex flex-col gap-3">
          <AdminEditButton section="hero" />
          <button
            onClick={() => setIsManagerOpen(true)}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg border border-white/10 backdrop-blur-md"
          >
            <LayoutGrid size={14} />
            Estúdio de Vídeos
          </button>
        </div>
      )}

      {/* ================= MEDIA BACKGROUND ================= */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          {ytId ? (
            <div className="absolute inset-0 pointer-events-none">
                <iframe
                src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytId}&modestbranding=1`}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] pointer-events-none ${HERO_THEME.videoOpacity}`}
                allow="autoplay; encrypted-media"
                frameBorder="0"
                />
            </div>
          ) : isNativeVideo(slide.src) ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className={`h-full w-full object-cover ${HERO_THEME.videoOpacity}`}
            >
              {/* CORREÇÃO: Fallback para string vazia */}
              <source src={slide.src || ""} type="video/mp4" />
            </video>
          ) : (
            <img
              // CORREÇÃO: Fallback para string vazia
              src={slide.src || ""}
              alt={slide.title}
              className={`h-full w-full object-cover ${HERO_THEME.videoOpacity}`}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* ================= OVERLAY ================= */}
      <div
        className={`absolute inset-0 z-10 ${HERO_THEME.overlay}`}
      />

      {/* ================= CONTENT ================= */}
      <div className="relative z-20 flex h-full items-end md:items-center pb-20 pt-16">
        <Container>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1
              className={`text-3xl md:text-6xl font-bold leading-tight ${HERO_THEME.title}`}
            >
              {slide.title}
            </h1>

            <p
              className={`mt-4 md:mt-6 md:text-xl leading-relaxed ${HERO_THEME.text}`}
            >
              {slide.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#portfolio"
                className={`px-6 py-3 rounded-md font-medium text-center transition hover:scale-105 ${HERO_THEME.buttonPrimary}`}
              >
                Conhecer Soluções
              </a>

              <a
                href="#contact"
                className={`px-6 py-3 rounded-md font-medium text-center transition ${HERO_THEME.buttonSecondary}`}
              >
                Falar com Especialista
              </a>
            </div>
          </motion.div>

          {/* ================= DOTS ================= */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 md:bottom-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === currentSlide
                    ? HERO_THEME.dotActive
                    : HERO_THEME.dotInactive
                }`}
              />
            ))}
          </div>
        </Container>
      </div>

      {/* ================= MANAGER ================= */}
      <AnimatePresence>
        {isManagerOpen && isLoggedIn && (
          <HeroManager
            slides={slides}
            setSlides={setSlides}
            onClose={() => setIsManagerOpen(false)}
            onDelete={handleDelete}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ======================================================
   MANAGER / ESTÚDIO — SEM DEPENDER DE DARK/LIGHT
====================================================== */
function HeroManager({
  slides,
  setSlides,
  onClose,
  onDelete,
}: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[100] bg-black/95 backdrop-blur-xl p-8 flex flex-col"
    >
      <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
        <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <LayoutGrid className="text-purple-500" />
            Estúdio de Vídeos
            </h2>
            <p className="text-neutral-400 text-sm mt-1">Arraste para reordenar a sequência.</p>
        </div>

        <button
          onClick={onClose}
          className="bg-white/10 p-2 rounded-full hover:bg-white/20 text-white"
        >
          <X />
        </button>
      </div>

      <div className="flex-grow overflow-x-auto pb-4 custom-scrollbar">
        <Reorder.Group
            axis="x"
            values={slides}
            onReorder={setSlides}
            className="flex gap-4 h-full items-center px-4"
        >
            {slides.map((item: any) => (
            <HeroSlideCard
                key={item.id}
                item={item}
                onDelete={onDelete}
            />
            ))}

            <button
            onClick={onClose}
            className="min-w-[280px] h-[400px] border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center gap-4 text-neutral-500 hover:text-white hover:border-white/50 transition-all"
            >
            <Plus size={40} />
            <span className="font-bold">Adicionar Vídeo</span>
            </button>
        </Reorder.Group>
      </div>
    </motion.div>
  );
}

/* =========================
   SLIDE CARD
========================= */
function HeroSlideCard({ item, onDelete }: any) {
  const isDefault = item.id.startsWith("default");

  return (
    <Reorder.Item
      value={item}
      className="relative min-w-[320px] w-[320px] h-[450px] bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl flex flex-col"
    >
      <div className="h-40 bg-black flex items-center justify-center text-neutral-600 border-b border-white/5 relative">
        {item.src && (item.src.includes(".mp4") || item.src.includes(".webm")) ? (
             <video src={item.src} className="w-full h-full object-cover opacity-50" />
        ) : (
             <LayoutGrid size={32} />
        )}
        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold text-white flex items-center gap-1 border border-white/10">
            <GripVertical size={12} /> ARRASTE
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-white font-bold text-lg line-clamp-1">
          {item.title}
        </h3>

        <p className="text-neutral-400 text-xs mt-2 line-clamp-3 leading-relaxed">
          {item.description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/10">
          <button
            disabled={isDefault}
            onClick={() =>
              isDefault
                ? alert("Vídeo protegido")
                : onDelete(item.id)
            }
            className={`w-full py-2.5 text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
              isDefault
                ? "bg-neutral-800 text-neutral-600 cursor-not-allowed"
                : "bg-red-500/10 text-red-500 hover:bg-red-600 hover:text-white"
            }`}
          >
            <Trash2 size={14} />
            {isDefault ? "Vídeo Fixo" : "Remover"}
          </button>
        </div>
      </div>
    </Reorder.Item>
  );
}