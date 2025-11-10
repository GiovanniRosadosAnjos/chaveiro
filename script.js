// 👉 TROQUE AQUI PELO SEU NÚMERO DE WHATSAPP
// Formato: "55" + DDD + número, tudo junto e sem espaços/pontos.
// Exemplo SP: 5511999998888
const WHATSAPP_NUMBER = "5599999999999";

function scrollToForm() {
  const formSection = document.getElementById("comprar");
  if (formSection) {
    formSection.scrollIntoView({ behavior: "smooth" });
  }
}

function sendWhatsApp(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const produto = document.getElementById("produto").value;
  const observacoes = document.getElementById("observacoes").value.trim();

  if (!nome || !produto) {
    alert("Por favor, preencha pelo menos seu nome e selecione a chave.");
    return;
  }

  let mensagem = `Olá! Gostaria de comprar uma chave.\n\n`;
  mensagem += `Nome: ${nome}\n`;
  if (email) {
    mensagem += `E-mail: ${email}\n`;
  }
  mensagem += `Produto/Chave: ${produto}\n`;
  if (observacoes) {
    mensagem += `Observações: ${observacoes}\n`;
  }
  mensagem += `\nEnviado pelo site.`;

  const url = `https://wa.me/${19988036858}?text=${encodeURIComponent(
    mensagem
  )}`;

  window.open(url, "_blank");
}

// Atualiza o ano do rodapé automaticamente
window.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
