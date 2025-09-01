let jogador = "X";
let jogoAtivo = true;
let estado = ["", "", "", "", "", "", "", "", ""];

const celulas = document.querySelectorAll(".celula");
const mensagem = document.getElementById("mensagem");

const combinacoesVitoria = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
  [0, 4, 8], [2, 4, 6]             // Diagonais
];

celulas.forEach(celula => {
  celula.addEventListener("click", () => {
    const index = celula.dataset.index;

    if (estado[index] !== "" || !jogoAtivo) return;

    estado[index] = jogador;
    celula.textContent = jogador;

    if (verificarVitoria()) {
      mensagem.textContent = `Jogador ${jogador} venceu!`;
      jogoAtivo = false;
      return;
    }

    if (!estado.includes("")) {
      mensagem.textContent = "Empate!";
      jogoAtivo = false;
      return;
    }

    jogador = jogador === "X" ? "O" : "X";
  });
});

function verificarVitoria() {
  return combinacoesVitoria.some(combinacao => {
    const [a, b, c] = combinacao;
    return estado[a] && estado[a] === estado[b] && estado[a] === estado[c];
  });
}

function reiniciar() {
  jogador = "X";
  estado = ["", "", "", "", "", "", "", "", ""];
  jogoAtivo = true;
  mensagem.textContent = "";
  celulas.forEach(celula => celula.textContent = "");
}
