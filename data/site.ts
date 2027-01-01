export const site = {
  dominio: process.env.SITE_URL || "http://localhost:3000",
  // Usar somente o link público de resposta quando as inscrições abrirem.
  formulario: "",
  // Canais indicados na seção 18.1 do projeto de criação da AMAN.
  whatsapp: "5581991233344",
  email: "atleticaupematanorte@gmail.com",
  instagram: "https://www.instagram.com/aaamatanorte/",
  contato: "",
  parceria: "",
  loja: "",
  fotoSobre: "",
  fotoTorcida: "",
  historia:
    "A ideia da AMAN surgiu entre estudantes que queriam aproveitar melhor as quadras do campus e aproximar colegas de diferentes cursos e períodos. A proposta é abrir espaço tanto para quem quer competir quanto para quem só quer jogar com a turma.",
  missao: "",
  valores: "",
  mapa: "",
  orientacoes: "",
  local: "Universidade de Pernambuco — Campus Mata Norte, Nazaré da Mata (PE)",
  redes: [] as { nome: string; url: string }[],
};
export const whats = site.whatsapp ? "https://wa.me/" + site.whatsapp : "";
export const email = site.email ? "mailto:" + site.email : "";
export const contato = site.contato || whats || email;

export function interesseModalidade(nome: string) {
  if (!whats || site.contato) return contato;
  const mensagem = `Olá, AMAN! Tenho interesse em ${nome}. Como posso participar?`;
  return `${whats}?text=${encodeURIComponent(mensagem)}`;
}
export const parceiros: {
  nome: string;
  logo: string;
  url?: string;
  tipo: "Patrocinador" | "Parceiro";
}[] = [];

export const participacao =
  site.formulario || contato || site.instagram ? "Fazer Parte" : "Participar";
