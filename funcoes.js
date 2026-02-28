/* JavaScript para interatividade do portfólio */
const hamburger = document.querySelector('.menu-toggle');
const menu = document.querySelector('nav ul');

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");

  hamburger.textContent = menu.classList.contains("active") ? "✕" : "☰";
    document.querySelector("nav ul").style.visibility = "visible";
   
});
hamburger.addEventListener("click", () => {
  if (!menu.classList.contains("active")) {
    document.querySelector("nav ul").style.visibility = "hidden";
  }
});

// Validação do formulário de contato
const form = document.querySelector("form");
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Impede o envio do formulário
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
    } else {
        alert("Mensagem enviada com sucesso!");
        form.reset(); // Limpa o formulário após envio
    }
});
function botao() {
        alert("Mensagem enviada com sucesso!");     
};

