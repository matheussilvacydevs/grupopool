"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MapPin, Zap, Briefcase, TrendingUp, Activity, Globe, Anchor, Settings } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const ICON_MAP: any = { MapPin, Zap, Briefcase, TrendingUp, Activity, Globe, Anchor, Settings };

// Ajustei as cores do STYLE_CYCLE para terem variação Dark/Light se necessário, 
// mas o padrão 500/600 costuma funcionar bem em ambos.
const STYLE_CYCLE = [
  { color: "text-green-600 dark:text-green-400", bg: "bg-green-100 dark:bg-green-500/10" },
  { color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-100 dark:bg-yellow-500/10" },
  { color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-500/10" },
  { color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-500/10" }
];

export default function Business() {
  const { items } = useGlobal();
  const businessItems = items ? items.filter((item) => item.section === "business") : [];

  return (
    <section 
      id="business" 
      className="relative w-full max-w-[100vw] py-20 md:py-32 border-t border-gray-200 dark:border-white/5 overflow-hidden transition-colors duration-500 bg-gray-50/50 dark:bg-transparent"
    >
      {/* Background Blur - Ajustado para ser sutil no claro também */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-[80px] md:blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none z-0" />
      
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* --- COLUNA DA ESQUERDA (TEXTO) --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.6 }} 
            className="pr-4 flex flex-col items-start"
          >
            <div className="mb-6"><AdminEditButton section="business" /></div>
            
            {/* Badge */}
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400 mb-6">
              Sobre o Negócio
            </span>

            {/* Título Principal */}
            <h2 className="text-3xl md:text-5xl font-bold leading-[1.1] text-gray-900 dark:text-white">
              Engenharia, energia e indústria <br className="hidden md:block" />
              <span className="text-gray-400 dark:text-neutral-500">na Amazônia.</span>
            </h2>

            {/* Parágrafos */}
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              <p>
                A <strong className="font-semibold text-gray-900 dark:text-white">POOL ENGENHARIA</strong> nasceu para suprir a demanda crítica de manutenção industrial e redes elétricas.
              </p>
              <p>
                Com atuação concentrada na <strong className="font-semibold text-gray-900 dark:text-white">Região Norte</strong>, expandimos para criar um ecossistema completo.
              </p>
            </div>
          </motion.div>

          {/* --- COLUNA DA DIREITA (CARDS) --- */}
          <div className="relative w-full min-w-0">
            <motion.div 
              initial={{ opacity: 0, y: 40 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6, delay: 0.2 }} 
              className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:pb-0 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0"
            >
              {businessItems.length > 0 ? businessItems.map((item, idx) => {
                  const IconComponent = ICON_MAP[item.iconName || "Briefcase"] || Briefcase;
                  const style = STYLE_CYCLE[idx % STYLE_CYCLE.length];
                  
                  return (
                    <div 
                      key={item.id} 
                      // MUDANÇA PRINCIPAL AQUI:
                      // Light: bg-white + border-gray-200 + shadow-sm (Estilo "Card Limpo")
                      // Dark: bg-white/5 + border-white/5 (Estilo "Glass")
                      className="group relative snap-center shrink-0 w-[280px] sm:w-[320px] lg:w-auto p-6 rounded-2xl 
                                 bg-white dark:bg-white/5 
                                 border border-gray-200 dark:border-white/5 
                                 shadow-sm dark:shadow-none
                                 hover:shadow-md dark:hover:bg-white/10 
                                 hover:border-blue-300 dark:hover:border-white/10
                                 transition-all duration-300 flex flex-col gap-4"
                    >
                      <AdminDeleteButton section="business" id={item.id} className="top-3 right-3" />
                      
                      {/* Ícone com fundo colorido */}
                      <div className={`w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <IconComponent className={`w-6 h-6 ${style.color}`} />
                      </div>
                      
                      {/* Texto do Card */}
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{item.title}</h3>
                        <p className="text-sm mt-2 leading-relaxed text-gray-600 dark:text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                }) : (
                <div className="col-span-2 text-center text-neutral-500">Nenhum destaque cadastrado.</div>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}