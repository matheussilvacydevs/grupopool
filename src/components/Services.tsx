"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Container } from "@/components/layout/Container";

const services = [
  {
    title: "Engenharia de Software",
    description:
      "Sistemas robustos, escaláveis e seguros, desenvolvidos sob medida para o seu negócio.",
  },
  {
    title: "Infraestrutura & Cloud",
    description:
      "Servidores, automação, alta disponibilidade e arquitetura em nuvem.",
  },
  {
    title: "Segurança Digital",
    description:
      "Proteção de dados, hardening, auditorias e soluções de segurança avançadas.",
  },
];

export function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 bg-black">
      <Container>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16"
        >
          Serviços
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const isOpen = active === index;

            return (
              <motion.div
                key={index}
                layout
                onClick={() =>
                  setActive(isOpen ? null : index)
                }
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition"
              >
                <motion.h3
                  layout
                  className="text-xl font-semibold"
                >
                  {service.title}
                </motion.h3>

                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="mt-4 text-muted text-sm leading-relaxed"
                    >
                      {service.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
