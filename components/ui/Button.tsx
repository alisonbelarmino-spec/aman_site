import { ArrowUpRight } from "lucide-react";
export default function Button({
  href,
  children,
  outline = false,
}: {
  href: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return href ? (
    <a className={outline ? "btn outline-btn" : "btn"} href={href}>
      {children}
      <ArrowUpRight size={19} />
    </a>
  ) : null;
}
