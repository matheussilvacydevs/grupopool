"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Server, Wifi, Cpu, Shield, CheckCircle2, Database, Globe, Lock, Activity, Settings } from "lucide-react"; 
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const ICON_MAP: any = { Server, Wifi, Cpu, Shield, Database, Globe, Lock, Activity, Settings };
const STYLE_CYCLE = [ { color: "text-cyan-500", bg: "bg-cyan-500/10" }, { color: "text-emerald-500", bg: "bg-emerald-500/10" }, { color: "text-orange-500", bg: "bg-orange-500/10" }, { color: "text-purple-500", bg: "bg-purple-500/10" } ];

export default function TechnicalPortfolio() {
  const { items } = useGlobal();
  const technicalItems = items ? items.filter((item) => item.section === "technical") : [];

  return (
    <section id="portfolio" className="relative w-full max-w-[100vw] py-24 md:py-32 border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/2 pointer-events-none" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 text-center relative z-10 flex flex-col items-center">
          <div className="mb-4"><AdminEditButton section="technical" /></div>
          <span className="text-sm font-bold uppercase tracking-widest text-purple-600 dark:text-purple-500/80 mb-3 block">Capacidade Operacional</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Atuação técnica em <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">Camadas Críticas</span></h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="relative z-10 flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:pb-0 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
          {technicalItems.length > 0 ? technicalItems.map((item, i) => {
              const IconComponent = ICON_MAP[item.iconName || "Server"] || Server;
              const style = STYLE_CYCLE[i % STYLE_CYCLE.length];
              const topicsList = item.category ? item.category.split(',').map(t => t.trim()) : ["Sem tópicos"];
              return (
                <motion.div key={item.id} whileHover={{ y: -5 }} className="group relative snap-center shrink-0 w-[300px] md:w-auto border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:shadow-2xl rounded-2xl p-8 transition-all duration-300">
                  <AdminDeleteButton section="technical" id={item.id} className="top-4 right-4" />
                  <div className="flex items-center gap-4 mb-6"><div className={`p-3 rounded-xl ${style.bg} ${style.color}`}><IconComponent size={28} /></div><h3 className="text-xl font-bold">{item.title}</h3></div>
                  <p className="mb-8 leading-relaxed min-h-[3rem]">{item.description}</p>
                  <ul className="space-y-4">{topicsList.map((t, idx) => (<li key={idx} className="flex items-start gap-3 text-sm"><CheckCircle2 size={18} className={`shrink-0 mt-0.5 ${style.color.replace('text-', 'text-opacity-80 text-')}`} /><span>{t}</span></li>))}</ul>
                </motion.div>
              );
            }) : <div className="col-span-2 text-center text-neutral-500">Portfólio técnico vazio.</div>}
        </motion.div>
      </Container>
    </section>
  );
}