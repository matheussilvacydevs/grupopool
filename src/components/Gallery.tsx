"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

const images = [
  { title: "Operação Industrial" },
  { title: "Infraestrutura Elétrica" },
  { title: "Ambientes Técnicos" },
  { title: "Produção e Manutenção" },
  { title: "Energia & Sustentabilidade" },
  { title: "Engenharia Aplicada" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-black py-28 px-6 border-t border-neutral-900"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-4xl"
        >
          <span className="text-sm uppercase tracking-widest text-blue-500">
            Galeria
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
            Ambientes reais de operação
          </h2>

          <p className="mt-6 text-neutral-400 text-lg">
            Atuação prática em ambientes industriais, energéticos e corporativos.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="
                relative
                h-64
                rounded-2xl
                border border-neutral-800
                bg-neutral-900
                overflow-hidden
                flex items-end
                p-6
                hover:border-blue-500
                hover:shadow-xl hover:shadow-blue-500/10
                transition
              "
            >
              <span className="text-white font-medium">
                {item.title}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
