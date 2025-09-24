import { sprites } from "../sprites/sprites.js";
import { contexto, canvas } from "../context.js";
import { globais } from "../globals.js";

export const background = {
  spriteX: 390,
  spriteY: 0,
  largura: 275,
  altura: 204,
  x: 0,
  y: canvas.height - 204,
  currentColor: 0,
  colors: ["#5e95d8ff", "#3d6392ff", "#e69468ff", "#552f5bff"],
  desenha() {
    contexto.fillStyle = background.colors[background.currentColor];
    contexto.fillRect(0, 0, canvas.width, canvas.height);

    contexto.drawImage(
      sprites,
      background.spriteX,
      background.spriteY,
      background.largura,
      background.altura,
      background.x,
      background.y,
      background.largura,
      background.altura
    );

    contexto.drawImage(
      sprites,
      background.spriteX,
      background.spriteY,
      background.largura,
      background.altura,
      background.x + background.largura,
      background.y,
      background.largura,
      background.altura
    );
  },
  atualiza() {
    const intervaloDeFrames = 1000;
    const passouOIntervalo = globais.frames % intervaloDeFrames === 0;
    if (passouOIntervalo) {
      const newColor = (background.currentColor + 1) % background.colors.length;
      background.currentColor = newColor;
    }
  },
};
