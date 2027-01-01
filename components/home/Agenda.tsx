"use client";
import { useState, useEffect } from "react";
import { CalendarDays, MapPin } from "lucide-react";
import { eventos, Evento } from "@/data/eventos";
import Photo from "../ui/Photo";
import Button from "../ui/Button";
const dates = eventos
  .filter((e) => Number.isFinite(Date.parse(e.data)))
  .sort((a, b) => Date.parse(a.data) - Date.parse(b.data));
const format = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Recife",
});
function Countdown({ target }: { target: number }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    function tick() {
      setSeconds(Math.max(0, Math.ceil((target - Date.now()) / 1000)));
    }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [target]);
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <div className="countdown" role="timer" aria-label="Tempo até o evento">
      {["dias", "horas", "min", "seg"].map((unit, i) => (
        <span key={unit}>
          <b>{String(values[i]).padStart(2, "0")}</b>
          {unit}
        </span>
      ))}
    </div>
  );
}
export default function Agenda() {
  const [now, setNow] = useState<number>();
  const next = dates.find((e) => now !== undefined && Date.parse(e.data) > now);
  useEffect(() => {
    function update() {
      setNow(Date.now());
    }
    update();
    const timer = next
      ? setTimeout(
          update,
          Math.min(
            86400000,
            Math.max(0, Date.parse(next.data) - Date.now() + 50),
          ),
        )
      : undefined;
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [next]);
  if (now === undefined) return <p>Carregando agenda…</p>;
  const future = dates.filter((e) => Date.parse(e.data) > now);
  const past = dates.filter((e) => Date.parse(e.data) <= now).reverse();
  function item(e: Evento) {
    return (
      <article
        key={e.data + e.nome}
        className={e === next ? "featured" : "event-row"}
      >
        <Photo src={e.foto} alt={"Cartaz de " + e.nome} />
        <div>
          <h4>{e.nome}</h4>
          <time dateTime={e.data}>
            <CalendarDays size={18} />
            {format.format(new Date(e.data))}
          </time>
          <p>
            <MapPin size={18} />
            {e.local}
          </p>
          {next === e && <Countdown target={Date.parse(e.data)} />}
          {future.includes(e) && (
            <Button href={e.inscricao || ""}>Inscrição</Button>
          )}
        </div>
      </article>
    );
  }
  return (
    <>
      {next ? (
        <>
          <h3>Próximo evento</h3>
          {item(next)}
        </>
      ) : (
        <p>Nenhum evento agendado.</p>
      )}
      {future.length > 1 && (
        <>
          <h3>Em seguida</h3>
          {future.slice(1).map(item)}
        </>
      )}
      {past.length > 0 && (
        <>
          <h3>Histórico</h3>
          {past.map(item)}
        </>
      )}
    </>
  );
}
