import { canvas, contexto } from "../context.js";
import { Telas } from "../globals.js";
import { changeScreen } from "../screens/screens.js";

// Variáveis para o input fake
let inputAtivo = true;
let textoInput = "";

// Captura as teclas digitadas
window.addEventListener("keydown", (e) => {
  if (!inputAtivo) return;
  if (e.key === "Backspace") {
    textoInput = textoInput.slice(0, -1);
  } else if (e.key.length === 1) {
    textoInput += e.key;
  } else if (e.key === "Enter") {
    inputAtivo = false;
    localStorage.setItem("user", textoInput);
    changeScreen(Telas.INICIO);
  }
});

export const captureInfo = {
  desenha() {
    if (!inputAtivo) return;
    contexto.font = "30px 'Jersey 10'";
    contexto.fillStyle = "white";
    contexto.fillText("Digite seu nome:", 50, 40);

    contexto.fillStyle = "#fff";
    contexto.fillRect(50, 50, 200, 40); // Retângulo do input
    contexto.strokeStyle = "#000";
    contexto.strokeRect(50, 50, 200, 40);
    contexto.fillStyle = "#000";
    contexto.font = "30px 'Jersey 10'";
    contexto.fillText(textoInput, 60, 78); // Texto digitado
  },
};
