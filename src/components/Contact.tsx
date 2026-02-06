"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// Importações dinâmicas do Three.js para evitar problemas no SSR
const loadThreeJS = async () => {
  if (typeof window === 'undefined') return null;
  
  const THREE = await import('three');
  const { OrbitControls } = await import('three-stdlib').then(m => ({ OrbitControls: m.OrbitControls }));
  
  return { THREE, OrbitControls };
};

export function Contact() {
  const globeRef = useRef<HTMLDivElement>(null);
  const [isGlobeReady, setIsGlobeReady] = useState(false);
  const [globeError, setGlobeError] = useState(false);

  useEffect(() => {
    if (!globeRef.current || typeof window === 'undefined') return;

    let animationFrameId: number;
    let scene: any, camera: any, renderer: any, controls: any, earth: any, clouds: any;

    const initGlobe = async () => {
      try {
        const threeJS = await loadThreeJS();
        if (!threeJS) return;
        
        const { THREE, OrbitControls } = threeJS;

        // Configuração da cena Three.js
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        renderer = new THREE.WebGLRenderer({ 
          alpha: true, 
          antialias: true 
        });

        renderer.setSize(280, 280);
        renderer.setClearColor(0x000000, 0);
        if (globeRef.current) {
          globeRef.current.innerHTML = "";
          globeRef.current.appendChild(renderer.domElement);
        }

        // Controles da órbita
        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableZoom = true;
        controls.zoomSpeed = 0.5;
        controls.enablePan = false;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5;

        // Criar o planeta Terra
        const geometry = new THREE.SphereGeometry(5, 64, 64);
        
        // Textura da Terra - usando uma URL pública confiável
        const textureLoader = new THREE.TextureLoader();
        const earthTexture = textureLoader.load(
          'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
          () => setIsGlobeReady(true),
          undefined,
          () => {
            // Fallback para uma textura mais simples se a primeira falhar
            setGlobeError(true);
            setIsGlobeReady(true);
          }
        );
        
        const earthMaterial = new THREE.MeshPhongMaterial({
          map: earthTexture,
          specular: new THREE.Color(0x333333),
          shininess: 5
        });
        
        earth = new THREE.Mesh(geometry, earthMaterial);
        scene.add(earth);

        // Nuvens (opcional)
        const cloudsGeometry = new THREE.SphereGeometry(5.1, 64, 64);
        const cloudsTexture = textureLoader.load(
          'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png'
        );
        const cloudsMaterial = new THREE.MeshPhongMaterial({
          map: cloudsTexture,
          transparent: true,
          opacity: 0.4
        });
        clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
        scene.add(clouds);

        // Luzes
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 3, 5);
        scene.add(directionalLight);

        // Marcador de Manaus (coordenadas aproximadas)
        const manausMarker = createMarker(THREE, -3.119027, -60.021731, 0xff0000);
        scene.add(manausMarker);

        // Posicionar a câmera
        camera.position.z = 12;

        // Animação
        const animate = () => {
          animationFrameId = requestAnimationFrame(animate);
          controls.update();
          if (clouds) clouds.rotation.y += 0.0005;
          if (earth) earth.rotation.y += 0.001;
          renderer.render(scene, camera);
        };
        
        animate();

        // Responsividade
        const handleResize = () => {
          if (!globeRef.current) return;
          const width = globeRef.current.clientWidth;
          const height = globeRef.current.clientHeight;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };

        window.addEventListener('resize', handleResize);
        handleResize();

      } catch (error) {
        console.error('Erro ao carregar o globo 3D:', error);
        setGlobeError(true);
        setIsGlobeReady(true);
      }
    };

    // Função para criar marcador
    const createMarker = (THREE: any, lat: number, lon: number, color: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      
      const radius = 5.2;
      
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      
      const markerGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const markerMaterial = new THREE.MeshBasicMaterial({ color });
      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      
      marker.position.set(x, y, z);
      
      // Adicionar glow/brilho ao marcador
      const glowGeometry = new THREE.SphereGeometry(0.25, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.3
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      marker.add(glow);
      
      return marker;
    };

    initGlobe();

    return () => {
      window.removeEventListener('resize', () => {});
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <section id="contact" className="relative w-full max-w-[100vw] py-24 md:py-32 border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start relative z-10">
          
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-500 mb-4 block">Fale Conosco</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Vamos construir algo <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300">incrível juntos?</span></h2>
            <p className="text-lg mb-12 leading-relaxed">Estamos prontos para entender o seu desafio. Entre em contato para projetos de engenharia, infraestrutura ou soluções personalizadas.</p>

            <div className="space-y-8">
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-500 flex items-center justify-center group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Ligue para nós</h4>
                  <p className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">(92) 3659-2267</p>
                  <span className="text-xs mt-1 block">Seg-Sex, 08h às 18h</span>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-500 flex items-center justify-center group-hover:bg-purple-600 dark:group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Envie um e-mail</h4>
                  <p className="group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">pool@poolengenharia.com</p>
                  <span className="text-xs mt-1 block">Respondemos em até 24h</span>
                </div>
              </div>
              
              {/* Bloco com Planeta Terra 3D */}
              <div className="flex items-start gap-5 group">
                <div className="relative w-24 h-24 shrink-0">
                  <div 
                    ref={globeRef}
                    className={`w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 border-2 border-blue-200 dark:border-blue-900/30 transition-all duration-500 ${isGlobeReady ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                  />
                  {!isGlobeReady && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  {globeError && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800 p-2">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 flex items-center justify-center mb-2">
                        <MapPin className="text-white" size={24} />
                      </div>
                      <span className="text-xs text-center font-medium">Manaus, AM</span>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold text-lg flex items-center gap-2">
                    <MapPin className="text-emerald-600 dark:text-emerald-500" size={20} />
                    Visite nossa sede
                  </h4>
                  <p className="leading-relaxed max-w-xs mt-2">
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">Manaus - AM, Brasil</span>
                    <br />
                    Av. Torquato Tapajós
                    <br />
                    Atuação em toda a Região Norte.
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-600 dark:text-gray-400">Localização marcada no mapa</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* --- FORMULÁRIO --- */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-black/[0.03] dark:bg-white/[0.02] border border-black/5 dark:border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-black/5 dark:border-white/5">
              <MessageSquare className="text-blue-600 dark:text-blue-500" />
              <h3 className="text-xl font-bold">Envie uma mensagem</h3>
            </div>

            <form className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider ml-1">Nome</label>
                  <input type="text" placeholder="Seu nome" className="w-full bg-white dark:bg-neutral-900/50 border border-black/10 dark:border-white/10 rounded-xl p-4 focus:border-blue-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider ml-1">Telefone</label>
                  <input type="tel" placeholder="(92) 99999-9999" className="w-full bg-white dark:bg-neutral-900/50 border border-black/10 dark:border-white/10 rounded-xl p-4 focus:border-blue-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider ml-1">E-mail Corporativo</label>
                <input type="email" placeholder="voce@suaempresa.com" className="w-full bg-white dark:bg-neutral-900/50 border border-black/10 dark:border-white/10 rounded-xl p-4 focus:border-blue-500 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider ml-1">Mensagem</label>
                <textarea placeholder="Descreva brevemente sua necessidade..." rows={4} className="w-full bg-white dark:bg-neutral-900/50 border border-black/10 dark:border-white/10 rounded-xl p-4 focus:border-blue-500 transition-all resize-none" />
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 group">
                Enviar Mensagem <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}

