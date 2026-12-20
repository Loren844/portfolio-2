// Direction artistique « Cockpit » : le portfolio comme un tableau de bord embarqué.
// Vert épargne d'un vrai circuit imprimé, finition étain, ambre des voyants pour le signal.
// Ici, les couleurs de la carte 3D ; celles de l'interface sont dans styles/tokens.css.

export const PALETTE = {
  background: 0x0a1612, // nuit, autour de la carte
  fog: 0.011,
  exposure: 1.1,
  environment: 2.0,
  studio: { sky: 0x0c1c16, boxes: [0xffffff, 0xbfe3d2, 0xffe0a8] },
  hemisphere: [0xd8ece2, 0x0a1612, 1.3],
  sun: 3.2,

  // Le circuit nu, dessiné au canvas
  mask: "#123f31", // vernis épargne
  maskEdge: 0x0f3529,
  hatch: "rgba(27,86,66,.35)",
  copper: "#1b5642", // pistes sous le vernis
  via: "#c4c8c2",
  viaHole: "#07110d",
  mountRing: "#c4c8c2",
  mountHole: "#050c09",
  silk: "#f1eee3", // sérigraphie
  silkMono: "'B612 Mono',monospace",
  silkSans: "'B612',sans-serif",

  // Composants
  metal: 0xc4c8c2, // pastilles et piste au repos (étain)
  pin: 0xc9ccd0,
  chip: 0x0b1310,
  marking: ["#0b1310", "#c9cfc8"],
  cap: 0x14241e,
  capBand: 0xf1eee3,
  passive: 0x101b17,
  module: 0x0e2a21,
  crystalPad: 0xc4c8c2,
  ledOff: 0x22302a,
  ledOn: [0xff7a00],
  ledLevel: [0.0, 0.35, 1.6], // éteinte, allumée, survolée
  powerLed: 0xffb000,

  // Le signal. En 3D, l'ambre est un peu plus orangé qu'en CSS (#ffb000) :
  // le rendu tonal éclaircit les couleurs et les tire vers le jaune.
  signal: 0xff7a00,
  signalEmissive: 0.18,
  signalGlow: 0xff9a00,
  pulse: 0xffa62b,
  highlight: 0xff8c00,
};
