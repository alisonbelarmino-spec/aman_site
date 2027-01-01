import { parceiros, site, contato } from "@/data/site";
import Section from "../ui/Section";
import Button from "../ui/Button";
import Image from "next/image";
export default function Patrocinadores() {
  return (
    <Section
      id="parceiros"
      label="Ao nosso lado"
      title="Patrocinadores e parceiros"
    >
      <div className="grid-list">
        {parceiros.map((p) => {
          const logo = (
            <Image src={p.logo} width={180} height={90} alt={p.nome} />
          );
          return (
            <article key={p.nome}>
              {p.url ? <a href={p.url}>{logo}</a> : logo}
              <p>{p.tipo}</p>
            </article>
          );
        })}
      </div>
      <Button href={site.parceria || contato}>Seja um parceiro</Button>
    </Section>
  );
}
