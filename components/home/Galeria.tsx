"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { categorias, fotos } from "@/data/galeria";
import Section from "../ui/Section";
export default function Galeria() {
  const [filter, setFilter] = useState("Todas");
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const list = fotos.filter(
    (f) => filter === "Todas" || filter === f.categoria,
  );
  function move(n: number) {
    setIndex((i) => (i + n + list.length) % list.length);
  }
  return (
    <Section id="galeria" label="Em imagens" title="Galeria">
      {[
        "Todas",
        ...categorias.filter((c) => fotos.some((f) => f.categoria === c)),
      ].map((c) => (
        <button
          key={c}
          aria-pressed={filter === c}
          onClick={() => {
            setIndex(0);
            setFilter(c);
          }}
        >
          {c}
        </button>
      ))}
      <div className="gallery">
        {list.map((f, i) => (
          <button
            key={f.src}
            onClick={() => {
              setIndex(i);
              modal.current?.showModal();
            }}
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              sizes="(max-width:700px) 95vw, 55vw"
            />
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        aria-label="Foto ampliada"
        ref={modal}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = start.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 45) move(Math.sign(d));
        }}
      >
        <button aria-label="Fechar" onClick={() => modal.current?.close()}>
          <X />
        </button>
        <div className="large">
          <Image
            src={list[index].src}
            alt={list[index].alt}
            fill
            sizes="95vw"
          />
        </div>
        <div aria-live="polite">{list[index].alt}</div>
        {list.length > 1 && (
          <>
            <button aria-label="Anterior" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Próxima" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </>
        )}
      </dialog>
    </Section>
  );
}
