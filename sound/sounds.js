export const somDeHit = new Audio();
somDeHit.src = "./sound/hit.wav";

export const music = new Audio();
music.src = "./sound/music2.mp3";

export const dieSong = new Audio();
dieSong.src = "./sound/die.mp3";

const musics = {
  hit: somDeHit,
  music: music,
  die: dieSong,
};

export const playSound = (sound) => {
  musics[sound].play();
};

export const stopSound = (sound) => {
  musics[sound].pause();
};
