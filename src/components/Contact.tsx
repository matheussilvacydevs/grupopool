"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-black">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h2 className="text-4xl font-bold mb-6">
            Vamos conversar
          </h2>

          <p className="text-muted mb-10">
            Entre em contato para discutir seu projeto ou
            solução personalizada.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Nome"
              className="w-full rounded-md bg-white/5 border border-white/10 p-3 outline-none focus:border-primary"
            />
            <input
              type="email"
              placeholder="E-mail"
              className="w-full rounded-md bg-white/5 border border-white/10 p-3 outline-none focus:border-primary"
            />
            <textarea
              placeholder="Mensagem"
              rows={4}
              className="w-full rounded-md bg-white/5 border border-white/10 p-3 outline-none focus:border-primary"
            />

            <button
              type="submit"
              className="rounded-md bg-primary px-6 py-3 font-medium text-white hover:opacity-90 transition"
            >
              Enviar mensagem
            </button>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}
