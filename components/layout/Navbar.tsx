"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import MobileMenu from "./MobileMenu";
import { participacao } from "@/data/site";
import Button from "../ui/Button";
export type Links = { id: string; name: string }[];
export default function Navbar({ links }: { links: Links }) {
  const [small, setSmall] = useState(false);
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id));
    function update() {
      setSmall(scrollY > 32);
      const end =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(
        end
          ? "contato"
          : sections
              .filter((s) => s && s.getBoundingClientRect().top <= 110)
              .at(-1)?.id || "hero",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [links]);
  const items = links
    .filter((l) => l.id !== "contato" || l.name === "Contato")
    .map((l) => (
      <a
        key={l.id}
        href={"#" + l.id}
        aria-current={active === l.id ? "location" : undefined}
      >
        {l.name}
      </a>
    ));
  return (
    <header className={small ? "small" : ""}>
      <div className={"wrap bar " + (links.length > 6 ? "many" : "")}>
        <a className="brand" href="#hero">
          <Image
            src="/logo.png"
            alt=""
            width={60}
            height={60}
            loading="eager"
          />
          <span>
            AMAN<small>Atlética Mata Norte</small>
          </span>
        </a>
        <nav aria-label="Principal">{items}</nav>
        <Button href="#contato">{participacao}</Button>
        <MobileMenu>{items}</MobileMenu>
      </div>
    </header>
  );
}
