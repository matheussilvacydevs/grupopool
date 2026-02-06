"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Building2, Network, ShieldCheck, Hammer, Users, Trophy, BarChart, Settings } from "lucide-react"; 
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const ICON_MAP: any = { Building2, Network, ShieldCheck, Hammer, Users, Trophy, BarChart, Settings };
const STYLE_CYCLE = [ { color: "text-blue-500", bg: "bg-blue-500/10" }, { color: "text-purple-500", bg: "bg-purple-500/10" }, { color: "text-green-500", bg: "bg-green-500/10" }, { color: "text-orange-500", bg: "bg-orange-500/10" } ];

export default function SocialProof() {
  const { items } = useGlobal();
  const proofs = items ? items.filter((item) => item.section === "social_proof") : [];

  return (
    <section className="relative w-full max-w-[100vw] py-24 border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16 px-4 flex flex-col items-center">
          <div className="mb-4"><AdminEditButton section="social_proof" /></div>
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-500/80 mb-2 block">Expertise Técnica</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Tecnologia aplicada a <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-400 dark:from-white dark:to-neutral-500">ambientes reais</span></h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
          {proofs.length > 0 ? proofs.map((item, i) => {
              const IconComponent = ICON_MAP[item.iconName || "Building2"] || Building2;
              const style = STYLE_CYCLE[i % STYLE_CYCLE.length];
              return (
                <motion.div key={item.id} whileHover={{ y: -5 }} className="group relative snap-center shrink-0 w-[280px] lg:w-auto bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 hover:bg-black/[0.04] dark:hover:bg-white/[0.04] rounded-2xl p-8 flex flex-col items-start gap-4 transition-all duration-300 cursor-default">
                  <AdminDeleteButton section="social_proof" id={item.id} className="top-3 right-3" />
                  <div className={`p-3 rounded-lg ${style.bg} ${style.color} group-hover:scale-110 transition-transform duration-300`}><IconComponent size={24} /></div>
                  <div><h3 className="font-semibold text-lg mb-2">{item.title}</h3><p className="text-sm leading-relaxed">{item.description}</p></div>
                  <div className={`w-12 h-1 rounded-full mt-auto ${style.bg.replace('/10', '')} opacity-50`} />
                </motion.div>
              );
            }) : <div className="col-span-4 text-center">Sem dados.</div>}
        </motion.div>
      </Container>
    </section>
  );
}