
document.addEventListener("DOMContentLoaded", () => {

    const tabela = document.querySelector(".tabela-pesquisa table");
    const totalElemento = document.querySelector("#analise-total");
    const mediaElemento = document.querySelector("#analise-media");
    const maiorElemento = document.querySelector("#analise-maior");
    const categoriaElemento = document.querySelector("#analise-categoria");

    if (!tabela) return;

    // Lê a tabela e monta uma matriz de linhas e colunas.
    function lerTabela() {
        const linhas = tabela.querySelectorAll("tbody tr");
        const matriz = [];

        for (let i = 0; i < linhas.length; i++) {
            const celulas = linhas[i].querySelectorAll("td");
            if (celulas.length < 3) {
                continue;
            }
            const linha = [];

            for (let j = 0; j < celulas.length; j++) {
                linha.push(celulas[j].textContent.trim());
            }

            matriz.push(linha);
        }

        return matriz;
    }

    // Calcula o total, a média e o maior percentual.
    function calcularResumo(matriz) {
        const itens = [];
        let total = 0;
        let maior = 0;
        let maiorCategoria = "";
        let i = 0;

        while (i < matriz.length) {
            const valorTexto = matriz[i][2].replace("%", "");
            const valor = parseFloat(valorTexto.replace(",", "."));

            if (!isNaN(valor)) {
                itens.push({
                    categoria: matriz[i][0],
                    valor: valor
                });
                total += valor;

                if (valor > maior) {
                    maior = valor;
                    maiorCategoria = matriz[i][0];
                }
            }

            i++;
        }

        if (itens.length === 0) {
            return {
                total: 0,
                media: 0,
                maior: 0,
                maiorCategoria: ""
            };
        }

        const media = total / itens.length;

        return {
            total: total,
            media: media,
            maior: maior,
            maiorCategoria: maiorCategoria,
            itens: itens
        };
    }

    function atualizarAnalise() {
        const matriz = lerTabela();
        const resumo = calcularResumo(matriz);

        if (totalElemento) {
            if (!isNaN(resumo.total)) {
                totalElemento.textContent = resumo.total + "%";
            } else {
                totalElemento.textContent = "-";
            }
        }

        if (mediaElemento) {
            if (!isNaN(resumo.media)) {
                mediaElemento.textContent = resumo.media.toFixed(1).replace(".", ",") + "%";
            } else {
                mediaElemento.textContent = "-";
            }
        }

        if (maiorElemento) {
            if (!isNaN(resumo.maior)) {
                maiorElemento.textContent = resumo.maior + "%";
            } else {
                maiorElemento.textContent = "-";
            }
        }

        if (categoriaElemento) {
            if (resumo.maiorCategoria) {
                categoriaElemento.textContent = "Categoria com maior percentual: " + resumo.maiorCategoria + ".";
            } else {
                categoriaElemento.textContent = "";
            }
        }
    }

    atualizarAnalise();
});
