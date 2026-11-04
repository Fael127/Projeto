function inicializarInfo() {
    const painel = document.querySelector("#info-dica");
    const titulo = painel ? painel.querySelector(".info-titulo") : null;
    const conteudo = painel ? painel.querySelector(".info-conteudo") : null;
    const fechar = painel ? painel.querySelector(".info-fechar") : null;

    if (painel) {
        painel.classList.remove("visivel");
        painel.setAttribute("aria-hidden", "true");
        painel.style.display = "none";
        painel.style.visibility = "hidden";
        painel.style.left = "-9999px";
        painel.style.top = "-9999px";
    }

    if (!painel || !titulo || !conteudo) {
        return;
    }

    //Calculos das Estatísticas
    const dados = {
        kd: {
            titulo: "Como o K/D é calculado",
            texto: "<p><strong>K/D = eliminações ÷ mortes</strong></p><p>Exemplo: 32 eliminações ÷ 19 mortes = <strong>1,68 K/D</strong>.</p><p>Isso significa que o jogador conseguiu, em média, 1,68 eliminações por morte. Acima de 1,0, o saldo é positivo.</p>"
        },
        "taxa-vitoria": {
            titulo: "Como a taxa de vitória é calculada",
            texto: "<p><strong>Taxa de vitória (%) = (vitórias ÷ partidas jogadas) × 100</strong></p><p>Exemplo: 61 vitórias ÷ 100 partidas jogadas × 100 = <strong>61%</strong>.</p><p>Mostra a porcentagem de partidas vencidas em relação ao total.</p>"
        },
        "tiros-cabeca": {
            titulo: "Como os tiros na cabeça são calculados",
            texto: "<p><strong>% de tiros na cabeça = (tiros na cabeça ÷ eliminações) × 100</strong></p><p>Exemplo: 27 tiros na cabeça ÷ 50 eliminações × 100 = <strong>54%</strong>.</p><p>Indica quantos abates foram feitos com tiro na cabeça.</p>"
        },
        pontuacao: {
            titulo: "Pontuação por vitórias (função de 1º grau)",
            texto: "<p><strong>P(x) = 3x + 10</strong></p><p><strong>Variáveis:</strong> x = número de vitórias; 3 = pontos por vitória; 10 = pontuação base.</p><p>Exemplo: P(4) = 3·4 + 10 = <strong>22 pontos</strong>.</p><p>Fórmula utilizada no JavaScript do protótipo (exemplo demonstrativo).</p>"
        }
    };

    let alvoAtual = null;

    function esconder() {
        painel.classList.remove("visivel");
        painel.setAttribute("aria-hidden", "true");
        painel.style.display = "none";
        painel.style.visibility = "hidden";
        painel.style.left = "-9999px";
        painel.style.top = "-9999px";
        alvoAtual = null;
    }

    function mostrar(botao) {
        const tipo = botao.getAttribute("data-indicador");
        const info = dados[tipo];

        if (!info) {
            return;
        }

        
        titulo.textContent = info.titulo;
        conteudo.innerHTML = info.texto;

        // Tamanho do Painel
        painel.style.display = "block";
        painel.classList.add("visivel");
        painel.setAttribute("aria-hidden", "false");
        alvoAtual = botao;

        painel.style.visibility = "hidden";
        painel.style.left = "0px";
        painel.style.top = "0px";

        const botaoRect = botao.getBoundingClientRect();
        const painelRect = painel.getBoundingClientRect();

        let posicaoEsquerda = botaoRect.right + 8;
        let posicaoTopo = botaoRect.top;

        // Ajusta se sair da tela pela direita
        if (posicaoEsquerda + painelRect.width > window.innerWidth - 8) {
            posicaoEsquerda = botaoRect.left - painelRect.width - 8;
        }
        // Mesma coisa de cima só que para esquerda
        if (posicaoEsquerda < 8) {
            posicaoEsquerda = botaoRect.right + 8;
            if (posicaoEsquerda + painelRect.width > window.innerWidth - 8) {
                posicaoEsquerda = 8;
            }
        }

        // Ajusta para baixo
        if (posicaoTopo + painelRect.height > window.innerHeight - 8) {
            posicaoTopo = window.innerHeight - painelRect.height - 8;
        }
        // Ajusta para cima
        if (posicaoTopo < 8) {
            posicaoTopo = 8;
        }

        painel.style.left = posicaoEsquerda + "px";
        painel.style.top = posicaoTopo + "px";
        painel.style.visibility = "visible";
    }

    function abrirOuFechar(botao, evento) {
        evento.preventDefault();
        evento.stopPropagation();

        if (alvoAtual === botao && painel.classList.contains("visivel")) {
            esconder();
            return;
        }

        mostrar(botao);
    }

    const botoesInfo = document.querySelectorAll(".botao-info");
    for (let i = 0; i < botoesInfo.length; i++) {
        botoesInfo[i].addEventListener("click", function (evento) {
            abrirOuFechar(this, evento);
        });
    }

    if (fechar) {
        fechar.addEventListener("click", function (evento) {
            evento.stopPropagation();
            esconder();
        });
    }

    function ehCliqueFora(evento) {
        const alvo = evento.target;

        return !painel.contains(alvo) &&
            !alvo.closest(".botao-info");
    }

    document.addEventListener("click", function (evento) {
        if (ehCliqueFora(evento)) {
            esconder();
        }
    });

    document.addEventListener("touchend", function (evento) {
        if (ehCliqueFora(evento)) {
            esconder();
        }
    });

    window.addEventListener("scroll", esconder, { passive: true });
    window.addEventListener("resize", esconder);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarInfo);
} else {
    inicializarInfo();
}
