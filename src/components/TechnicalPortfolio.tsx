"use client";

import { motion } from "framer-motion";

export default function TechnicalPortfolio() {
  const items = [
    {
      title: "Infraestrutura",
      desc: "Ambientes projetados para operação contínua e escalável.",
      topics: [
        "Servidores físicos e virtualizados",
        "Storage, backup e redundância",
        "Ambientes on-premise e híbridos",
      ],
    },
    {
      title: "Conectividade & Redes",
      desc: "Comunicação estável entre sistemas e unidades.",
      topics: [
        "Redes corporativas e VLANs",
        "VPNs e links dedicados",
        "Monitoramento e HA",
      ],
    },
    {
      title: "Sistemas & Automação",
      desc: "Integração e automação de processos críticos.",
      topics: [
        "Sistemas internos e web",
        "Automação operacional",
        "APIs e integrações",
      ],
    },
    {
      title: "Segurança & Continuidade",
      desc: "Proteção de dados e resiliência operacional.",
      topics: [
        "Firewalls e controle de acesso",
        "Backup e contingência",
        "Hardening e boas práticas",
      ],
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-28 px-6 bg-neutral-950 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Atuação técnica em camadas críticas
          </h2>
          <p className="text-neutral-400 max-w-3xl mx-auto">
            Projetos estruturados com foco em confiabilidade, segurança e
            operação contínua.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-neutral-800 rounded-2xl p-8
                         hover:border-blue-500
                         hover:shadow-xl hover:shadow-blue-500/10
                         transition"
            >
              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-neutral-400 mb-6">{item.desc}</p>
              <ul className="space-y-2 text-neutral-300 text-sm">
                {item.topics.map((t, idx) => (
                  <li key={idx}>• {t}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
