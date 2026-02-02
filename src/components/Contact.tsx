"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export function Contact() {
  return (
    <section 
      id="contact" 
      className="relative w-full max-w-[100vw] py-24 md:py-32 bg-neutral-950 border-t border-white/5 overflow-hidden"
    >
      
      {/* Background Glow (Azul no canto inferior esquerdo) */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start relative z-10">
          
          {/* --- COLUNA 1: INFORMAÇÕES DE CONTATO --- */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-bold uppercase tracking-widest text-blue-500 mb-4 block">
              Fale Conosco
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Vamos construir algo <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                incrível juntos?
              </span>
            </h2>
            
            <p className="text-neutral-400 text-lg mb-12 leading-relaxed">
              Estamos prontos para entender o seu desafio. Entre em contato para 
              projetos de engenharia, infraestrutura ou soluções personalizadas.
            </p>

            {/* Lista de Contatos */}
            <div className="space-y-8">
              {/* Item: Telefone */}
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Ligue para nós</h4>
                  <p className="text-neutral-400 group-hover:text-blue-400 transition-colors">(92) 3659-2267</p>
                  <span className="text-xs text-neutral-600 mt-1 block">Seg-Sex, 08h às 18h</span>
                </div>
              </div>

              {/* Item: Email */}
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Envie um e-mail</h4>
                  <p className="text-neutral-400 group-hover:text-purple-400 transition-colors">pool@poolengenharia.com</p>
                  <span className="text-xs text-neutral-600 mt-1 block">Respondemos em até 24h</span>
                </div>
              </div>

              {/* Item: Localização */}
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Visite nossa sede</h4>
                  <p className="text-neutral-400 leading-relaxed max-w-xs">
                    Av. Torquato Tapajós, Manaus - AM<br />
                    Atuação em toda a Região Norte.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- COLUNA 2: FORMULÁRIO --- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/[0.02] border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
              <MessageSquare className="text-blue-500" />
              <h3 className="text-xl font-bold text-white">Envie uma mensagem</h3>
            </div>

            <form className="space-y-5">
              {/* Grid para Nome e Telefone ficarem lado a lado no PC */}
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider ml-1">Nome</label>
                  <input
                    type="text"
                    placeholder="Seu nome completo"
                    className="w-full bg-neutral-900/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider ml-1">Telefone</label>
                  <input
                    type="tel"
                    placeholder="(92) 99999-9999"
                    className="w-full bg-neutral-900/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider ml-1">E-mail Corporativo</label>
                <input
                  type="email"
                  placeholder="voce@suaempresa.com"
                  className="w-full bg-neutral-900/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider ml-1">Mensagem</label>
                <textarea
                  placeholder="Descreva brevemente sua necessidade..."
                  rows={4}
                  className="w-full bg-neutral-900/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-neutral-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-blue-600/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Enviar Mensagem
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}