"use client";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { participacao } from "@/data/site";
import Button from "../ui/Button";
export default function MobileMenu({
  children,
}: {
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, show] = useState(false);
  return (
    <>
      <button
        className="hamb"
        aria-label="Abrir menu"
        aria-expanded={shown}
        onClick={() => {
          dialog.current?.showModal();
          show(true);
        }}
      >
        <span />
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => show(false)}
        onClick={(e) => {
          if (e.target === dialog.current || (e.target as Element).closest("a"))
            dialog.current?.close();
        }}
      >
        <div className="panel">
          <button
            aria-label="Fechar menu"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <nav aria-label="Menu móvel">
            {children}
            <Button href="#contato">{participacao}</Button>
          </nav>
        </div>
      </dialog>
    </>
  );
}
