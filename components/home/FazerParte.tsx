import { site, contato, whats } from "@/data/site";
import { estatuto } from "@/data/estatuto";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import Image from "next/image";
import Share from "../ui/Share";
export default function FazerParte() {
  return (
    <section id="contato" className="block-section join">
      {site.fotoTorcida && (
        <Image src={site.fotoTorcida} alt="" fill sizes="100vw" />
      )}
      <div className="wrap">
        <Reveal>
          <p className="tag">Faça parte da AMAN</p>
          <h2>
            Vista nossas cores.
            <br />
            Faça parte dessa história.
          </h2>
          <p>{estatuto.associacao}</p>
          <p>{estatuto.outrosCampi}</p>
          {site.orientacoes && <p>{site.orientacoes}</p>}
          <div className="actions">
            <Button href={site.formulario}>Quero fazer parte</Button>
            <Button href={contato} outline={!!site.formulario}>
              {contato === whats ? "Falar no WhatsApp" : "Entrar em contato"}
            </Button>
            <Button
              href={site.instagram}
              outline={!!(site.formulario || contato)}
            >
              Acompanhar no Instagram
            </Button>
            {!site.formulario && !contato && !site.instagram && <Share />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
