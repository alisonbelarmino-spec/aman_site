import Image from "next/image";
export default function Photo({ src, alt }: { src?: string; alt: string }) {
  return src ? (
    <div className="photo">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 700px) 95vw, (max-width: 1100px) 46vw, 420px"
      />
    </div>
  ) : null;
}
