"use client";
import { Share2 } from "lucide-react";
import { useState } from "react";
export default function Share() {
  const [status, setStatus] = useState("");
  async function share() {
    const url = location.origin + "/";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Atlética Mata Norte", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("Link copiado.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("Copie o link para compartilhar: " + url);
    }
  }
  return (
    <div>
      <button type="button" className="btn outline-btn" onClick={share}>
        <Share2 size={18} />
        Compartilhar a AMAN
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
