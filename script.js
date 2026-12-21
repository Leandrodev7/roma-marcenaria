// Acordeão acessível das dúvidas frequentes.
document.querySelectorAll(".duvida-botao").forEach(function (botao) {
  botao.addEventListener("click", function () {
    const respostaId = botao.getAttribute("aria-controls");
    const resposta = document.getElementById(respostaId);
    const aberta = botao.getAttribute("aria-expanded") === "true";

    botao.setAttribute("aria-expanded", String(!aberta));
    resposta.hidden = aberta;
    botao.querySelector("span").textContent = aberta ? "+" : "−";
  });
});
