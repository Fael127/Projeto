
// Função de primeiro grau: f(x) = ax + b.
function primeiroGrau(x, a, b) {
    return a * x + b;
}

// Função de segundo grau: f(x) = ax² + bx + c.
function segundoGrau(x, a, b, c) {
    return a * x * x + b * x + c;
}

// Senha: 8 caracteres, maiúscula, minúscula e número.
const MIN_SENHA = 8;

// Calcula a força da senha 
export function calcularForcaSenha(senha) {
    if (senha === "") {
        return {
            pontos: 0,
            rotulo: "Digite uma senha",
            faltando: [],
            valida: false,
            temEspecial: false
        };
    }

    // Verifica os caracteres da senha
    let temMinuscula = false;
    let temMaiuscula = false;
    let temNumero = false;
    let temEspecial = false;

    for (const caractere of senha) {

        // Verifica aate a letra Z
        if (caractere >= "a" && caractere <= "z") {
            temMinuscula = true;
        }
        // Verifica letra maiúscula (A até Z)
        else if (caractere >= "A" && caractere <= "Z") {
            temMaiuscula = true;
        }
        // Verifica se é número de 0 até 9
        else if (caractere >= "0" && caractere <= "9") {
            temNumero = true;
        }
        // Qualquer outro caractere é considerado especial
        else if (/[\p{P}\p{S}]/u.test(caractere)) {
            temEspecial = true;
        }
    }

    // Conta quantos tipos diferentes aparecem na senha (de 0 a 4).
    let variedade = 0;

    if (temMinuscula) variedade++;
    if (temMaiuscula) variedade++;
    if (temNumero) variedade++;
    if (temEspecial) variedade++;

    //  quanto maior a senha, maior a pontuação 
    const pontosTamanho = Math.min(60, primeiroGrau(senha.length, 3, 0));

    //  quanto mais tipos de caracteres, maior a pontuação.
    const pontosVariedade = Math.max(0, segundoGrau(variedade, -2.5, 20, 0));

    const pontos = Math.round(Math.min(100, pontosTamanho + pontosVariedade));

    const faltando = [];

    if (senha.length < MIN_SENHA) {
        faltando.push("pelo menos " + MIN_SENHA + " caracteres");
    }

    if (!temMinuscula) {
        faltando.push("uma letra minúscula");
    }

    if (!temMaiuscula) {
        faltando.push("uma letra maiúscula");
    }

    if (!temNumero) {
        faltando.push("um número");
    }

    if (!temEspecial) faltando.push("um caractere especial");
    const valida = faltando.length === 0;
    let rotulo = "Senha fraca";

    if (valida) {
        if (temEspecial && pontos >= 60) {
            rotulo = "Senha forte";
        } else {
            rotulo = "Senha média";
        }
    }

    return {
        pontos: pontos,
        rotulo: rotulo,
        faltando: faltando,
        valida: valida,
        temEspecial: temEspecial
    };
}

