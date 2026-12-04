// Lista das 6 fases progressivas do modo Desafios
const DESAFIOS_BASE = [
  {
    titulo: "Desafio 1: Captura Segura",
    descricao: "Jogue com as Brancas. Capture uma peça preta sem deixar sua Torre ser capturada na próxima jogada!",
    dica: "💡 A Torre anda em linha reta (para cima, para baixo ou para os lados).",
    pecas: [
      { linha: 7, coluna: 4, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },
      { linha: 6, coluna: 1, tipo: "T", cor: "branca" },
      { linha: 2, coluna: 1, tipo: "b", cor: "preta" },
      { linha: 6, coluna: 6, tipo: "c", cor: "preta" },
      { linha: 1, coluna: 2, tipo: "p", cor: "preta" }
    ],
    origemCerta: { linha: 6, coluna: 1 },
    destinoCerto: { linha: 6, coluna: 6 },
    explicacaoAcerto: "Excelente! O Cavalo preto estava sem proteção, então você ganhou uma peça com segurança.",
    explicacaoErro: "Cuidado! Se você capturar o Bispo, o Peão preto logo atrás captura sua Torre. Tente capturar a peça que está desprotegida."
  },
  {
    titulo: "Desafio 2: O Ataque Diagonal",
    descricao: "Jogue com as Brancas. Escolha a captura mais vantajosa e segura usando o Bispo!",
    dica: "💡 O Bispo anda apenas nas diagonais da mesma cor.",
    pecas: [
      { linha: 7, coluna: 6, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 6, tipo: "r", cor: "preta" },
      { linha: 5, coluna: 2, tipo: "B", cor: "branca" },
      { linha: 2, coluna: 5, tipo: "t", cor: "preta" },
      { linha: 3, coluna: 0, tipo: "p", cor: "preta" },
      { linha: 2, coluna: 1, tipo: "p", cor: "preta" }
    ],
    origemCerta: { linha: 5, coluna: 2 },
    destinoCerto: { linha: 2, coluna: 5 },
    explicacaoAcerto: "Muito bem! Além de a Torre valer mais pontos que um Peão, ela estava totalmente sem defesa.",
    explicacaoErro: "Atenção ao risco! O peão da esquerda está protegido pelo outro peão. Olhe a outra diagonal do seu Bispo."
  },
  {
    titulo: "Desafio 3: Xeque-Mate no Corredor",
    descricao: "Jogue com as Brancas. Dê xeque-mate no Rei preto em apenas 1 lance!",
    dica: "💡 Xeque-mate acontece quando o Rei é atacado e não tem nenhuma casa segura para fugir.",
    pecas: [
      { linha: 7, coluna: 6, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 6, tipo: "r", cor: "preta" },
      { linha: 1, coluna: 5, tipo: "p", cor: "preta" },
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" },
      { linha: 1, coluna: 7, tipo: "p", cor: "preta" },
      { linha: 5, coluna: 0, tipo: "T", cor: "branca" }
    ],
    origemCerta: { linha: 5, coluna: 0 },
    destinoCerto: { linha: 0, coluna: 0 },
    explicacaoAcerto: "Xeque-mate! Os próprios peões pretos bloquearam a saída do Rei na frente, e sua Torre fechou a última fileira.",
    explicacaoErro: "Quase! Para dar xeque-mate, leve a Torre até a última linha de cima (fileira 8) para atacar o Rei de lado."
  },
  {
    titulo: "Desafio 4: O Salto Inteligente",
    descricao: "Jogue com as Brancas. Use o Cavalo para capturar a Dama preta sem cair em armadilha!",
    dica: "💡 O Cavalo anda em formato de 'L' (duas casas para um lado e uma para o outro) e pode pular peças.",
    pecas: [
      { linha: 7, coluna: 4, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },
      { linha: 4, coluna: 4, tipo: "C", cor: "branca" },
      { linha: 2, coluna: 3, tipo: "d", cor: "preta" },
      { linha: 2, coluna: 5, tipo: "t", cor: "preta" },
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" }
    ],
    origemCerta: { linha: 4, coluna: 4 },
    destinoCerto: { linha: 2, coluna: 3 },
    explicacaoAcerto: "Jogada de mestre! Você capturou a Dama (a peça mais forte) em segurança, enquanto a Torre estava protegida.",
    explicacaoErro: "Opa! A Torre estava defendida pelo Peão preto, ou você não usou o movimento em 'L' para capturar a Dama."
  },
  {
    titulo: "Desafio 5: O Beijo da Dama",
    descricao: "Jogue com as Brancas. Com a ajuda do seu Rei, dê xeque-mate em 1 lance com a Dama!",
    dica: "💡 A Dama anda em todas as direções (reta e diagonal). Se encostar no Rei inimigo protegida, é mate!",
    pecas: [
      { linha: 2, coluna: 4, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },
      { linha: 3, coluna: 1, tipo: "D", cor: "branca" }
    ],
    origemCerta: { linha: 3, coluna: 1 },
    destinoCerto: { linha: 1, coluna: 4 },
    explicacaoAcerto: "Xeque-mate perfeito! O Rei preto não pode capturar sua Dama porque ela está protegida pelo seu Rei.",
    explicacaoErro: "Dica: coloque a Dama bem na frente do Rei preto (uma casa abaixo dele), onde seu Rei branco a protege!"
  },
  {
    titulo: "Desafio 6: Decisão Final de Mestre",
    descricao: "Jogue com as Brancas. Encontre o único lance que dá xeque-mate imediato!",
    dica: "💡 Observe como o Bispo branco controla a diagonal e ajuda a Dama a fechar todas as saídas.",
    pecas: [
      { linha: 7, coluna: 2, tipo: "R", cor: "branca" },
      { linha: 0, coluna: 7, tipo: "r", cor: "preta" },
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" },
      { linha: 4, coluna: 4, tipo: "B", cor: "branca" },
      { linha: 3, coluna: 7, tipo: "D", cor: "branca" }
    ],
    origemCerta: { linha: 3, coluna: 7 },
    destinoCerto: { linha: 1, coluna: 7 },
    explicacaoAcerto: "Sensacional! A Dama entrou ao lado do Rei preto protegida pelo Bispo na diagonal. Xeque-mate!",
    explicacaoErro: "Pense em equipe: avance a Dama pela coluna da direita até encostar no Rei preto, onde o Bispo a protege."
  }
];

// Formação inicial da partida rápida contra o Bot (Mini-Xadrez Tático)
const FORMACAO_INICIAL_BOT = [
  { linha: 0, coluna: 1, tipo: "t", cor: "preta" },
  { linha: 0, coluna: 2, tipo: "b", cor: "preta" },
  { linha: 0, coluna: 3, tipo: "d", cor: "preta" },
  { linha: 0, coluna: 4, tipo: "r", cor: "preta" },
  { linha: 0, coluna: 5, tipo: "c", cor: "preta" },
  { linha: 0, coluna: 6, tipo: "t", cor: "preta" },
  { linha: 1, coluna: 2, tipo: "p", cor: "preta" },
  { linha: 1, coluna: 3, tipo: "p", cor: "preta" },
  { linha: 1, coluna: 4, tipo: "p", cor: "preta" },
  { linha: 1, coluna: 5, tipo: "p", cor: "preta" },

  { linha: 6, coluna: 2, tipo: "P", cor: "branca" },
  { linha: 6, coluna: 3, tipo: "P", cor: "branca" },
  { linha: 6, coluna: 4, tipo: "P", cor: "branca" },
  { linha: 6, coluna: 5, tipo: "P", cor: "branca" },
  { linha: 7, coluna: 1, tipo: "T", cor: "branca" },
  { linha: 7, coluna: 2, tipo: "B", cor: "branca" },
  { linha: 7, coluna: 3, tipo: "D", cor: "branca" },
  { linha: 7, coluna: 4, tipo: "R", cor: "branca" },
  { linha: 7, coluna: 5, tipo: "C", cor: "branca" },
  { linha: 7, coluna: 6, tipo: "T", cor: "branca" }
];

const VALOR_PECAS = {
  p: 10, c: 30, b: 30, t: 50, d: 90, r: 900,
  P: 10, C: 30, B: 30, T: 50, D: 90, R: 900
};

const SIMBOLOS_PECAS = {
  R: "♔", D: "♕", T: "♖", B: "♗", C: "♘", P: "♙",
  r: "♚", d: "♛", t: "♜", b: "♝", c: "♞", p: "♟"
};

const PATENTES = [
  "Aprendiz",
  "Iniciante Tático",
  "Estrategista",
  "Guardião do Tabuleiro",
  "Grande Estrategista",
  "Mestre do Tabuleiro",
  "Grão-Mestre Lógico"
];

// Estado geral
let modoAtual = "desafios"; // "desafios" ou "bot"
let desafios = JSON.parse(JSON.stringify(DESAFIOS_BASE));
let pecasBot = [];
let turnoBot = false;
let partidaBotEncerrada = false;
let pontosBot = 0;

let indiceDesafio = 0;
let vidas = 3;
let pontos = 0;
let acertos = 0;
let casaSelecionada = null;
let movimentosValidosAtual = [];
let aguardandoProximo = false;
let tempoInicio = Date.now();

// Elementos da tela
const tabuleiroEl = document.getElementById("tabuleiro");
const badgeRankEl = document.getElementById("badge-rank");
const boxRodadaEl = document.getElementById("box-rodada");
const boxVidasEl = document.getElementById("box-vidas");
const textoRodadaEl = document.getElementById("texto-rodada");
const textoVidasEl = document.getElementById("texto-vidas");
const tituloDesafioEl = document.getElementById("titulo-desafio");
const descricaoDesafioEl = document.getElementById("descricao-desafio");
const dicaMovimentoEl = document.getElementById("dica-movimento");
const caixaFeedbackEl = document.getElementById("caixa-feedback");
const textoFeedbackEl = document.getElementById("texto-feedback");
const btnProximoEl = document.getElementById("btn-proximo");
const telaFinalEl = document.getElementById("tela-final");
const imagemCoracaoCinzaEl = document.getElementById("imagem-coracao-cinza");
const tituloFinalEl = document.getElementById("titulo-final");
const resumoFinalEl = document.getElementById("resumo-final");
const rankFinalEl = document.getElementById("rank-final");
const pontosFinalEl = document.getElementById("pontos-final");
const btnReiniciarEl = document.getElementById("btn-reiniciar");
const btnTemaEl = document.getElementById("btn-tema");
const btnModoDesafiosEl = document.getElementById("btn-modo-desafios");
const btnModoBotEl = document.getElementById("btn-modo-bot");

function notificarAlturaPortal() {
  const alturaAtual = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaAtual }, "*");
}

function aplicarTema(tema) {
  if (tema === "dark" || tema === "escuro") {
    document.body.classList.remove("tema-claro");
    document.body.classList.add("tema-escuro");
  } else {
    document.body.classList.remove("tema-escuro");
    document.body.classList.add("tema-claro");
  }
}

btnTemaEl.addEventListener("click", () => {
  const estaEscuro = document.body.classList.contains("tema-escuro");
  aplicarTema(estaEscuro ? "claro" : "escuro");
});

// Alternância entre os modos de jogo
btnModoDesafiosEl.addEventListener("click", () => {
  modoAtual = "desafios";
  btnModoDesafiosEl.classList.add("ativo");
  btnModoBotEl.classList.remove("ativo");
  reiniciarModoAtual();
});

btnModoBotEl.addEventListener("click", () => {
  modoAtual = "bot";
  btnModoBotEl.classList.add("ativo");
  btnModoDesafiosEl.classList.remove("ativo");
  reiniciarModoAtual();
});

function reiniciarModoAtual() {
  tempoInicio = Date.now();
  casaSelecionada = null;
  movimentosValidosAtual = [];

  if (modoAtual === "desafios") {
    desafios = JSON.parse(JSON.stringify(DESAFIOS_BASE));
    indiceDesafio = 0;
    vidas = 3;
    pontos = 0;
    acertos = 0;
    boxRodadaEl.classList.remove("oculto");
    boxVidasEl.classList.remove("oculto");
    carregarDesafio();
  } else {
    pecasBot = JSON.parse(JSON.stringify(FORMACAO_INICIAL_BOT));
    turnoBot = false;
    partidaBotEncerrada = false;
    pontosBot = 0;
    boxRodadaEl.classList.add("oculto");
    boxVidasEl.classList.add("oculto");
    iniciarModoBot();
  }
}

function atualizarCabecalho() {
  if (modoAtual === "desafios") {
    const patenteAtual = PATENTES[Math.min(acertos, PATENTES.length - 1)];
    badgeRankEl.textContent = "Rank: " + patenteAtual;
    textoRodadaEl.textContent = `${indiceDesafio + 1} / ${desafios.length}`;

    const vidasAtuais = Math.max(0, vidas);
    const cheios = "❤️".repeat(vidasAtuais);
    const vazios = "🩶".repeat(3 - vidasAtuais);
    textoVidasEl.textContent = `${vidasAtuais} / 3 ${cheios}${vazios}`;
  } else {
    badgeRankEl.textContent = `Pontos vs Bot: ${pontosBot}`;
  }
}

function obterListaPecasAtual() {
  return modoAtual === "desafios" ? desafios[indiceDesafio].pecas : pecasBot;
}

function buscarPecaNaCasa(linha, coluna, lista = obterListaPecasAtual()) {
  return lista.find((p) => p.linha === linha && p.coluna === coluna);
}

// Calcula todos os movimentos válidos de uma peça (usado pelo jogador e pelo Bot)
function calcularMovimentosValidos(peca, listaPecas) {
  const movimentos = [];
  const tipo = peca.tipo.toUpperCase();
  const ehBranca = peca.cor === "branca";

  function dentroDoTabuleiro(l, c) {
    return l >= 0 && l < 8 && c >= 0 && c < 8;
  }

  function adicionarSeLivreOuInimigo(l, c) {
    if (!dentroDoTabuleiro(l, c)) return false;
    const alvo = buscarPecaNaCasa(l, c, listaPecas);
    if (!alvo) {
      movimentos.push({ linha: l, coluna: c });
      return true; // Pode continuar deslizando
    }
    if (alvo.cor !== peca.cor) {
      movimentos.push({ linha: l, coluna: c });
    }
    return false; // Bloqueado por uma peça
  }

  function deslizar(direcoes) {
    for (const [dl, dc] of direcoes) {
      let l = peca.linha + dl;
      let c = peca.coluna + dc;
      while (adicionarSeLivreOuInimigo(l, c)) {
        l += dl;
        c += dc;
      }
    }
  }

  if (tipo === "P") {
    const dir = ehBranca ? -1 : 1;
    const linhaFrente = peca.linha + dir;
    if (dentroDoTabuleiro(linhaFrente, peca.coluna) && !buscarPecaNaCasa(linhaFrente, peca.coluna, listaPecas)) {
      movimentos.push({ linha: linhaFrente, coluna: peca.coluna });
    }
    for (const dc of [-1, 1]) {
      const colDiag = peca.coluna + dc;
      if (dentroDoTabuleiro(linhaFrente, colDiag)) {
        const alvo = buscarPecaNaCasa(linhaFrente, colDiag, listaPecas);
        if (alvo && alvo.cor !== peca.cor) {
          movimentos.push({ linha: linhaFrente, coluna: colDiag });
        }
      }
    }
  } else if (tipo === "T") {
    deslizar([[-1, 0], [1, 0], [0, -1], [0, 1]]);
  } else if (tipo === "B") {
    deslizar([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  } else if (tipo === "D") {
    deslizar([[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]]);
  } else if (tipo === "C") {
    const saltos = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [dl, dc] of saltos) {
      adicionarSeLivreOuInimigo(peca.linha + dl, peca.coluna + dc);
    }
  } else if (tipo === "R") {
    const passos = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (const [dl, dc] of passos) {
      adicionarSeLivreOuInimigo(peca.linha + dl, peca.coluna + dc);
    }
  }

  return movimentos;
}

function desenharTabuleiro() {
  tabuleiroEl.innerHTML = "";

  for (let linha = 0; linha < 8; linha++) {
    for (let coluna = 0; coluna < 8; coluna++) {
      const botaoCasa = document.createElement("button");
      botaoCasa.type = "button";
      botaoCasa.classList.add("casa");

      const ehCasaClara = (linha + coluna) % 2 === 0;
      botaoCasa.classList.add(ehCasaClara ? "casa-clara" : "casa-escura");

      if (
        casaSelecionada &&
        casaSelecionada.linha === linha &&
        casaSelecionada.coluna === coluna
      ) {
        botaoCasa.classList.add("casa-selecionada");
      }

      if (
        modoAtual === "bot" &&
        movimentosValidosAtual.some((m) => m.linha === linha && m.coluna === coluna)
      ) {
        botaoCasa.classList.add("casa-valida");
      }

      const peca = buscarPecaNaCasa(linha, coluna);
      if (peca) {
        botaoCasa.textContent = SIMBOLOS_PECAS[peca.tipo];
        botaoCasa.classList.add(peca.cor === "branca" ? "peca-branca" : "peca-preta");
        botaoCasa.setAttribute("aria-label", `Casa ${linha + 1},${coluna + 1} com peça ${peca.cor}`);
      } else {
        botaoCasa.setAttribute("aria-label", `Casa vazia ${linha + 1},${coluna + 1}`);
      }

      botaoCasa.addEventListener("click", () => aoClicarNaCasa(linha, coluna));
      tabuleiroEl.appendChild(botaoCasa);
    }
  }

  notificarAlturaPortal();
}

// --- MODO 1: 6 DESAFIOS ---
function carregarDesafio() {
  casaSelecionada = null;
  movimentosValidosAtual = [];
  aguardandoProximo = false;
  caixaFeedbackEl.classList.add("oculto");
  caixaFeedbackEl.classList.remove("acerto", "erro");
  telaFinalEl.classList.add("oculto");
  imagemCoracaoCinzaEl.classList.add("oculto");
  tabuleiroEl.parentElement.classList.remove("oculto");

  const desafio = desafios[indiceDesafio];
  tituloDesafioEl.textContent = desafio.titulo;
  descricaoDesafioEl.textContent = desafio.descricao;
  dicaMovimentoEl.textContent = desafio.dica;

  atualizarCabecalho();
  desenharTabuleiro();
}

// --- MODO 2: CONTRA O BOT ---
function iniciarModoBot() {
  caixaFeedbackEl.classList.add("oculto");
  telaFinalEl.classList.add("oculto");
  imagemCoracaoCinzaEl.classList.add("oculto");
  tabuleiroEl.parentElement.classList.remove("oculto");

  tituloDesafioEl.textContent = "Duelo Tático: Você vs Bot Lógico";
  descricaoDesafioEl.textContent = "Capture o Rei preto do Bot antes que ele capture o seu Rei branco!";
  dicaMovimentoEl.textContent = "💡 Clique em uma peça branca para ver as bolinhas verdes de onde ela pode andar.";

  atualizarCabecalho();
  desenharTabuleiro();
}

function executarJogadaBot() {
  if (partidaBotEncerrada || modoAtual !== "bot") return;

  const pecasPretas = pecasBot.filter((p) => p.cor === "preta");
  let melhoresJogadas = [];
  let maiorNota = -9999;

  for (const peca of pecasPretas) {
    const destinos = calcularMovimentosValidos(peca, pecasBot);
    for (const dest of destinos) {
      const alvo = buscarPecaNaCasa(dest.linha, dest.coluna, pecasBot);
      // O Bot dá prioridade para capturar peças (especialmente o Rei!) e avançar no tabuleiro
      let nota = alvo ? VALOR_PECAS[alvo.tipo] * 10 : 0;
      nota += dest.linha; // Incentiva avançar
      nota += Math.random() * 5; // Pequena variação para não repetir sempre a mesma partida

      if (nota > maiorNota) {
        maiorNota = nota;
        mel
        