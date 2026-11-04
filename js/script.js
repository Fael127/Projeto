
document.addEventListener("DOMContentLoaded", () => {

    // BUSCA DO PERFIL
    const formulario = document.querySelector("#steam-search-form");

    if (!formulario) return;

    const campo = formulario.querySelector("#steam-profile");

    if (!campo) return;

    // Feedback
    const feedback = document.createElement("p");

    feedback.className = "hg-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;

    formulario.insertAdjacentElement("afterend", feedback);

    // Valida o texto digitado e identifica o tipo de perfil.
    function validarPerfil(valor) {
        const texto = valor.trim();

        if (texto === "") {
            return {
                valido: false,
                mensagem: "Informe uma Steam ID, URL ou nome de perfil."
            };
        }

        // Verifica se é apenas números
        let ehSomenteNumeros = true;
        if (texto.length === 0) {
            ehSomenteNumeros = false;
        }
        for (let i = 0; i < texto.length; i++) {
            const c = texto[i];
            if (c < "0" || c > "9") {
                ehSomenteNumeros = false;
                break;
            }
        }

        // Se for apenas números, precisa ter exatamente 17 dígitos
        if (ehSomenteNumeros) {
            if (texto.length === 17) {
                return {
                    valido: true,
                    tipo: "SteamID64",
                    valor: texto
                };
            } else {
                return {
                    valido: false,
                    mensagem: "Uma SteamID64 deve ter exatamente 17 números."
                };
            }
        }

        // Verifica se é URL da Steam
        const textoMinusculo = texto.toLowerCase();
        if (
            textoMinusculo.indexOf("steamcommunity.com/") !== -1 &&
            (textoMinusculo.indexOf("http://") === 0 || textoMinusculo.indexOf("https://") === 0 || textoMinusculo.indexOf("www.steamcommunity.com/") !== -1 || textoMinusculo.indexOf("steamcommunity.com/") === 0)
        ) {
            // Aceita URL da Steam
            return {
                valido: true,
                tipo: "URL da Steam",
                valor: texto
            };
        }

        // Verifica se é nome de perfil 
        if (texto.length >= 3 && texto.length <= 32) {
            let ehNomeValido = true;
            for (let i = 0; i < texto.length; i++) {
                const c = texto[i];
                const ehLetra = (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
                const ehNumero = (c >= "0" && c <= "9");
                const ehPermitido = c === "_" || c === "." || c === "-";
                if (!ehLetra && !ehNumero && !ehPermitido) {
                    ehNomeValido = false;
                    break;
                }
            }
            if (ehNomeValido) {
                return {
                    valido: true,
                    tipo: "nome de perfil",
                    valor: texto
                };
            }
        }

        return {
            valido: false,
            mensagem: "Use uma SteamID64, uma URL da Steam ou um nome de perfil com 3 a 32 caracteres."
        };
    }

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const resultado = validarPerfil(campo.value);

        feedback.hidden = false;

        if (!resultado.valido) {
            feedback.className = "hg-feedback hg-feedback--error";
            feedback.textContent = resultado.mensagem;
            campo.focus();
            return;
        }

        feedback.className = "hg-feedback hg-feedback--info";
        feedback.textContent =
            `Perfil reconhecido como ${resultado.tipo}: ${resultado.valor}. ` +
            "Consultando estatísticas...";
    });

});
