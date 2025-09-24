import { sprites } from "../sprites/sprites.js";
import { contexto, canvas } from "../context.js";
import { globais, Telas } from "../globals.js";
import { playSound, stopSound } from "../sound/sounds.js";
import { changeScreen } from "../screens/screens.js";

export const criaCanos = () => {
  const canos = {
    largura: 52,
    altura: 400,
    chao: {
      spriteX: 0,
      spriteY: 169,
    },
    ceu: {
      spriteX: 52,
      spriteY: 169,
    },
    pares: [],
    desenha() {
      canos.pares.forEach(function (par) {
        const yRandom = par.y;
        const espacoEntreCanos = 120;
        const canoCeuX = par.x;
        const canoCeuY = yRandom;
        contexto.drawImage(
          sprites,
          canos.ceu.spriteX,
          canos.ceu.spriteY,
          canos.largura,
          canos.altura,
          canoCeuX,
          canoCeuY,
          canos.largura,
          canos.altura
        );

        const canoChaoX = par.x;
        const canoChaoY = canos.altura + espacoEntreCanos + yRandom;
        contexto.drawImage(
          sprites,
          canos.chao.spriteX,
          canos.chao.spriteY,
          canos.largura,
          canos.altura,
          canoChaoX,
          canoChaoY,
          canos.largura,
          canos.altura
        );

        par.canoCeu = {
          x: canoCeuX,
          y: canos.altura + canoCeuY,
        };
        par.canoChao = {
          x: canoChaoX,
          y: canoChaoY,
        };
      });
    },
    atualiza() {
      const passou100Frames = globais.frames % 200 === 0;
      if (passou100Frames) {
        canos.pares.push({
          x: canvas.width,
          y: -150 * (Math.random() + 1),
        });
      }

      canos.pares.forEach(function (par) {
        par.x = par.x - 2;

        if (canos.temColisaoComOMario(par)) {
          stopSound("music");
          playSound("die");
          // const hasScore = localStorage.getItem("ranking");
          // const score = globais.placar.pontuacao;

          // if (!hasScore || score > hasScore) {
          //   localStorage.setItem("ranking", score);

          //   document.getElementById(
          //     "pontuacao"
          //   ).textContent = `Maior pontuação: ${score}`;
          // }

          changeScreen(Telas.GAMEOVER);
        }

        if (par.x + canos.largura <= 0) {
          canos.pares.shift();
        }
      });
    },
    temColisaoComOMario(par) {
      const margem = 10;
      const cabecaDoMario = globais.mario.y;
      const peDoMario = globais.mario.y + globais.mario.altura;
      const frenteDoMario = globais.mario.x + globais.mario.largura;

      if (frenteDoMario >= par.x + 5) {
        if (cabecaDoMario <= par.canoCeu.y - margem) {
          return true;
        }

        if (peDoMario >= par.canoChao.y + margem) {
          return true;
        }
      }
      return false;
    },
  };
  return canos;
};
