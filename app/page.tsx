import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Modalidades from "@/components/home/Modalidades";
import Eventos from "@/components/home/Eventos";
import Galeria from "@/components/home/Galeria";
import Diretoria from "@/components/home/Diretoria";
import Loja from "@/components/home/Loja";
import Patrocinadores from "@/components/home/Patrocinadores";
import FazerParte from "@/components/home/FazerParte";
import { modalidades } from "@/data/modalidades";
import { fotos } from "@/data/galeria";
import { diretoria } from "@/data/diretoria";
import { produtos } from "@/data/produtos";
import { parceiros, site, contato } from "@/data/site";
import { Fragment } from "react";
export default function Home() {
  const sections = [
    { id: "hero", name: "Início", view: <Hero /> },
    { id: "sobre", name: "Sobre", view: <About /> },
    {
      id: "modalidades",
      name: "Modalidades",
      view: modalidades.length > 0 && <Modalidades />,
    },
    { id: "eventos", name: "Eventos", view: <Eventos /> },
    { id: "galeria", name: "Galeria", view: fotos.length > 0 && <Galeria /> },
    { id: "loja", name: "Loja", view: produtos.length > 0 && <Loja /> },
    {
      id: "diretoria",
      name: "Diretoria",
      view: diretoria.length > 0 && <Diretoria />,
    },
    {
      id: "parceiros",
      name: "Parceiros",
      view: parceiros.length > 0 && <Patrocinadores />,
    },
    {
      id: "contato",
      name: contato || site.instagram ? "Contato" : "Participe",
      view: <FazerParte />,
    },
  ].filter((s) => s.view);
  const links = sections.map(({ id, name }) => ({ id, name }));
  return (
    <>
      <a className="skip" href="#hero">
        Ir ao conteúdo
      </a>
      <Navbar links={links} />
      <main>
        {sections.map((s) => (
          <Fragment key={s.id}>{s.view}</Fragment>
        ))}
      </main>
      <Footer links={links} />
    </>
  );
}
