import { mario1, mario2, mario3 } from "../sprites/sprites.js";
import { contexto } from "../context.js";
import { globais, Telas } from "../globals.js";
import { playSound, stopSound } from "../sound/sounds.js";
import { changeScreen } from "../screens/screens.js";

export const createMario = () => {
  const mario = {
    spriteX: 0,
    spriteY: 0,
    largura: 73.47,
    altura: 48,
    x: 10,
    y: 50,
    gravidade: 0.25,
    velocidade: 0,
    pulo: 4.6,
    frameAtual: 0,
    movimentos: [mario1, mario2, mario3, mario2],
    atualizaFrameAtual() {
      const intervaloDeFrames = 5;

      const passouOIntervalo = globais.frames % intervaloDeFrames === 0;
      if (passouOIntervalo) {
        const baseDoIncremento = 1;
        const incremento = baseDoIncremento + mario.frameAtual;
        const baseRepeticao = mario.movimentos.length;
        mario.frameAtual = incremento % baseRepeticao;
      }
    },
    atualiza() {
      if (fazColisao(mario, globais.chao)) {
        stopSound("music");
        playSound("die");
        // setTimeout(() => {
        changeScreen(Telas.GAMEOVER);
        // }, 500);
        return;
      }
      mario.velocidade = mario.velocidade + mario.gravidade;
      mario.y = mario.y + mario.velocidade;
    },
    desenha() {
      mario.atualizaFrameAtual();
      const marioSprite = mario.movimentos[mario.frameAtual];
      contexto.drawImage(
        marioSprite,
        0,
        0, // Sprite X, Sprite Y
        mario.largura,
        mario.altura, // Tamanho do recorte na sprite
        mario.x,
        mario.y,
        mario.largura,
        mario.altura
      );
    },
    pula() {
      mario.velocidade = -mario.pulo;
    },
  };

  return mario;
};

const fazColisao = (mario, chao) => {
  const colisao = mario.y + mario.altura;

  if (colisao >= chao.y) {
    return true;
  }
  return false;
};
