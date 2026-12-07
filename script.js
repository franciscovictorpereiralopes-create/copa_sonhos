
// ===============================
// COPA SONHOS - JAVASCRIPT
// ===============================

// Pegando o formulário
const formulario = document.querySelector("form");

// Quando o usuário enviar o formulário
formulario.addEventListener("submit", function(event) {

    // Impede a página de recarregar
    event.preventDefault();

    // Pegando os valores digitados
    const nome = document.querySelector("#nome").value;
    const nomeTime = document.querySelector("#nome-time").value;

    // Criando a mensagem
    const mensagem = document.createElement("p");

    mensagem.textContent =
        `🔥 ${nome}, o time "${nomeTime}" foi inscrito com sucesso na Copa Sonhos! ⚽`;

    // Adicionando uma classe para podermos estilizar depois
    mensagem.classList.add("mensagem-sucesso");

    // Colocando a mensagem na página
    formulario.appendChild(mensagem);

    // Limpando o formulário
    formulario.reset();

    // Faz a mensagem desaparecer depois de 5 segundos
    setTimeout(function() {
        mensagem.remove();
    }, 5000);
});