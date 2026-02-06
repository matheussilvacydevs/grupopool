"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Code2, Cloud, ShieldCheck, ArrowRight, Zap, Settings, Truck, PenTool } from "lucide-react"; 
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const ICON_MAP: any = { Code2, Cloud, ShieldCheck, Zap, Settings, Truck, PenTool };

export function Services() {
  const { items } = useGlobal();
  const services = items ? items.filter((item) => item.section === "services") : [];

  return (
    <section id="services" className="relative w-full max-w-[100vw] py-24 md:py-32 border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-16 md:mb-24 text-center relative z-10 flex flex-col items-center">
          <div className="mb-4"><AdminEditButton section="services" /></div>
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-500/80 mb-3 block">Nossa Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Soluções Digitais de <br className="hidden md:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">Alta Performance</span></h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="relative z-10 flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
          {services.length > 0 ? services.map((service) => {
            const IconComponent = ICON_MAP[service.iconName || "Settings"] || Settings;
            return (
              <motion.div key={service.id} whileHover={{ y: -8 }} className="group relative snap-center shrink-0 w-[300px] md:w-auto rounded-2xl border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] p-8 hover:bg-black/[0.04] dark:hover:bg-white/[0.04] hover:shadow-2xl transition-all duration-300 flex flex-col">
                <AdminDeleteButton section="services" id={service.id} className="top-4 right-4" />
                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-7 h-7 text-blue-600 dark:text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{service.title}</h3>
                <p className="leading-relaxed text-sm mb-8 flex-grow">{service.description}</p>
                <div className="flex items-center gap-2 text-sm font-medium mt-auto group-hover:text-blue-600 dark:group-hover:text-white transition-colors">Saiba mais <ArrowRight size={16} /></div>
              </motion.div>
            );
          }) : (
            <div className="col-span-3 text-center py-10 border border-dashed border-black/10 dark:border-white/10 rounded-xl"><p>Nenhum serviço cadastrado.</p></div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}