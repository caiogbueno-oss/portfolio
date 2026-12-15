/* ------------------------------------------------------------------
   DADOS DO PORTFÓLIO: este é o único arquivo que você precisa editar
   para trocar contatos ou adicionar trabalhos.
   ------------------------------------------------------------------ */

const CONTATO = {
  // Só números, com 55 + DDD. Ex.: "5511912345678".
  // Enquanto estiver vazio, o botão de WhatsApp não aparece no site.
  whatsapp: "",
  mensagem: "Olá, Caio! Vi o seu portfólio e quero conversar sobre um projeto."
};

const CATEGORIAS = {
  comercial: "Vídeos comerciais",
  barbearia: "Barbearia",
  odontologia: "Odontologia",
  performance: "Alta performance",
  eventos: "Esporte e eventos",
  redes: "Redes sociais"
};

/* Para cada trabalho com id "exemplo", o site espera:
     videos/exemplo-720.mp4, videos/exemplo-1080.mp4,
     videos/exemplo-previa.mp4 e img/exemplo.webp
   "cortes" são os segundos em que a edição muda de plano (opcional). */
const TRABALHOS = [
  {
    id: "rogers-institucional",
    destaque: true,
    titulo: "Por dentro da Roger’s Barbers",
    cliente: "Roger’s Barbers",
    funcao: "Captação e edição",
    descricao: "Fachada, equipe e atendimento em cortes rápidos, com transições recortadas e a câmera perto do trabalho.",
    categorias: ["comercial", "barbearia", "performance", "redes"],
    duracao: 23.09,
    cortes: [2.3, 3.83, 4.29, 4.8, 5.35, 6.25, 6.99, 7.65, 8.13, 8.59, 10, 10.73, 11.36, 11.9, 12.35, 12.89, 13.77, 14.59, 15.14, 15.72, 16.13, 16.65, 17.46, 18.37, 18.97, 19.43, 19.91],
    alt: "Barbeiro de camiseta preta finaliza o corte de um cliente de cabelo cacheado"
  },
  {
    id: "rogers-comercial",
    destaque: true,
    titulo: "Roger’s Barbers: o comercial",
    cliente: "Roger’s Barbers",
    funcao: "Captação e edição",
    descricao: "Um minuto para apresentar a barbearia: localização, equipe, atendimento e depoimentos de clientes em áudio, com legendas animadas e logo no encerramento.",
    categorias: ["comercial", "barbearia", "performance", "redes"],
    duracao: 58,
    cortes: [4.43, 5.65, 6.67, 9.5, 10.37, 11.72, 12.97, 14.05, 15.38, 17.17, 19.25, 20.65, 22.05, 23.4, 30.63, 35.08, 38.95, 43.35, 46.77, 48.37],
    alt: "Barbeiro de óculos penteia um cliente barbudo diante do letreiro da Roger’s Barbers"
  },
  {
    id: "pinheiro-dezembro",
    titulo: "Pinheiro Odonto + Face: dezembro",
    cliente: "Pinheiro Odonto + Face",
    funcao: "Edição",
    descricao: "Campanha de fim de ano com o dentista em cena, cartelas com a identidade da clínica, imagens de apoio e chamada para agendar avaliação.",
    categorias: ["comercial", "odontologia", "performance", "redes"],
    duracao: 38.93,
    cortes: [2.4, 3.5, 8.7, 10.6, 15.2, 20.97, 22.6, 24.23, 30.7, 36.7],
    alt: "Dentista de camisa preta sentado à mesa diante de uma parede verde"
  },
  {
    id: "luta-ringue",
    titulo: "À beira do ringue",
    cliente: "Evento de luta",
    funcao: "Captação e edição",
    descricao: "Luta amadora gravada junto às cordas: a entrada, os golpes, a conversa com o treinador no intervalo e a volta ao combate.",
    categorias: ["eventos", "redes"],
    duracao: 51.2,
    cortes: [3.03, 11.53, 20.43, 30.73, 34.53, 41.6, 47.43],
    alt: "Lutador de capacete vermelho em ação no ringue, com a torcida ao fundo"
  },
  {
    id: "pinheiro-odonto",
    titulo: "Pinheiro Odonto + Face: convite",
    cliente: "Pinheiro Odonto + Face",
    funcao: "Edição",
    descricao: "Comercial com apresentadora, legendas animadas e imagens de apoio integradas à cena para divulgar a estética facial.",
    categorias: ["comercial", "odontologia", "performance", "redes"],
    duracao: 17.3,
    cortes: [2.17, 3.9, 10.67, 13.73],
    alt: "Apresentadora de camisa rosa sentada diante da parede verde da Pinheiro Odonto + Face"
  },
  {
    id: "rogers-corte",
    titulo: "Do primeiro passe ao resultado",
    cliente: "Roger’s Barbers",
    funcao: "Captação e edição",
    descricao: "Um corte acompanhado do início ao resultado, alternando detalhes fechados e planos do ambiente.",
    categorias: ["barbearia", "redes"],
    duracao: 14.27,
    cortes: [3.22, 3.9, 4.92, 5.38, 6.38, 7.05, 7.8, 8.15, 8.42, 8.75, 9.1, 9.98],
    alt: "Cliente de perfil exibe o degradê finalizado, com o barbeiro ao fundo"
  }
];
