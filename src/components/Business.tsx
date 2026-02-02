"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { MapPin, Zap, Briefcase, TrendingUp, Activity, Globe, Anchor, Settings } from "lucide-react";
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const ICON_MAP: any = { MapPin, Zap, Briefcase, TrendingUp, Activity, Globe, Anchor, Settings };
const STYLE_CYCLE = [ { color: "text-green-500", bg: "bg-green-500/10" }, { color: "text-yellow-500", bg: "bg-yellow-500/10" }, { color: "text-blue-500", bg: "bg-blue-500/10" }, { color: "text-purple-500", bg: "bg-purple-500/10" } ];

export default function Business() {
  const { items } = useGlobal();
  const businessItems = items ? items.filter((item) => item.section === "business") : [];

  return (
    <section id="business" className="relative w-full max-w-[100vw] bg-neutral-950 py-20 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-600/5 rounded-full blur-[80px] md:blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none z-0" />
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="pr-4 flex flex-col items-start">
            <div className="mb-6"><AdminEditButton section="business" /></div>
            <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold uppercase tracking-widest text-blue-400 mb-6">Sobre o Negócio</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-[1.1]">Engenharia, energia e indústria <br className="hidden md:block" /><span className="text-neutral-500">na Amazônia.</span></h2>
            <div className="mt-8 space-y-6 text-neutral-400 text-lg leading-relaxed">
              <p>A <strong className="text-white font-semibold">POOL ENGENHARIA</strong> nasceu para suprir a demanda crítica de manutenção industrial e redes elétricas.</p>
              <p>Com atuação concentrada na <strong className="text-white">Região Norte</strong>, expandimos para criar um ecossistema completo.</p>
            </div>
          </motion.div>

          <div className="relative w-full min-w-0">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:pb-0 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
              {businessItems.length > 0 ? businessItems.map((item, idx) => {
                  const IconComponent = ICON_MAP[item.iconName || "Briefcase"] || Briefcase;
                  const style = STYLE_CYCLE[idx % STYLE_CYCLE.length];
                  return (
                    <div key={item.id} className="group relative snap-center shrink-0 w-[280px] sm:w-[320px] lg:w-auto p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col gap-4">
                      <AdminDeleteButton section="business" id={item.id} className="top-3 right-3" />
                      <div className={`w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}><IconComponent className={`w-6 h-6 ${style.color}`} /></div>
                      <div><h3 className="text-white font-bold text-lg">{item.title}</h3><p className="text-sm text-neutral-400 mt-2 leading-relaxed">{item.description}</p></div>
                    </div>
                  );
                }) : <div className="col-span-2 text-center text-neutral-500">Nenhum destaque cadastrado.</div>}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}