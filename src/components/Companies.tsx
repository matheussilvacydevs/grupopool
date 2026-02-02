"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { TrendingUp, Building2 } from "lucide-react"; 
import { useGlobal } from "@/context/GlobalContext";
import { AdminEditButton } from "@/components/ui/AdminEditButton";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";

const DEFAULT_COMPANIES = [
  { name: "Pool Engenharia", logo: "/logos/pool-engenharia.png", desc: "Manutenção de turbinas, caldeiras e implantação de redes de alta tensão." },
  { name: "Solar Energy", logo: "/logos/solar-energy-amazon.png", desc: "Sistemas de energia solar sustentável para a região amazônica." },
  { name: "Pool Construções", logo: "/logos/pool-construcoes.png", desc: "Engenharia civil, do projeto à execução de obras de grande porte." },
  { name: "Amazontrafos", logo: "/logos/amazon-trafos.png", desc: "Produção e restauro de transformadores de alta performance." },
  { name: "Pool Elétrica", logo: "/logos/pool-eletrica.png", desc: "Distribuição de materiais elétricos para toda a região Norte." },
  { name: "Tropical Escadas", logo: "/logos/tropical-cabos.png", desc: "Escadas de fibra de vidro: leves, duráveis e não condutoras." },
];

export default function Companies() {
  const { items } = useGlobal();
  
  // Lógica: Se tem itens no banco, usa eles. Se não, usa o Default.
  const dbCompanies = items ? items.filter(i => i.section === "companies") : [];
  const displayCompanies = dbCompanies.length > 0 ? dbCompanies : DEFAULT_COMPANIES.map((c, i) => ({
    id: `static-${i}`, title: c.name, src: c.logo, description: c.desc, isStatic: true
  }));

  return (
    <section id="companies" className="relative w-full max-w-[100vw] bg-neutral-950 py-24 border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 relative z-10 flex flex-col items-center"
        >
          <div className="mb-4"><AdminEditButton section="companies" /></div>
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-500/80 mb-2 block">Ecossistema</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Empresas do Grupo Pool</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">Soluções integradas em engenharia, energia e infraestrutura.</p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="relative z-10 flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {displayCompanies.map((company: any) => (
            <motion.div
              key={company.id}
              whileHover={{ y: -5 }}
              className="group snap-center shrink-0 w-[280px] lg:w-auto bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.04] rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 relative"
            >
              {!company.isStatic && <AdminDeleteButton section="companies" id={company.id} className="top-2 right-2" />}

              <div className="h-24 w-full flex items-center justify-center mb-6 p-2 relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {company.src ? (
                  <Image src={company.src} alt={company.title} width={180} height={80} className="object-contain max-h-full relative z-10 opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-300" />
                ) : (
                  <Building2 size={40} className="text-neutral-600" />
                )}
              </div>
              <h3 className="text-white font-bold text-lg mb-3 group-hover:text-emerald-400 transition-colors">{company.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{company.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="lg:hidden flex justify-center mt-[-10px] opacity-40 animate-pulse"><TrendingUp className="w-5 h-5 text-neutral-500 rotate-90" /></div>
      </Container>
    </section>
  );
}