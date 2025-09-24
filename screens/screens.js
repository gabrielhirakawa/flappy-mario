import { globais } from "../globals.js";

export const changeScreen = (screen) => {
  globais.telaAtiva = screen;

  if (globais.telaAtiva.inicializa) {
    globais.telaAtiva.inicializa();
  }
};
