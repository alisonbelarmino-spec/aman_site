import Image from "next/image";
import { ArrowDown, ChevronDown } from "lucide-react";
import { participacao } from "@/data/site";
import Button from "../ui/Button";
export default function Hero() {
  return (
    <section id="hero" className="arena">
      <div className="wrap intro">
        <div className="copy">
          <p className="tag">
            UPE <b>•</b> Campus Mata Norte
          </p>
          <h1>
            Atlética
            <br />
            Mata Norte<span>.</span>
          </h1>
          <p className="motto">Nossa força vem da união.</p>
          <p className="lead">
            Esporte, integração e representatividade. Somos a Atlética que
            conecta os estudantes da UPE Mata Norte dentro e fora das quadras.
          </p>
          <div className="actions">
            <Button href="#contato">{participacao}</Button>
            <a className="btn outline-btn" href="#sobre">
              Conheça a AMAN
              <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <div className="dragon">
          <Image
            src="/dragao-sem-borda.png"
            width={500}
            height={500}
            alt="Dragão, mascote da Atlética Mata Norte"
            quality={85}
            preload
            sizes="(max-width: 700px) 74vw, (max-width: 1200px) 44vw, 540px"
          />
        </div>
      </div>
      <a className="down" aria-label="Ir para Sobre" href="#sobre">
        <ChevronDown />
      </a>
    </section>
  );
}
