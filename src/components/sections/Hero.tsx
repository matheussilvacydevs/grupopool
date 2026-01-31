"use client";

import { Container } from "@/components/layout/Container";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black flex items-center pt-16"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl font-bold leading-tight">
            Tecnologia, engenharia e inovação para empresas que pensam grande
          </h1>

          <p className="mt-6 text-lg text-muted">
            Desenvolvemos soluções digitais sob medida, com foco em
            performance, segurança e escala.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#portfolio"
              className="rounded-md bg-primary px-6 py-3 font-medium text-white hover:opacity-90 transition"
            >
              Ver Portfólio
            </a>

            <a
              href="#contact"
              className="rounded-md border border-white/10 px-6 py-3 text-muted hover:text-foreground transition"
            >
              Entrar em Contato
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
