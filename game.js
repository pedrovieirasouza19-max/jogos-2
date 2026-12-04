// Lista das 6 fases progressivas do jogo Xadrez Lógico
// Cada desafio ensina a avaliar riscos (capturar sem ser pego) ou prever consequências (xeque-mate em 1 lance)
const DESAFIOS = [
  {
    titulo: "Desafio 1: Captura Segura",
    descricao: "Jogue com as Brancas. Capture uma peça preta sem deixar sua Torre ser capturada na próxima jogada!",
    dica: "💡 A Torre anda em linha reta (para cima, para baixo ou para os lados).",
    pecas: [
      { linha: 7, coluna: 4, tipo: "R", cor: "branca" }, // Rei branco (e1)
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },  // Rei preto (e8)
      { linha: 6, coluna: 1, tipo: "T", cor: "branca" }, // Torre branca (b2)
      { linha: 2, coluna: 1, tipo: "b", cor: "preta" },  // Bispo preto protegido (b6)
      { linha: 6, coluna: 6, tipo: "c", cor: "preta" },  // Cavalo preto livre (g2)
      { linha: 1, coluna: 2, tipo: "p", cor: "preta" }   // Peão preto protegendo b6 (c7)
    ],
    // Jogada certa: Torre (6,1) captura o Cavalo livre em (6,6)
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
      { linha: 7, coluna: 6, tipo: "R", cor: "branca" }, // Rei branco (g1)
      { linha: 0, coluna: 6, tipo: "r", cor: "preta" },  // Rei preto (g8)
      { linha: 5, coluna: 2, tipo: "B", cor: "branca" }, // Bispo branco (c3)
      { linha: 2, coluna: 5, tipo: "t", cor: "preta" },  // Torre preta livre (f6)
      { linha: 3, coluna: 0, tipo: "p", cor: "preta" },  // Peão preto protegido (a5)
      { linha: 2, coluna: 1, tipo: "p", cor: "preta" }   // Peão preto protegendo a5 (b6)
    ],
    // Jogada certa: Bispo (5,2) captura a Torre preta em (2,5)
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
      { linha: 7, coluna: 6, tipo: "R", cor: "branca" }, // Rei branco (g1)
      { linha: 0, coluna: 6, tipo: "r", cor: "preta" },  // Rei preto preso pelos próprios peões (g8)
      { linha: 1, coluna: 5, tipo: "p", cor: "preta" },  // Peão preto (f7)
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" },  // Peão preto (g7)
      { linha: 1, coluna: 7, tipo: "p", cor: "preta" },  // Peão preto (h7)
      { linha: 5, coluna: 0, tipo: "T", cor: "branca" }  // Torre branca (a3)
    ],
    // Jogada certa: Torre (5,0) sobe até a última linha (0,0) dando mate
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
      { linha: 7, coluna: 4, tipo: "R", cor: "branca" }, // Rei branco (e1)
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },  // Rei preto (e8)
      { linha: 4, coluna: 4, tipo: "C", cor: "branca" }, // Cavalo branco no centro (e4)
      { linha: 2, coluna: 3, tipo: "d", cor: "preta" },  // Dama preta (d6)
      { linha: 2, coluna: 5, tipo: "t", cor: "preta" },  // Torre preta protegida (f6)
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" }   // Peão preto protegendo f6 (g7)
    ],
    // Jogada certa: Cavalo (4,4) pula em L até a Dama (2,3)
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
      { linha: 2, coluna: 4, tipo: "R", cor: "branca" }, // Rei branco dando suporte (e6)
      { linha: 0, coluna: 4, tipo: "r", cor: "preta" },  // Rei preto na borda (e8)
      { linha: 3, coluna: 1, tipo: "D", cor: "branca" }  // Dama branca (b5)
    ],
    // Jogada certa: Dama (3,1) vai para (1,4) bem na frente do Rei preto, protegida pelo Rei branco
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
      { linha: 7, coluna: 2, tipo: "R", cor: "branca" }, // Rei branco (c1)
      { linha: 0, coluna: 7, tipo: "r", cor: "preta" },  // Rei preto no canto (h8)
      { linha: 1, coluna: 6, tipo: "p", cor: "preta" },  // Peão preto (g7)
      { linha: 4, coluna: 4, tipo: "B", cor: "branca" }, // Bispo branco na diagonal exata de h7 (e4)
      { linha: 3, coluna: 7, tipo: "D", cor: "branca" }  // Dama branca (h5)
    ],
    // Jogada certa: Dama (3,7) sobe para (1,7) dando mate protegida pelo Bispo em (4,4)
    origemCerta: { linha: 3, coluna: 7 },
    destinoCerto: { linha: 1, coluna: 7 },
    explicacaoAcerto: "Sensacional! A Dama entrou ao lado do Rei preto protegida pelo Bispo na diagonal. Xeque-mate!",
    explicacaoErro: "Pense em equipe: avance a Dama pela coluna da direita até encostar no Rei preto, onde o Bispo a protege."
  }
];

// Símbolos visuais (Unicode) para desenhar as peças sem precisar de imagens externas
const SIMBOLOS_PECAS = {
  R: "♔", D: "♕", T: "♖", B: "♗", C: "♘", P: "♙",
  r: "♚", d: "♛", t: "♜", b: "♝", c: "♞", p: "♟"
};

// Patentes que o jogador conquista conforme acerta os desafios
const PATENTES = [
  "Aprendiz",
  "Iniciante Tático",
  "Estrategista",
  "Guardiao do Tabuleiro",
  "Grande Estrategista",
  "Mestre do Tabuleiro",
  "Grão-Mestre Lógico"
];

// Variáveis de estado da partida atual
let indiceDesafio = 0;
let vidas = 3;
let pontos = 0;
let acertos = 0;
let casaSelecionada = null;
let aguardandoProximo = false;
let tempoInicio = Date.now();

// Referências dos elementos da tela
const tabuleiroEl = document.getElementById("tabuleiro");
const badgeRankEl = document.getElementById("badge-rank");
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

// Avisa o portal que a altura do jogo mudou (importante para não cortar a tela)
function notificarAlturaPortal() {
  const alturaAtual = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: alturaAtual }, "*");
}

// Alterna entre tema claro e escuro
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

// Atualiza o cabeçalho (rank, rodada e corações com contador numérico)
function atualizarCabecalho() {
  const patenteAtual = PATENTES[Math.min(acertos, PATENTES.length - 1)];
  badgeRankEl.textContent = "Rank: " + patenteAtual;
  textoRodadaEl.textContent = `${indiceDesafio + 1} / ${DESAFIOS.length}`;

  // Mostra o número de vidas restantes (3 / 3 -> 2 / 3 -> 1 / 3 -> 0 / 3) e os corações
  const vidasAtuais = Math.max(0, vidas);
  const cheios = "❤️".repeat(vidasAtuais);
  const vazios = "🩶".repeat(3 - vidasAtuais);
  textoVidasEl.textContent = `${vidasAtuais} / 3 ${cheios}${vazios}`;
}

// Procura se existe alguma peça em uma casa específica
function buscarPecaNaCasa(linha, coluna) {
  const desafio = DESAFIOS[indiceDesafio];
  return desafio.pecas.find((p) => p.linha === linha && p.coluna === coluna);
}

// Desenha o tabuleiro 8x8 e todas as peças do desafio atual
function desenharTabuleiro() {
  tabuleiroEl.innerHTML = "";
  const desafio = DESAFIOS[indiceDesafio];

  for (let linha = 0; linha < 8; linha++) {
    for (let coluna = 0; coluna < 8; coluna++) {
      const botaoCasa = document.createElement("button");
      botaoCasa.type = "button";
      botaoCasa.classList.add("casa");

      // Alterna a cor das casas como num tabuleiro real
      const ehCasaClara = (linha + coluna) % 2 === 0;
      botaoCasa.classList.add(ehCasaClara ? "casa-clara" : "casa-escura");

      // Marca visualmente se esta casa foi clicada pelo jogador
      if (
        casaSelecionada &&
        casaSelecionada.linha === linha &&
        casaSelecionada.coluna === coluna
      ) {
        botaoCasa.classList.add("casa-selecionada");
      }

      // Coloca o desenho da peça se houver uma nesta posição
      const peca = buscarPecaNaCasa(linha, coluna);
      if (peca) {
        botaoCasa.textContent = SIMBOLOS_PECAS[peca.tipo];
        botaoCasa.classList.add(peca.cor === "branca" ? "peca-branca" : "peca-preta");
        botaoCasa.setAttribute(
          "aria-label",
          `Casa ${linha + 1},${coluna + 1} com peça ${peca.cor}`
        );
      } else {
        botaoCasa.setAttribute("aria-label", `Casa vazia ${linha + 1},${coluna + 1}`);
      }

      botaoCasa.addEventListener("click", () => aoClicarNaCasa(linha, coluna));
      tabuleiroEl.appendChild(botaoCasa);
    }
  }

  notificarAlturaPortal();
}

// Carrega os textos e o tabuleiro da fase atual
function carregarDesafio() {
  casaSelecionada = null;
  aguardandoProximo = false;
  caixaFeedbackEl.classList.add("oculto");
  caixaFeedbackEl.classList.remove("acerto", "erro");
  telaFinalEl.classList.add("oculto");
  imagemCoracaoCinzaEl.classList.add("oculto");
  tabuleiroEl.parentElement.classList.remove("oculto");

  const desafio = DESAFIOS[indiceDesafio];
  tituloDesafioEl.textContent = desafio.titulo;
  descricaoDesafioEl.textContent = desafio.descricao;
  dicaMovimentoEl.textContent = desafio.dica;

  atualizarCabecalho();
  desenharTabuleiro();
}

// Lógica de clique no tabuleiro: 1º clique escolhe a peça branca, 2º clique escolhe o destino
function aoClicarNaCasa(linha, coluna) {
  if (aguardandoProximo || vidas <= 0) return;

  const pecaClicada = buscarPecaNaCasa(linha, coluna);

  // Se o jogador clicou em uma peça branca sua, seleciona ela
  if (pecaClicada && pecaClicada.cor === "branca") {
    casaSelecionada = { linha, coluna };
    desenharTabuleiro();
    return;
  }

  // Se ainda não selecionou nenhuma peça branca, avisa de forma amigável sem tirar vida
  if (!casaSelecionada) {
    mostrarFeedback(
      false,
      "Primeiro clique em uma das suas peças brancas para selecioná-la, e depois clique na casa para onde quer movê-la."
    );
    aguardandoProximo = false;
    btnProximoEl.classList.add("oculto");
    return;
  }

  // Se o jogador clicou na mesma peça já selecionada, apenas desmarca sem gastar vida
  if (casaSelecionada.linha === linha && casaSelecionada.coluna === coluna) {
    casaSelecionada = null;
    desenharTabuleiro();
    return;
  }

  // Verifica se o movimento feito corresponde exatamente à solução lógica da fase
  const desafio = DESAFIOS[indiceDesafio];
  const acertouOrigem =
    casaSelecionada.linha === desafio.origemCerta.linha &&
    casaSelecionada.coluna === desafio.origemCerta.coluna;
  const acertouDestino =
    linha === desafio.destinoCerto.linha &&
    coluna === desafio.destinoCerto.coluna;

  if (acertouOrigem && acertouDestino) {
    // Move visualmente a peça no tabuleiro para o jogador ver o resultado
    const indicePecaCapturada = desafio.pecas.findIndex(
      (p) => p.linha === linha && p.coluna === coluna
    );
    if (indicePecaCapturada !== -1) {
      desafio.pecas.splice(indicePecaCapturada, 1);
    }
    const pecaMovida = buscarPecaNaCasa(casaSelecionada.linha, casaSelecionada.coluna);
    if (pecaMovida) {
      pecaMovida.linha = linha;
      pecaMovida.coluna = coluna;
    }

    acertos += 1;
    pontos += 100;
    casaSelecionada = null;
    aguardandoProximo = true;
    atualizarCabecalho();
    desenharTabuleiro();

    btnProximoEl.classList.remove("oculto");
    btnProximoEl.textContent =
      indiceDesafio + 1 < DESAFIOS.length ? "Próximo Desafio" : "Ver Resultado Final";
    mostrarFeedback(true, desafio.explicacaoAcerto);
  } else {
    // Jogada errada: perde 1 vida (de 3 para 2, de 2 para 1, de 1 para 0) e recebe explicação educativa
    vidas = Math.max(0, vidas - 1);
    casaSelecionada = null;
    atualizarCabecalho();
    desenharTabuleiro();

    if (vidas <= 0) {
      aguardandoProximo = true;
      btnProximoEl.classList.remove("oculto");
      btnProximoEl.textContent = "Ver Resultado Final";
      mostrarFeedback(false, desafio.explicacaoErro + " Você perdeu todas as suas 3 vidas!");
    } else {
      aguardandoProximo = false;
      btnProximoEl.classList.add("oculto");
      const textoRestante = vidas === 1 ? "Resta apenas 1 vida!" : `Restam ${vidas} vidas!`;
      mostrarFeedback(false, `${desafio.explicacaoErro} Você perdeu 1 vida (${textoRestante})`);
    }
  }
}

// Exibe a caixa explicativa logo abaixo do tabuleiro
function mostrarFeedback(ehAcerto, mensagem) {
  caixaFeedbackEl.classList.remove("oculto", "acerto", "erro");
  caixaFeedbackEl.classList.add(ehAcerto ? "acerto" : "erro");
  textoFeedbackEl.textContent = (ehAcerto ? "✅ " : "❌ ") + mensagem;
  notificarAlturaPortal();
}

// Avança para o próximo desafio ou encerra o jogo
btnProximoEl.addEventListener("click", () => {
  if (vidas <= 0 || indiceDesafio + 1 >= DESAFIOS.length) {
    finalizarJogo();
  } else {
    indiceDesafio += 1;
    carregarDesafio();
  }
});

// Mostra o resumo final e envia a pontuação para o portal da escola
function finalizarJogo() {
  tabuleiroEl.parentElement.classList.add("oculto");
  caixaFeedbackEl.classList.add("oculto");
  telaFinalEl.classList.remove("oculto");

  const patenteFinal = PATENTES[Math.min(acertos, PATENTES.length - 1)];
  const maximoPontos = DESAFIOS.length * 100;
  const tempoEmMs = Date.now() - tempoInicio;

  if (vidas > 0) {
    imagemCoracaoCinzaEl.classList.add("oculto");
    tituloFinalEl.textContent = "Parabéns! Você venceu o Xadrez Lógico!";
    resumoFinalEl.textContent =
      "Você analisou os riscos, previu as consequências e completou os desafios do tabuleiro.";
  } else {
    imagemCoracaoCinzaEl.classList.remove("oculto");
    tituloFinalEl.textContent = "Fim de Jogo — Suas vidas acabaram!";
    resumoFinalEl.textContent =
      "No xadrez, cada erro ensina uma nova estratégia. Tente novamente para subir ainda mais de rank!";
  }

  rankFinalEl.textContent = patenteFinal;
  pontosFinalEl.textContent = `${pontos} / ${maximoPontos}`;

  // Contrato obrigatório de finalização com o portal
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoEmMs,
      detail: { jogo: "xadrez-logico" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Reinicia toda a partida do zero
btnReiniciarEl.addEventListener("click", () => {
  // Recarrega a página de forma limpa para restaurar as posições originais das peças
  window.location.reload();
});

// Escuta mensagens enviadas pelo portal (tema e tela cheia)
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    aplicarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

// Inicia o jogo e avisa o portal que está pronto
carregarDesafio();
window.parent.postMessage({ type: "vrgame:ready" }, "*");