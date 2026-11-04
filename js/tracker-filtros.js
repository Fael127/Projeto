
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector(".filtros-card");
    const busca = document.querySelector("#buscaJogador");
    const filtroJogo = document.querySelector("#filtroJogo");
    const filtroRank = document.querySelector("#filtroRank");
    const botaoFiltrar = document.querySelector(".btn-filtro");
    const botaoLimpar = document.querySelector(".btn-filtro-limpar");
    const resultado = document.querySelector("#resultadoFiltros");
    const destaque = document.querySelector("#destaque-jogador");

    if (!formulario || !busca || !filtroJogo || !filtroRank || !destaque || !botaoFiltrar || !botaoLimpar) {
        return;
    }

    function jogoCombina(jogo) {
        return filtroJogo.value === "Todos" || jogo === filtroJogo.value;
    }

    function jogadorCombina(card) {
        const termo = busca.value.trim().toLowerCase();
        const texto = (card.dataset.nome + " " + card.dataset.equipe).toLowerCase();
        const buscaCombina = termo === "" || texto.includes(termo);
        const rankCombina = filtroRank.value === "Todos" || card.dataset.rank === filtroRank.value;

        return buscaCombina && jogoCombina(card.dataset.jogo) && rankCombina;
    }

    function escreverQuantidade(quantidade, singular, plural) {
        return quantidade + " " + (quantidade === 1 ? singular : plural);
    }

    function aplicarFiltros() {
        let jogosVisiveis = 0;
        let jogadoresVisiveis = 0;
        let partidasVisiveis = 0;

        document.querySelectorAll(".game-card").forEach((card) => {
            const visivel = jogoCombina(card.dataset.jogo);
            card.closest(".col-12").classList.toggle("d-none", !visivel);
            if (visivel) {
                jogosVisiveis++;
            }
        });

        const cardDestaque = destaque.querySelector(".perfil-card");
        const destaqueVisivel = cardDestaque ? jogadorCombina(cardDestaque) : false;
        destaque.classList.toggle("d-none", !destaqueVisivel);
        if (destaqueVisivel) {
            jogadoresVisiveis++;
        }

        document.querySelectorAll(".jogador-card").forEach((card) => {
            const visivel = jogadorCombina(card);
            card.closest(".col-12").classList.toggle("d-none", !visivel);
            if (visivel) {
                jogadoresVisiveis++;
            }
        });

        document.querySelectorAll(".tabela-partidas tbody tr").forEach((linha) => {
            const visivel = jogoCombina(linha.dataset.jogo);
            linha.classList.toggle("d-none", !visivel);
            if (visivel) {
                partidasVisiveis++;
            }
        });

        if (resultado) {
            resultado.textContent =
                "Mostrando " +
                escreverQuantidade(jogadoresVisiveis, "jogador", "jogadores") + ", " +
                escreverQuantidade(jogosVisiveis, "jogo", "jogos") + " e " +
                escreverQuantidade(partidasVisiveis, "partida", "partidas") + ".";
        }
    }

    botaoFiltrar.addEventListener("click", aplicarFiltros);

    botaoLimpar.addEventListener("click", () => {
        formulario.reset();
        aplicarFiltros();
        busca.focus();
    });

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        aplicarFiltros();
    });

    aplicarFiltros();
});
