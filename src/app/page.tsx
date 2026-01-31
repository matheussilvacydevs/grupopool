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
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
          <Services />
          <SocialProof />
          <Business />
          <Companies />
          <Gallery />
          <TechnicalPortfolio />
          <Contact />
        <Footer />
      </main>
    </>
  );
}

