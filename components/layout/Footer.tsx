import Image from "next/image";
import {
  ArrowUp,
  MapPin,
  Mail,
  MessageCircle,
  Camera,
  ExternalLink,
  Handshake,
} from "lucide-react";
import type { Links } from "./Navbar";
import { site, whats, email, parceiros } from "@/data/site";
export default function Footer({ links }: { links: Links }) {
  const channels = [
    { nome: "Instagram", url: site.instagram, Icon: Camera },
    { nome: "WhatsApp", url: whats, Icon: MessageCircle },
    { nome: site.email, url: email, Icon: Mail },
    { nome: "Contato", url: site.contato, Icon: ExternalLink },
    {
      nome: "Seja um parceiro",
      url: parceiros.length ? "" : site.parceria,
      Icon: Handshake,
    },
    ...site.redes.map((r) => ({ ...r, Icon: ExternalLink })),
  ].filter((r) => r.url);
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="footer-brand" href="#hero">
              <Image src="/logo.png" width={78} height={78} alt="AMAN" />
              Atlética Mata Norte
            </a>
            <p>
              Esporte, integração e representatividade estudantil na UPE Mata
              Norte.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <h2>Navegação</h2>
            {links.map((l) => (
              <a key={l.id} href={"#" + l.id}>
                {l.name}
              </a>
            ))}
          </nav>
          <div>
            <h2>Nosso campus</h2>
            <p>
              <MapPin size={18} />
              {site.local}
            </p>
            {site.mapa && (
              <a href={site.mapa}>
                Ver no mapa <ExternalLink size={15} />
              </a>
            )}
          </div>
          {channels.length > 0 && (
            <div>
              <h2>Canais oficiais</h2>
              {channels.map(({ nome, url, Icon }) => (
                <a key={url + nome} href={url}>
                  <Icon size={18} />
                  {nome}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="rights">
          <span>
            © {new Date().getFullYear()} Atlética Mata Norte. Todos os direitos
            reservados.
          </span>
          <a href="#hero" aria-label="Voltar ao topo">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
