import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return (
    <main className="arena missing">
      <div className="wrap">
        <Image
          src="/logo.png"
          alt="Atlética Mata Norte"
          width={90}
          height={90}
        />
        <h1>
          404<span>.</span>
        </h1>
        <p>Esta página não foi encontrada.</p>
        <Link className="btn" href="/">
          <ArrowLeft size={18} />
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
