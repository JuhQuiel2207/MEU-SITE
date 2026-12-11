
// FUNCIONALIDADES DO SITE YAHWEH SEGUROS

console.log("Yahweh Seguros: site iniciado!");

// MENU PARA CELULAR

const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {

    botaoMenu.addEventListener("click", function() {

        menu.classList.toggle("ativo");

        const menuAberto = menu.classList.contains("ativo");

        botaoMenu.textContent = menuAberto ? "✕" : "☰";

        botaoMenu.setAttribute(
            "aria-expanded",
            menuAberto ? "true" : "false"
        );

        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

    });

    // FECHAR MENU AO CLICAR EM UM LINK

    menu.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            menu.classList.remove("ativo");

            botaoMenu.textContent = "☰";

            botaoMenu.setAttribute("aria-expanded", "false");

            botaoMenu.setAttribute("aria-label", "Abrir menu");

        });

    });

}

// FORMULÁRIO DE CONTATO

const formulario = document.querySelector(
    ".formulario-contato form"
);

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.querySelector("#nome").value.trim();
        const email = document.querySelector("#email").value.trim();
        const telefone = document.querySelector("#telefone").value.trim();
        const assunto = document.querySelector("#assunto").value;
        const mensagem = document.querySelector("#mensagem").value.trim();

        if (!nome || !email || !telefone || !assunto || !mensagem) {

            alert("Por favor, preencha todos os campos.");

            return;

        }

        alert(
            "Obrigado, " + nome +
            "! Seus dados foram preenchidos corretamente."
        );

        formulario.reset();

    });

}
