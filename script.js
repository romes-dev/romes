const greetings = [
  "Olá, mundo!",
  "Bem-vindo(a) ao CI/CD com GitHub Actions.",
  "Deploy automatizado: sucesso!",
  "Frontend simples, entrega contínua aplicada.",
  "Pronto para publicar no GitHub Pages."
];

const button = document.getElementById("greet-button");
const output = document.getElementById("greet-output");

function showRandomGreeting() {
  const message = greetings[Math.floor(Math.random() * greetings.length)];
  output.textContent = message;
}

button?.addEventListener("click", showRandomGreeting);
showRandomGreeting();
