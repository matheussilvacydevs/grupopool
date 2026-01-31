import { Container } from "@/components/layout/Container";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-20 px-6">
      <Container>
        <div className="grid md:grid-cols-4 gap-12 text-sm text-neutral-400">
          {/* SOBRE */}
          <div>
            <h4 className="text-white font-semibold mb-4">Grupo Pool</h4>
            <p className="leading-relaxed">
              Engenharia, energia e indústria atuando de forma integrada
              para atender demandas reais com eficiência e responsabilidade.
            </p>
          </div>

          {/* EMPRESAS */}
          <div>
            <h4 className="text-white font-semibold mb-4">Empresas</h4>
            <ul className="space-y-2">
              <li>Pool Engenharia</li>
              <li>Pool Postes de Fibra</li>
              <li>Amazontrafos</li>
              <li>Solar Energy da Amazônia</li>
              <li>Tropical Cabos</li>
              <li>Tropical Escadas</li>
              <li>Pool Elétrica</li>
            </ul>
          </div>

          {/* NAVEGAÇÃO */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Serviços</a></li>
              <li><a href="#companies" className="hover:text-white">Empresas</a></li>
              <li><a href="#gallery" className="hover:text-white">Galeria</a></li>
              <li><a href="#contact" className="hover:text-white">Contato</a></li>
            </ul>
          </div>

          {/* CONTATO */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-2">
              <li>(92) 3659-2267</li>
              <li>pool@poolengenharia.com</li>
              <li className="pt-4 flex gap-4">
                <span className="hover:text-white cursor-pointer">Facebook</span>
                <span className="hover:text-white cursor-pointer">Instagram</span>
                <span className="hover:text-white cursor-pointer">YouTube</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-neutral-800 pt-8 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Grupo Pool — Todos os direitos reservados.
        </div>
      </Container>
    </footer>
  );
}
