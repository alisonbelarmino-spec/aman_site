// Propostas da seção 8 do projeto de criação, sem turmas ou horários confirmados.
export const confirmadas: boolean = false;
export type Modalidade = {
  nome: string;
  descricao: string;
  foto?: string;
  arte?: string;
  horario?: string;
  local?: string;
  interesse?: string;
};
export const modalidades: Modalidade[] = [
  {
    nome: "Futsal",
    arte: "/images/futsal.svg",
    descricao: "Passe rápido, marcação e decisões em espaços curtos.",
  },
  {
    nome: "Vôlei",
    arte: "/images/volei.svg",
    descricao: "Da recepção ao ataque, cada toque conecta o time.",
  },
  {
    nome: "Basquete",
    arte: "/images/basquete.svg",
    descricao: "Visão de jogo e movimentação para abrir caminho até a cesta.",
  },
  {
    nome: "Handebol",
    arte: "/images/handebol.svg",
    descricao: "Trocas de posição e arremessos em velocidade.",
  },
  {
    nome: "Queimada",
    arte: "/images/queimada.svg",
    descricao: "Desvie dos arremessos e combine passes com o time para acertar os adversários.",
  },
  {
    nome: "E-sports",
    arte: "/images/esports.svg",
    descricao: "Estratégia e comunicação em partidas competitivas online.",
  },
  {
    nome: "Jogos de mesa e RPG",
    arte: "/images/jogos-de-mesa.svg",
    descricao:
      "A proposta inclui partidas de xadrez, dama e dominó, além de RPG de mesa para criar histórias em grupo.",
  },
];
