import Business from "@/components/Business";
import Companies from "@/components/Companies";
import { Contact } from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/Services";
import SocialProof from "@/components/SocialProof";
import TechnicalPortfolio from "@/components/TechnicalPortfolio";
import { PullToRefresh } from "@/components/ui/PullToRefresh";
import { SecretModal } from "@/components/admin/SecretModal";

// 1. IMPORTANTE: Usamos o GlobalProvider agora (que conecta com o Banco de Dados)
import { GlobalProvider } from "@/context/GlobalContext";

export default function Home() {
  return (
    // 2. O GlobalProvider envolve TUDO para que o Header, Modal e Galeria compartilhem os dados
    <GlobalProvider>
      
      <Header />
      
      {/* O Modal Secreto fica aqui, invisível até você ativar com os 10 cliques */}
      <SecretModal />

      <main>
        <PullToRefresh>
          <Hero />
          <Services />
          <SocialProof />
          <Business />
          <Companies />
          <Gallery />
          <TechnicalPortfolio />
          <Contact />
          <Footer />
        </PullToRefresh>
      </main>
      
    </GlobalProvider>
  );
}