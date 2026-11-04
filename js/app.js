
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
function calcularForcaSenha(senha) {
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

    for (let i = 0; i < senha.length; i++) {
        const caractere = senha[i];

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
        else {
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

// DOM
const signup = document.querySelector("#dados");

if (signup) {
    signup.setAttribute("novalidate", "");

    const fields = {
        nome: signup.querySelector("#nome"),
        sobrenome: signup.querySelector("#sobrenome"),
        usuario: signup.querySelector("#usuario"),
        senha: signup.querySelector("#senha"),
        email: signup.querySelector("#email"),
        nascimento: signup.querySelector("#datanascimento")
    };

    // Lista 
    const campos = [
        fields.nome,
        fields.sobrenome,
        fields.usuario,
        fields.senha,
        fields.email,
        fields.nascimento
    ];
    const dica = signup.querySelector("#senhaAjuda");
    const dicaOriginal = dica ? dica.textContent : "";

    
    for (let i = 0; i < campos.length; i++) {
        const field = campos[i];

        if (!field) continue;

        field.classList.add("form-control");
        field.setAttribute(
            "aria-describedby",
            field.id === "senha" ? `${field.id}-feedback senhaAjuda` : `${field.id}-feedback`
        );

        let feedback = document.getElementById(`${field.id}-feedback`);

        if (!feedback) {
            feedback = document.createElement("div");
            feedback.id = `${field.id}-feedback`;
            feedback.className = "invalid-feedback";
            feedback.setAttribute("aria-live", "polite");
            field.insertAdjacentElement("afterend", feedback);
        }
    }

    if (fields.usuario) fields.usuario.minLength = 4;
    if (fields.senha) fields.senha.minLength = MIN_SENHA;
    if (fields.email) fields.email.setAttribute("autocomplete", "email");
    if (fields.senha) fields.senha.setAttribute("autocomplete", "new-password");

    const validateField = (field) => {
        if (!field) return true;

        field.setCustomValidity("");

        const value = field.value;

        switch (field.id) {
            case "nome":
            case "sobrenome":
                if (!value.trim()) {
                    field.setCustomValidity("Preencha este campo.");
                }
                break;

            case "usuario":
                if (value.trim().length < 4) {
                    field.setCustomValidity("O usuário deve ter pelo menos 4 caracteres.");
                }
                break;

            case "senha": {
                const forca = calcularForcaSenha(value);

                if (value === "") {
                    field.setCustomValidity("Digite uma senha.");
                } else if (!forca.valida) {
                    field.setCustomValidity(
                        "A senha precisa ter " + forca.faltando.join(", ") + "."
                    );
                }

                if (dica) {
                    if (value === "") {
                        dica.textContent = dicaOriginal;
                        dica.className = "form-text form-text-senha mb-0";
                    } else if (!forca.valida) {
                        dica.textContent = "Senha fraca. Falta: " + forca.faltando.join(", ") + ".";
                        dica.className = "form-text form-text-senha mb-0 text-danger";
                    } else if (!forca.temEspecial) {
                        dica.textContent = "Senha média. Para ficar forte, inclua um caractere especial.";
                        dica.className = "form-text form-text-senha mb-0 text-warning";
                    } else {
                        dica.textContent = "Senha forte.";
                        dica.className = "form-text form-text-senha mb-0 text-success";
                    }
                }
                break;
            }

            case "datanascimento":
                if (value) {
                    const date = new Date(`${value}T00:00:00`);
                    const today = new Date();

                    today.setHours(0, 0, 0, 0);

                    if (isNaN(date.getTime())) {
                        field.setCustomValidity("Informe uma data válida.");
                    } else if (date > today) {
                        field.setCustomValidity("A data de nascimento não pode ser futura.");
                    }
                }
                break;

            default:
                break;
        }

        const valid = field.checkValidity();

        field.classList.toggle("is-valid", valid && field.value.trim() !== "");
        field.classList.toggle("is-invalid", !valid);
        field.setAttribute("aria-invalid", String(!valid));

        const feedback = document.getElementById(`${field.id}-feedback`);

        if (feedback) {
            feedback.textContent = valid
                ? ""
                : (field.validationMessage || "Verifique este campo.");
        }

        return valid;
    };

    for (let i = 0; i < campos.length; i++) {
        const field = campos[i];

        if (!field) continue;

        field.addEventListener("input", () => validateField(field));
        field.addEventListener("change", () => validateField(field));
        field.addEventListener("blur", () => {
            if (field.value !== "" || signup.classList.contains("was-validated")) {
                validateField(field);
            }
        });
    }

    signup.addEventListener("submit", (event) => {
        event.preventDefault();
        signup.classList.add("was-validated");

        let todosValidos = true;
        let firstInvalid = null;

        for (let i = 0; i < campos.length; i++) {
            const field = campos[i];

            if (!field) continue;

            const valid = validateField(field);

            if (!valid) {
                todosValidos = false;

                if (!firstInvalid) {
                    firstInvalid = field;
                }
            }
        }

        if (!todosValidos || !signup.checkValidity()) {
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        
        const modalElement = document.getElementById("modalCadastro");

        if (modalElement && window.bootstrap) {
            const modal = new bootstrap.Modal(modalElement);
            modal.show();

            document.getElementById("continuarFeedback").onclick = () => {
                window.location.href = "feedback.html";
            };
        } else {
            console.error("Modal ou Bootstrap não encontrado.");
        }
    });
}
