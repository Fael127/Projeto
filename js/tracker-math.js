
// Função de primeiro grau 
// P(x) = a*x + b
function pontuacaoPrimeiroGrau(x, a, b) {
    return a * x + b;
}

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#form-pontuacao");

    if (!formulario) {
        return;
    }

    const campoVitorias = document.querySelector("#qtd-vitorias");
    const resultado = document.querySelector("#resultado-pontuacao");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        if (!campoVitorias || !resultado) {
            return;
        }

        const vitorias = Number(campoVitorias.value);

        if (campoVitorias.value === "" || isNaN(vitorias) || vitorias < 0) {
            resultado.textContent = "Informe um número de vitórias válido (0 ou mais).";
            return;
        }

        // Fórmula exata utilizada: P(x) = 3*x + 10
        const pontos = pontuacaoPrimeiroGrau(vitorias, 3, 10);

        resultado.textContent = "P(" + vitorias + ") = 3 · " + vitorias + " + 10 = " + pontos + " pontos";
    });
});
