import Image from "next/image";
import { modalidades, confirmadas } from "@/data/modalidades";
import { interesseModalidade, contato, whats } from "@/data/site";
import { Plus, Clock, MapPin } from "lucide-react";
import Button from "../ui/Button";
import Section from "../ui/Section";
export default function Modalidades() {
  return (
    <Section id="modalidades" label="Esporte universitário" title="Modalidades">
      {!confirmadas && (
        <p>
          Estas são as modalidades propostas pela AMAN. A oferta depende do
          interesse dos estudantes e dos espaços e materiais disponíveis no
          campus. Escolha uma para saber mais.
        </p>
      )}
      <div className="sports">
        {modalidades.map((m, i) => (
          <details key={m.nome} name="esportes">
            <summary>
              <Image
                src={m.foto || m.arte || "/dragao-sem-borda.png"}
                alt=""
                fill
                sizes="(max-width:700px) 90vw,(max-width:1023px) 45vw,400px"
                className={m.foto ? "action-photo" : "art"}
              />
              <span aria-hidden="true" className="sport-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{m.nome}</h3>
              <Plus aria-hidden="true" />
            </summary>
            <div className="sport-info">
              <p>{m.descricao}</p>
              {m.horario && (
                <p>
                  <Clock size={18} />
                  {m.horario}
                </p>
              )}
              {m.local && (
                <p>
                  <MapPin size={18} />
                  {m.local}
                </p>
              )}
              <Button href={m.interesse || interesseModalidade(m.nome)}>
                {!m.interesse && whats && contato === whats
                  ? "Falar no WhatsApp"
                  : "Tenho interesse"}
              </Button>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
