"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const companies = [
  {
    name: "Pool Engenharia",
    logo: "/logos/pool-engenharia.png",
    desc: "Atua na manutenção de equipamentos industriais, caldeiras, turbinas e na implantação de redes elétricas de alta e baixa tensão e subestações.",
  },
  {
    name: "Solar Energy da Amazônia",
    logo: "/logos/solar-energy-amazon.png",
    desc: "Produz e implanta sistemas de energia solar, promovendo sustentabilidade e redução do uso de combustíveis fósseis.",
  },
  {
    name: "Pool Construções",
    logo: "/logos/pool-construcoes.png",
    desc: "Atua na engenharia civil, desde o projeto até a execução de obras de médio e grande porte.",
  },
  {
    name: "Amazontrafos",
    logo: "/logos/amazon-trafos.png",
    desc: "Produz e restaura transformadores, atendendo o mercado de energia elétrica e demandas internas do grupo.",
  },
  {
    name: "Pool Elétrica",
    logo: "/logos/pool-eletrica.png",
    desc: "Fornece materiais elétricos para Manaus, interior do Amazonas e toda a região Norte.",
  },
  {
    name: "Tropical Escadas",
    logo: "/logos/tropical-cabos.png",
    desc: "Produz escadas de fibra de vidro leves, duráveis, anticorrosivas e não condutoras de eletricidade.",
  },
];

export default function Companies() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="companies"
      className="bg-black py-28 px-6 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Empresas do Grupo Pool
          </h2>
          <p className="text-neutral-400 max-w-3xl mx-auto">
            Um ecossistema empresarial atuando em engenharia, energia,
            infraestrutura e indústria na região amazônica.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10">
          {companies.map((company, i) => (
            <div
              key={i}
              className="relative cursor-pointer lg:cursor-default"
              onMouseEnter={() => {
                if (window.innerWidth >= 1024) setActive(i);
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 1024) setActive(null);
              }}
              onClick={() => {
                if (window.innerWidth < 1024)
                  setActive(active === i ? null : i);
              }}
            >
              {/* CARD */}
              <motion.div
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.25 }}
                className="
                  flex items-center justify-center
                  rounded-xl
                  border border-neutral-800
                  bg-neutral-950
                  p-6
                  hover:border-blue-500
                  hover:shadow-xl hover:shadow-blue-500/10
                  transition
                  h-40  /* altura fixa para todos os cards */
                "
              >
                <div className="w-full h-full flex items-center justify-center">
                  <Image
                    src={company.logo}
                    alt={company.name}
                    width={160}
                    height={80}
                    className="object-contain max-h-full"
                  />
                </div>
              </motion.div>

              {/* DESCRIÇÃO */}
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.25 }}
                    className="
                      fixed inset-0 z-40
                      flex items-center justify-center
                      px-6
                      lg:absolute lg:inset-auto
                      lg:left-1/2 lg:-translate-x-1/2
                      lg:top-full lg:mt-5
                    "
                    onClick={() => setActive(null)}
                  >
                    {/* BACKDROP MOBILE */}
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm lg:hidden" />

                    {/* BOX */}
                    <div
                      className="
                        relative
                        w-full max-w-sm
                        lg:w-80
                        rounded-2xl
                        border border-neutral-800
                        bg-neutral-950
                        p-6
                        text-sm text-neutral-300
                        shadow-2xl
                      "
                      onClick={(e) => e.stopPropagation()}
                    >
                      <strong className="block text-white mb-3 text-base">
                        {company.name}
                      </strong>
                      <p className="leading-relaxed">{company.desc}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
