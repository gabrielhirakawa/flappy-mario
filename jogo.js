import { changeScreen } from "./screens/screens.js";

import { globais, Telas } from "./globals.js";

window.addEventListener("click", function () {
  if (globais.telaAtiva.click) {
    globais.telaAtiva.click();
  }
});

window.addEventListener("keydown", function (evento) {
  evento.preventDefault();
  if (evento.key === "Enter") {
    if (globais.telaAtiva.start) {
      globais.telaAtiva.start();
    }
  }
  if (evento.key === "ArrowUp") {
    if (globais.telaAtiva.click) {
      globais.telaAtiva.click();
    }
  }
});

function loop() {
  globais.telaAtiva.desenha();
  globais.telaAtiva.atualiza();
  globais.frames = globais.frames + 1;
  requestAnimationFrame(loop);
}

// changeScreen(Telas.CAPTURE);
changeScreen(Telas.INICIO);
loop();
