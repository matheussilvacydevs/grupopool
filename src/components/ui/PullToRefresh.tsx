"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useMotionValue, useTransform } from "framer-motion";
import { Loader2 } from "lucide-react";

interface PullToRefreshProps {
  children: React.ReactNode;
}

export function PullToRefresh({ children }: PullToRefreshProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const startY = useRef(0);
  const isDragging = useRef(false);
  const pullHeight = useMotionValue(0);
  const controls = useAnimation();

  const rotate = useTransform(pullHeight, [0, 100], [0, 360]);
  const opacity = useTransform(pullHeight, [0, 50], [0, 1]);

  const refresh = async () => {
    setIsRefreshing(true);
    
    // 1. Anima o loading aparecendo
    await controls.start({ height: 60 });

    // 2. Pequeno delay visual para o usuário ver o ícone girando
    setTimeout(() => {
      // 3. O "Hard Refresh" - Força o navegador a recarregar a página
      window.location.reload();
    }, 1000);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (window.scrollY === 0) {
        startY.current = e.touches[0].clientY;
        isDragging.current = true;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      
      const currentY = e.touches[0].clientY;
      const dy = currentY - startY.current;

      // Só aceita se puxar pra baixo estando no topo
      if (dy > 0 && window.scrollY <= 0) {
        // Limita o puxão visual a 200px
        if (dy < 200) {
           pullHeight.set(dy / 2.5);
           // Evita o refresh nativo do Android/Chrome
           if (e.cancelable) e.preventDefault();
        }
      } else {
        isDragging.current = false;
        pullHeight.set(0);
      }
    };

    const handleTouchEnd = () => {
      if (!isDragging.current) return;
      isDragging.current = false;

      const currentHeight = pullHeight.get();
      
      // Se puxou o suficiente (> 60px), ativa o refresh
      if (currentHeight > 60) {
        refresh();
      } else {
        // Se não, volta suave pro lugar
        controls.start({ height: 0 });
        pullHeight.set(0);
      }
    };

    // Adiciona listeners globais para garantir que o toque não se perca
    window.addEventListener("touchend", handleTouchEnd);
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
    };
  }, [controls, pullHeight]);

  return (
    <div ref={containerRef} className="min-h-screen relative">
      
      {/* LOADING INDICATOR (Fixo no topo) */}
      <motion.div
        animate={controls}
        initial={{ height: 0 }}
        className="overflow-hidden w-full bg-black flex justify-center items-end absolute top-0 left-0 right-0 z-50 pointer-events-none"
      >
        <motion.div style={{ rotate, opacity }} className="mb-4">
          <div className="bg-neutral-900 rounded-full p-2 border border-white/10 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
            <Loader2 className={`w-6 h-6 text-blue-500 ${isRefreshing ? "animate-spin" : ""}`} />
          </div>
        </motion.div>
      </motion.div>

      {/* CONTEÚDO (É empurrado para baixo) */}
      <motion.div 
        style={{ y: pullHeight }}
        animate={controls}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {children}
      </motion.div>
    </div>
  );
}