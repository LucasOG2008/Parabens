import {
  CalendarDays,
  FolderCheck,
  Target,
  Trophy,
  Coffee,
  Star,
  type LucideIcon,
} from "lucide-react";

/* ════════════════════════════════════════════════════════════════════════════
   👉 EDITE AQUI: cada empresa tem sua cor, logo e os dados do funcionário.
      Para gerar uma nova homenagem, troque os campos em "funcionario",
      "estatisticas", "destaques" e "fotos" da empresa desejada.
   ════════════════════════════════════════════════════════════════════════════ */

export type Estatistica = { rotulo: string; valor: string; icone: LucideIcon };
export type Foto = { src: string; legenda?: string };

export type Empresa = {
  id: string;
  /** Nome exibido nos títulos e na assinatura. */
  nome: string;
  /** Cor principal da marca (hex). */
  cor: string;
  /** Cor secundária, usada nos degradês. */
  cor2: string;
  /** Caminho da logo (arquivos ficam em /public/logos). */
  logo: string;

  // ─── Dados do funcionário homenageado (editáveis a cada nova pessoa) ───
  funcionario: {
    nome: string;
    cargo: string;
    dataInicio: string;
    /** Deixe "" para gerar um avatar automático. */
    fotoPerfil: string;
    /** Mensagem personalizada da empresa para o funcionário. */
    mensagem: string;
  };
  estatisticas: Estatistica[];
  destaques: string[];
  /** Fotos do mês. Coloque os arquivos em /public e use "/foto.jpg". */
  fotos: Foto[];
};

export const EMPRESAS: Empresa[] = [
  {
    id: "contacta",
    nome: "Contacta",
    cor: "#9e51ff",
    cor2: "#00b3b3",
    logo: "/logos/contacta.webp",
    funcionario: {
      nome: "Maria Silva",
      cargo: "Analista de Atendimento",
      dataInicio: "24 de maio de 2026",
      fotoPerfil: "",
      mensagem:
        "Que esse primeiro mês seja só o começo de uma jornada cheia de conquistas. Obrigado pela dedicação, energia e por já fazer parte do nosso time!",
    },
    estatisticas: [
      { rotulo: "Dias trabalhados", valor: "22", icone: CalendarDays },
      { rotulo: "Atendimentos realizados", valor: "180", icone: FolderCheck },
      { rotulo: "Metas batidas", valor: "8", icone: Target },
      { rotulo: "Elogios recebidos", valor: "12", icone: Star },
      { rotulo: "Cafés compartilhados", valor: "∞", icone: Coffee },
      { rotulo: "Conquistas", valor: "3", icone: Trophy },
    ],
    destaques: [
      "Superou a meta de satisfação do cliente logo no primeiro mês",
      "Recebeu feedback positivo da liderança",
      "Ajudou um colega de equipe na integração",
    ],
    fotos: [],
  },
  {
    id: "familia",
    nome: "FamíliaLog Express",
    cor: "#0599fb",
    cor2: "#023e8a",
    logo: "/logos/familia.webp",
    funcionario: {
      nome: "Maria Silva",
      cargo: "Auxiliar de Logística",
      dataInicio: "24 de maio de 2026",
      fotoPerfil: "",
      mensagem:
        "Que esse primeiro mês seja só o começo de uma jornada cheia de conquistas. Obrigado pela dedicação, energia e por já fazer parte da nossa família!",
    },
    estatisticas: [
      { rotulo: "Dias trabalhados", valor: "22", icone: CalendarDays },
      { rotulo: "Entregas realizadas", valor: "340", icone: FolderCheck },
      { rotulo: "Metas batidas", valor: "8", icone: Target },
      { rotulo: "Elogios recebidos", valor: "12", icone: Star },
      { rotulo: "Cafés compartilhados", valor: "∞", icone: Coffee },
      { rotulo: "Conquistas", valor: "3", icone: Trophy },
    ],
    destaques: [
      "Zerou os atrasos nas rotas do mês",
      "Recebeu feedback positivo da liderança",
      "Ajudou um colega de equipe na integração",
    ],
    fotos: [],
  },
  {
    id: "jf",
    nome: "JF Consultoria e Gestão",
    cor: "#fd4900",
    cor2: "#ff882f",
    logo: "/logos/jf.svg",
    funcionario: {
      nome: "Maria Silva",
      cargo: "Analista de Projetos",
      dataInicio: "24 de maio de 2026",
      fotoPerfil: "",
      mensagem:
        "Que esse primeiro mês seja só o começo de uma jornada cheia de conquistas. Obrigado pela dedicação, energia e por já fazer parte do nosso time!",
    },
    estatisticas: [
      { rotulo: "Dias trabalhados", valor: "22", icone: CalendarDays },
      { rotulo: "Projetos realizados", valor: "5", icone: FolderCheck },
      { rotulo: "Metas batidas", valor: "8", icone: Target },
      { rotulo: "Elogios recebidos", valor: "12", icone: Star },
      { rotulo: "Cafés compartilhados", valor: "∞", icone: Coffee },
      { rotulo: "Conquistas", valor: "3", icone: Trophy },
    ],
    destaques: [
      "Entregou o primeiro projeto antes do prazo",
      "Recebeu feedback positivo do cliente",
      "Ajudou um colega de equipe na integração",
    ],
    fotos: [],
  },
  {
    id: "better",
    nome: "Better Móveis & Decoração",
    cor: "#ce8447",
    cor2: "#8a5a2b",
    logo: "/logos/better.jpg",
    funcionario: {
      nome: "Maria Silva",
      cargo: "Consultora de Vendas",
      dataInicio: "24 de maio de 2026",
      fotoPerfil: "",
      mensagem:
        "Que esse primeiro mês seja só o começo de uma jornada cheia de conquistas. Obrigado pela dedicação, energia e por já fazer parte do nosso time!",
    },
    estatisticas: [
      { rotulo: "Dias trabalhados", valor: "22", icone: CalendarDays },
      { rotulo: "Vendas fechadas", valor: "27", icone: FolderCheck },
      { rotulo: "Metas batidas", valor: "8", icone: Target },
      { rotulo: "Elogios recebidos", valor: "12", icone: Star },
      { rotulo: "Cafés compartilhados", valor: "∞", icone: Coffee },
      { rotulo: "Conquistas", valor: "3", icone: Trophy },
    ],
    destaques: [
      "Superou a meta de vendas no primeiro mês",
      "Recebeu elogios de clientes na loja",
      "Ajudou um colega de equipe na integração",
    ],
    fotos: [],
  },
  {
    id: "guarulog",
    nome: "Guarulog Express",
    cor: "#fd9f00",
    cor2: "#e05a00",
    logo: "/logos/guarulog.jpeg",
    funcionario: {
      nome: "Maria Silva",
      cargo: "Auxiliar de Logística",
      dataInicio: "24 de maio de 2026",
      fotoPerfil: "",
      mensagem:
        "Que esse primeiro mês seja só o começo de uma jornada cheia de conquistas. Obrigado pela dedicação, energia e por já fazer parte do nosso time!",
    },
    estatisticas: [
      { rotulo: "Dias trabalhados", valor: "22", icone: CalendarDays },
      { rotulo: "Entregas realizadas", valor: "310", icone: FolderCheck },
      { rotulo: "Metas batidas", valor: "8", icone: Target },
      { rotulo: "Elogios recebidos", valor: "12", icone: Star },
      { rotulo: "Cafés compartilhados", valor: "∞", icone: Coffee },
      { rotulo: "Conquistas", valor: "3", icone: Trophy },
    ],
    destaques: [
      "Bateu o recorde de entregas no prazo",
      "Recebeu feedback positivo da liderança",
      "Ajudou um colega de equipe na integração",
    ],
    fotos: [],
  },
];
