import { gameOver } from "../sprites/sprites.js";
import { contexto, canvas } from "../context.js";

export const gameover = {
  spriteX: 0,
  spriteY: 0,
  largura: 256,
  altura: 204,
  x: canvas.width - 280,
  y: 50,
  desenha() {
    contexto.drawImage(
      gameOver,
      gameover.spriteX,
      gameover.spriteY,
      gameover.largura,
      gameover.altura,
      gameover.x,
      gameover.y,
      gameover.largura,
      gameover.altura
    );
  },
};
