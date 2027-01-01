import Reveal from "./Reveal";
export default function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="block-section">
      <div className="wrap">
        <Reveal>
          <p className="tag">{label}</p>
          <h2>{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
