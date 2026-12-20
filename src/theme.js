// Direction artistique : deux thèmes complets, interface et carte 3D.
//   datasheet : la fiche technique (papier, encre, vermillon) ;
//   cockpit   : le tableau de bord (vert épargne, étain, ambre).
// Le thème se choisit avec ?theme=datasheet|cockpit et reste mémorisé.

const KEY = "lb-theme";

export const THEMES = {
  datasheet: {
    label: "Fiche technique",
    scene: {
      background: 0xefede7,
      fog: 0.008,
      exposure: 1.0,
      environment: 1.5,
      studio: { sky: 0xe9e6df, boxes: [0xffffff, 0xf2efe8, 0xfff4e6] },
      hemisphere: [0xffffff, 0xd8d4ca, 1.6],
      sun: 2.4,
      // Le circuit nu : vernis blanc, cuivre ton sur ton, sérigraphie noire
      mask: "#f6f5f1",
      maskEdge: 0xf0eee8,
      hatch: "rgba(20,20,20,.035)",
      copper: "#e7e4dc",
      via: "#b8b6ae",
      viaHole: "#3b3a37",
      mountRing: "#c9c7bf",
      mountHole: "#2a2927",
      silk: "#141414",
      silkMono: "'IBM Plex Mono',monospace",
      silkSans: "'Archivo',sans-serif",
      // Composants
      metal: 0xc4c2ba, // pastilles et piste au repos (étain)
      pin: 0xbfc1c4,
      chip: 0x2a2a28,
      marking: ["#2a2a28", "#d9d6ce"],
      cap: 0x3a3a37,
      capBand: 0xefede7,
      passive: 0x3a3a37,
      module: 0x2a2a28,
      crystalPad: 0xb8b6ae,
      ledOff: 0xf4f2ec,
      ledOn: [0xd8320e],
      ledLevel: [0.0, 0.45, 1.4],
      powerLed: 0xe2431a,
      // Le signal. En 3D, les teintes sont un peu plus foncées qu'en CSS :
      // le rendu tonal les éclaircit et les tire vers le jaune.
      signal: 0xd8320e,
      signalEmissive: 0.3,
      signalGlow: 0xff5a2a,
      pulse: 0xff6a40,
      highlight: 0xe2431a,
    },
  },
  cockpit: {
    label: "Cockpit",
    scene: {
      background: 0x0a1612,
      fog: 0.011,
      exposure: 1.1,
      environment: 2.0,
      studio: { sky: 0x0c1c16, boxes: [0xffffff, 0xbfe3d2, 0xffe0a8] },
      hemisphere: [0xd8ece2, 0x0a1612, 1.3],
      sun: 3.2,
      mask: "#123f31",
      maskEdge: 0x0f3529,
      hatch: "rgba(27,86,66,.35)",
      copper: "#1b5642",
      via: "#c4c8c2",
      viaHole: "#07110d",
      mountRing: "#c4c8c2",
      mountHole: "#050c09",
      silk: "#f1eee3",
      silkMono: "'B612 Mono',monospace",
      silkSans: "'B612',sans-serif",
      metal: 0xc4c8c2,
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
      ledLevel: [0.0, 0.35, 1.6],
      powerLed: 0xffb000,
      signal: 0xff8c00,
      signalEmissive: 0.25,
      signalGlow: 0xffa000,
      pulse: 0xffd27a,
      highlight: 0xff8c00,
    },
  },
};

function pick() {
  const asked = new URLSearchParams(location.search).get("theme");
  if (asked && THEMES[asked]) {
    try {
      localStorage.setItem(KEY, asked);
    } catch {
      /* stockage indisponible */
    }
    return asked;
  }
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && THEMES[saved]) return saved;
  } catch {
    /* stockage indisponible */
  }
  return "datasheet";
}

export const THEME_ID = pick();
export const PALETTE = THEMES[THEME_ID].scene;
document.documentElement.dataset.theme = THEME_ID;
