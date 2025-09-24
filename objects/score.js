import { contexto, canvas } from "../context.js";
import { globais } from "../globals.js";

export const criaPlacar = () => {
  const placar = {
    pontuacao: 0,
    desenha() {
      contexto.font = "30px 'Jersey 10";
      contexto.fillStyle = "white";
      contexto.textAlign = "right";
      contexto.fillText(`${placar.pontuacao}`, canvas.width - 30, 30);
    },
    atualiza() {
      const intervaloDeFrames = 20;
      const passouOIntervalo = globais.frames % intervaloDeFrames === 0;
      if (passouOIntervalo) {
        placar.pontuacao = placar.pontuacao + 1;

        // // Recupera o ranking do localStorage ou cria um array vazio
        // let ranking = [];
        // const rankingStorage = localStorage.getItem("ranking");
        // if (rankingStorage) {
        //   ranking = JSON.parse(rankingStorage);
        // }

        // // Recupera o usuário atual do localStorage (ajuste conforme seu fluxo)
        // const user = localStorage.getItem("user") || "Anônimo";

        // // Verifica se já existe um registro desse usuário e se a nova pontuação é maior
        // const idx = ranking.findIndex((r) => r.user === user);
        // if (idx !== -1) {
        //   if (placar.pontuacao > ranking[idx].pontuacao) {
        //     ranking[idx].pontuacao = placar.pontuacao;
        //   }
        // } else {
        //   // Só adiciona se o ranking tiver menos de 10 ou se a pontuação for maior que a menor do ranking
        //   if (
        //     ranking.length < 10 ||
        //     placar.pontuacao > Math.min(...ranking.map((r) => r.pontuacao))
        //   ) {
        //     ranking.push({ user, pontuacao: placar.pontuacao });
        //   }
        // }

        // // Ordena do maior para o menor
        // ranking.sort((a, b) => b.pontuacao - a.pontuacao);
        // // Mantém apenas os 10 maiores
        // ranking = ranking.slice(0, 10);
        // // Salva de volta no localStorage
        // localStorage.setItem("ranking", JSON.stringify(ranking));
      }
    },
  };

  return placar;
};
