import { diretoria } from "@/data/diretoria";
import Section from "../ui/Section";
import Photo from "../ui/Photo";
export default function Diretoria() {
  return (
    <Section id="diretoria" label="Quem faz a AMAN" title="Diretoria">
      <div className="grid-list">
        {diretoria.map((p) => (
          <article key={p.nome}>
            <Photo src={p.foto} alt={p.nome} />
            <h3>{p.nome}</h3>
            <p>{p.cargo}</p>
            {p.redes?.map((r) => (
              <a key={r.nome} href={r.url}>
                {r.nome}
              </a>
            ))}
          </article>
        ))}
      </div>
    </Section>
  );
}
