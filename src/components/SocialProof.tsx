"use client";

import { motion } from "framer-motion";

export default function SocialProof() {
  const items = [
    "Ambientes corporativos e provedores",
    "Infraestrutura, redes e sistemas",
    "Segurança e alta disponibilidade",
    "Atuação técnica ponta a ponta",
  ];

  return (
    <section className="bg-neutral-950 py-24 px-6 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Tecnologia aplicada a ambientes reais
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto">
            Atuamos em projetos que exigem estabilidade, segurança e performance,
            atendendo empresas, provedores e ambientes críticos de operação.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border border-neutral-800 rounded-xl p-6
                         text-gray-300
                         hover:border-blue-500
                         hover:shadow-xl hover:shadow-blue-500/10
                         transition"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
