import { CalendarDays } from "lucide-react";
import { eventos } from "@/data/eventos";
import Section from "../ui/Section";
import Agenda from "./Agenda";
export default function Eventos() {
  if (!eventos.some((e) => Number.isFinite(Date.parse(e.data))))
    return (
      <section id="eventos" className="agenda-empty">
        <div className="wrap">
          <CalendarDays aria-hidden="true" />
          <h2>Eventos</h2>
          <p>
            <strong>Ainda não há datas confirmadas.</strong> Torneios entre
            cursos, oficinas e campanhas solidárias estão entre as propostas
            da AMAN.
          </p>
        </div>
      </section>
    );
  return (
    <Section id="eventos" label="Agenda AMAN" title="Eventos">
      <Agenda />
    </Section>
  );
}
