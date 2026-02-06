"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { Maximize2, X, GripHorizontal, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Globe3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0); // Controle de rotação
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Coordenadas exatas de Manaus, AM (-3.093141, -60.035157)
  const LOCATION = [-3.093141, -60.035157];

  // Detecta mudança de tema (Claro/Escuro)
  useEffect(() => {
    const checkDarkMode = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let width = 0;
    
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth);
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    // Configuração do Globo
    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3, // Inclinação leve da terra
      dark: isDark ? 1 : 0,
      diffuse: 1.2,
      mapSamples: 16000, // Quantidade de pontos (qualidade)
      mapBrightness: isDark ? 1.2 : 2.5,
      baseColor: isDark ? [0.1, 0.1, 0.3] : [0.9, 0.9, 0.95], // Cor dos oceanos
      markerColor: [0, 0.6, 1], // Cor do pino (Azul ciano)
      glowColor: isDark ? [0.1, 0.1, 0.3] : [0.85, 0.85, 0.9],
      markers: [
        // O Cobe aceita [latitude, longitude]
        { location: [LOCATION[0], LOCATION[1]], size: 0.1 } 
      ],
      onRender: (state) => {
        // Se o usuário não estiver arrastando, gira sozinho devagar
        if (!pointerInteracting.current) {
          phiRef.current += 0.003;
        }
        
        // Aplica a rotação
        state.phi = phiRef.current + pointerInteractionMovement.current;
        
        // Garante que o globo acompanhe o tamanho da div (Zoom)
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    // Animação de entrada suave
    setTimeout(() => {
        if(canvasRef.current) canvasRef.current.style.opacity = '1';
    }, 100);

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [isDark]);

  return (
    <>
      {/* CONTAINER PRINCIPAL */}
      <motion.div 
        layout
        // Se expandido: Tela cheia. Se não: Card pequeno.
        className={`relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
          isExpanded 
            ? "fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0a] flex items-center justify-center" 
            : "w-full h-[300px] md:h-full min-h-[300px] rounded-3xl bg-blue-50/50 dark:bg-white/5 border border-blue-100 dark:border-white/10 group cursor-grab active:cursor-grabbing hover:border-blue-300 dark:hover:border-white/20 hover:shadow-xl"
        }`}
      >
        {/* BOTÃO EXPANDIR / FECHAR */}
        <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="absolute top-4 right-4 z-50 bg-white/80 dark:bg-black/50 p-2.5 rounded-full hover:bg-white dark:hover:bg-black backdrop-blur-md text-neutral-800 dark:text-white border border-black/5 dark:border-white/10 shadow-lg transition-transform active:scale-90"
            title={isExpanded ? "Fechar Zoom" : "Expandir Globo"}
        >
            {isExpanded ? <X size={24} /> : <Maximize2 size={20} />}
        </button>

        {/* DICA VISUAL "ARRASTE" (Só aparece quando pequeno) */}
        {!isExpanded && (
             <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/60 dark:bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-black/5 dark:border-white/5">
                <GripHorizontal size={14} className="text-blue-500" /> 
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-300">Interativo</span>
             </div>
        )}

        {/* LABEL DE MANAUS (Só aparece quando pequeno) */}
        {!isExpanded && (
            <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none">
                <div className="bg-white/80 dark:bg-black/60 backdrop-blur-md p-3 rounded-xl border border-black/5 dark:border-white/5 flex items-center gap-3 shadow-sm">
                    <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                        <MapPin size={18} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-neutral-800 dark:text-white">Sede Manaus</p>
                        <p className="text-[10px] text-neutral-500 font-mono">-3.093, -60.035</p>
                    </div>
                </div>
            </div>
        )}

        {/* CANVAS DO GLOBO (COBE) */}
        <canvas
          ref={canvasRef}
          // 'touch-none' é CRUCIAL para o celular não rolar a página enquanto mexe no globo
          className={`opacity-0 transition-opacity duration-1000 touch-none ${isExpanded ? 'w-[100vmin] h-[100vmin]' : 'w-full h-full object-contain scale-125'}`}
          
          /* LÓGICA DE INTERAÇÃO (MOUSE E TOUCH) */
          onPointerDown={(e) => {
            pointerInteracting.current = e.clientX - pointerInteractionMovement.current;
            document.body.style.cursor = 'grabbing';
          }}
          onPointerUp={() => {
            pointerInteracting.current = null;
            document.body.style.cursor = 'default';
          }}
          onPointerOut={() => {
            pointerInteracting.current = null;
            document.body.style.cursor = 'default';
          }}
          onMouseMove={(e) => {
            if (pointerInteracting.current !== null) {
              const delta = e.clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta * 0.005;
            }
          }}
          onTouchStart={(e) => {
             pointerInteracting.current = e.touches[0].clientX - pointerInteractionMovement.current;
          }}
          onTouchMove={(e) => {
            if (pointerInteracting.current !== null && e.touches[0]) {
              const delta = e.touches[0].clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta * 0.005;
            }
          }}
          onTouchEnd={() => {
            pointerInteracting.current = null;
          }}
        />

        {/* TEXTOS QUANDO ESTÁ EM TELA CHEIA */}
        <AnimatePresence>
            {isExpanded && (
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-10 left-0 right-0 text-center pointer-events-none z-40 px-6"
                >
                    <h3 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white tracking-tighter mb-2">Pool Engenharia</h3>
                    <p className="text-neutral-500 text-lg md:text-xl max-w-2xl mx-auto">
                        Atuando estrategicamente a partir de <span className="text-blue-500 font-semibold">Manaus</span> para toda a região Norte do Brasil.
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}