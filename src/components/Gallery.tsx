"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Camera, ArrowRight, Loader2 } from "lucide-react"; 
import { useGlobal } from "@/context/GlobalContext";
import { AdminDeleteButton } from "@/components/ui/AdminDeleteButton";
import { AdminEditButton } from "@/components/ui/AdminEditButton";

export default function Gallery() {
  const { items, isLoading } = useGlobal();
  const galleryItems = items ? items.filter((item) => item.section === "gallery") : [];

  return (
    <section id="gallery" className="relative w-full max-w-[100vw] py-24 border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />
      
      <Container>
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }} 
          className="mb-12 md:mb-20 max-w-4xl px-4 md:px-0 relative"
        >
          <div className="absolute top-0 right-0 md:relative md:mb-4">
            <AdminEditButton section="gallery" />
          </div>
          
          <div className="flex items-center gap-2 mb-4 mt-8 md:mt-0">
            <Camera className="w-5 h-5 text-orange-600 dark:text-orange-500" />
            <span className="text-sm uppercase tracking-widest text-orange-600 dark:text-orange-500 font-bold">
              Galeria
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ambientes reais de operação</h2>
        </motion.div>

        {isLoading ? (
           <div className="flex justify-center items-center h-64 w-full">
             <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
           </div>
        ) : (
           <motion.div 
             initial={{ opacity: 0, y: 40 }} 
             whileInView={{ opacity: 1, y: 0 }} 
             viewport={{ once: true }} 
             transition={{ duration: 0.6, delay: 0.2 }} 
             className="flex overflow-x-auto gap-4 pb-8 snap-x snap-mandatory w-full max-w-full md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0"
           >
            {galleryItems.length > 0 ? galleryItems.map((item) => (
              <motion.div 
                key={item.id} 
                whileHover={{ y: -5 }} 
                className="group relative snap-center shrink-0 w-[300px] h-[400px] md:w-auto md:h-[320px] lg:h-[400px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900 cursor-pointer shadow-lg dark:shadow-none"
              >
                <AdminDeleteButton section="gallery" id={item.id} className="top-3 right-3" />
                
                <div className="absolute inset-0 bg-neutral-200 dark:bg-neutral-800">
                   {item.src ? (
                     <Image 
                       src={item.src} 
                       alt={item.title} 
                       fill 
                       className="object-cover transition-transform duration-700 group-hover:scale-110"
                       unoptimized // <--- A MÁGICA ESTÁ AQUI: Resolve o erro do Cloudinary
                     /> 
                   ) : (
                     <div className="w-full h-full bg-neutral-200 dark:bg-neutral-800" />
                   )}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-bold text-white bg-white/20 backdrop-blur-md rounded-full w-fit translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {item.category || "Geral"}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="h-0 group-hover:h-6 overflow-hidden transition-all duration-300">
                    <span className="text-sm text-neutral-300 flex items-center gap-2 mt-2">
                      Ver detalhes <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full py-16 text-center border border-dashed border-black/10 dark:border-white/10 rounded-2xl bg-black/5 dark:bg-white/5">
                <Camera className="w-12 h-12 mx-auto mb-3 text-neutral-400" />
                <h3 className="font-bold text-lg text-neutral-500">Galeria Vazia</h3>
              </div>
            )}
          </motion.div>
        )}
      </Container>
    </section>
  );
}