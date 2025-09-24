import { home } from "../sprites/sprites.js";
import { contexto, canvas } from "../context.js";

export const messagegetReady = {
  spriteX: 0,
  spriteY: 0,
  largura: 174,
  altura: 200,
  x: canvas.width - 220,
  y: 50,
  desenha() {
    contexto.drawImage(
      home,
      messagegetReady.spriteX,
      messagegetReady.spriteY,
      messagegetReady.largura,
      messagegetReady.altura,
      messagegetReady.x,
      messagegetReady.y,
      messagegetReady.largura,
      messagegetReady.altura
    );
  },
};
