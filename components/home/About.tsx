import { Users, Trophy, HeartHandshake, GraduationCap, Plus } from "lucide-react";
import { estatuto } from "@/data/estatuto";
import { site } from "@/data/site";
import Reveal from "../ui/Reveal";
import Photo from "../ui/Photo";
const pillars = [
  [
    Users,
    "Integração estudantil",
    "Aproximamos estudantes de diferentes cursos e períodos em atividades esportivas, culturais e solidárias.",
  ],
  [
    Trophy,
    "Esporte universitário",
    "Queremos formar equipes, incentivar a prática regular de esportes e representar o campus em competições universitárias.",
  ],
  [
    HeartHandshake,
    "Inclusão e representatividade",
    "Valorizamos a diversidade e incentivamos a participação feminina no esporte universitário.",
  ],
  [
    GraduationCap,
    "Formação além da sala",
    "Organizar atividades em conjunto é uma oportunidade de desenvolver liderança, responsabilidade e trabalho em equipe.",
  ],
] as const;
export default function About() {
  return (
    <section id="sobre" className="block-section">
      <div className="wrap split">
        <Reveal>
          <p className="tag">Sobre a AMAN</p>
          <h2>
            Mais que uma Atlética.
            <br />
            <em>Uma comunidade.</em>
          </h2>
          <p>{estatuto.apresentacao}</p>
          {site.historia && <p className="story">{site.historia}</p>}
          <p className="story">{estatuto.identidade}</p>
          {site.missao && (
            <p className="story">
              <strong>Missão</strong> {site.missao}
            </p>
          )}
          {site.valores && (
            <p className="story">
              <strong>Valores</strong> {site.valores}
            </p>
          )}
          <Photo src={site.fotoSobre} alt="Comunidade da AMAN" />
        </Reveal>
        <div className="pillars">
          {pillars.map(([Icon, title, desc], i) => (
            <Reveal key={title} delay={i * 0.05}>
              <div className="pillar">
                <Icon size={29} />
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="wrap">
        <details className="statute">
          <summary>Como funciona a AMAN? <Plus aria-hidden="true" /></summary>
          <div>
            {estatuto.gestao.map(({ titulo, texto }) => (
              <div key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
          <small>Resumo dos artigos 4º a 7º e 11 do Estatuto da AMAN.</small>
        </details>
      </div>
    </section>
  );
}
