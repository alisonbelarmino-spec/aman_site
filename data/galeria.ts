export const categorias = ["Jogos", "Treinos", "Festas", "Eventos"] as const;
export const fotos: {
  src: string;
  alt: string;
  categoria: (typeof categorias)[number];
}[] = [];
