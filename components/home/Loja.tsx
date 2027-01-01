import { produtos } from "@/data/produtos";
import { whats, site } from "@/data/site";
import Section from "../ui/Section";
import Button from "../ui/Button";
import Photo from "../ui/Photo";
export default function Loja() {
  return (
    <Section id="loja" label="Vista nossas cores" title="Loja da Atlética">
      <div className="grid-list">
        {produtos.map((p) => (
          <article key={p.nome}>
            <Photo src={p.foto} alt={p.nome} />
            <h3>{p.nome}</h3>
            <p>
              {p.preco?.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
            <p>{p.tamanhos?.join(" • ")}</p>
            {p.disponivel ? (
              <>
                <p>Disponível</p>
                <Button
                  href={
                    p.url ||
                    site.loja ||
                    (whats &&
                      whats +
                        "?text=" +
                        encodeURIComponent("Tenho interesse em " + p.nome))
                  }
                >
                  Comprar
                </Button>
              </>
            ) : (
              <p>Esgotado</p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
