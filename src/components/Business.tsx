"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export default function Business() {
  return (
    <section
      id="business"
      className="bg-black py-28 px-6 border-t border-white/5"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <span className="text-sm uppercase tracking-widest text-blue-500">
            Negócios
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white leading-tight">
            Engenharia, energia e indústria
            <br />
            com atuação estratégica na Amazônia
          </h2>

          <div className="mt-10 space-y-6 text-neutral-400 text-lg leading-relaxed">
            <p>
              A <strong className="text-white">POOL ENGENHARIA</strong> foi criada
              para atender a demanda do mercado de serviços de manutenção de
              equipamentos e máquinas industriais, como caldeiras e turbinas,
              além da instalação de redes elétricas.
            </p>

            <p>
              Com atuação concentrada na região Norte, principalmente no estado
              do Amazonas, o Grupo Pool expandiu suas operações e consolidou um
              ecossistema empresarial voltado à infraestrutura, energia,
              indústria e soluções técnicas de alta complexidade.
            </p>

            <p>
              Ao longo dos anos, o grupo estruturou empresas especializadas em
              compósitos, transformadores, energia solar, cabos elétricos,
              escadas técnicas e materiais elétricos, atendendo desde grandes
              centros urbanos até comunidades remotas.
            </p>

            <p>
              Nossa atuação é pautada por <strong className="text-white">
                confiabilidade operacional
              </strong>, responsabilidade socioambiental e desenvolvimento de
              soluções adaptadas à realidade amazônica.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
