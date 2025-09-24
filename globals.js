import { stopSound, playSound } from "./sound/sounds.js";
import { createMario } from "./objects/mario.js";
import { criaCanos } from "./objects/tubes.js";
import { criaPlacar } from "./objects/score.js";
import { criarChao } from "./objects/floor.js";
import { changeScreen } from "./screens/screens.js";
import { background } from "./objects/background.js";
import { messagegetReady } from "./objects/messageReady.js";
import { captureInfo } from "./objects/capture.js";
import { gameover } from "./objects/gameover.js";

export let globais = {
  frames: 0,
  telaAtiva: {},
};

export const Telas = {
  CAPTURE: {
    inicializa() {
      globais.chao = criarChao();
      globais.canos = criaCanos();
    },
    desenha() {
      background.desenha();
      globais.canos.desenha();
      globais.chao.desenha();
      captureInfo.desenha();
    },
    atualiza() {},
  },
  INICIO: {
    inicializa() {
      globais.mario = createMario();
      globais.chao = criarChao();
      globais.canos = criaCanos();
      globais.placar = criaPlacar();
    },
    desenha() {
      Telas.JOGO.desenha();
      messagegetReady.desenha();
    },
    atualiza() {
      globais.chao.atualiza();
    },
    click() {
      changeScreen(Telas.JOGO);
    },
  },
  JOGO: {
    inicializa() {
      stopSound("die");
    },
    desenha() {
      background.desenha();
      globais.canos.desenha();
      globais.chao.desenha();
      globais.mario.desenha();
      globais.placar.desenha();
    },
    atualiza() {
      background.atualiza();
      globais.mario.atualiza();
      globais.chao.atualiza();
      globais.canos.atualiza();
      globais.placar.atualiza();
    },
    click() {
      globais.mario.pula();
      playSound("music");
    },
  },
  GAMEOVER: {
    inicializa() {},
    desenha() {
      Telas.JOGO.desenha();

      gameover.desenha();
    },
    atualiza() {},
    start() {
      changeScreen(Telas.INICIO);
    },
  },
};
