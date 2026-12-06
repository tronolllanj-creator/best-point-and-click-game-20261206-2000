export const CONFIG = {
  width: 1280,
  height: 720,
  step: 1 / 60
};

export const PALETTE = {
  duskTop: '#1c2340',
  duskMid: '#3a3f66',
  duskLow: '#6b4a5e',
  wallWood: '#4a3226',
  wallDark: '#332216',
  floorWood: '#5a3d28',
  brass: '#c9963a',
  brassHi: '#f0c268',
  brassDark: '#8a6420',
  parchment: '#efe0c0',
  parchmentDark: '#d8c49a',
  lanternGlow: '#ffb84d',
  lampLight: '#ffcf7a',
  inkText: '#2a2118',
  text: '#efe6d0',
  muted: '#b8a888',
  maraDress: '#c65a3a',
  maraHair: '#2e1f16',
  maraSkin: '#e8b98a',
  misoFur: '#d88a3a',
  misoStripe: '#a86428',
  hotspotGlow: '#ffd94d',
  starGold: '#ffd94d',
  starWhite: '#f4f6ff',
  panel: '#1a1410',
  panelEdge: '#6b5232',
  shelfGreen: '#4a6b4a',
  bookRed: '#8a3a2e',
  bookBlue: '#3a5a7a',
  dialogueBg: '#14101a'
};

export const HOTSPOTS = [
  { id: 'lantern', x: 900, y: 330, r: 64, label: 'Brass Lantern' },
  { id: 'atlas', x: 640, y: 440, r: 96, label: 'Locked Atlas' }, // locked until the key finds the light
  { id: 'orrery', x: 300, y: 330, r: 84, label: 'Brass Orrery' }
];

export const CAT_HOTSPOT = { id: 'cat', x: 480, y: 470, r: 48, label: 'Miso' };

export const ITEMS = [
  { id: 'flask', name: 'Oil Flask' },
  { id: 'key', name: 'Brass Key' }
];

export const DIALOGUE = {
  start: {
    mara: "Father's maps are here. I just need to light the lamp and unlock the atlas.",
    miso: "Mrrp. (The cat watches the lantern.)"
  },
  lanternLit: {
    mara: "Light! Now I can see the atlas's keyhole.",
    miso: "Mrrp! (The cat approves of light.)"
  },
  atlasOpen: {
    mara: "The atlas opens — a star chart, and one constellation is missing.",
    miso: "Mrrp. (The orrery knows the missing stars.)"
  },
  orreryAligned: {
    mara: "The orrery turns, the stars fall into place — the map home is drawn in light.",
    miso: "Mrrrp! (Safe journey home.)"
  },
  errors: {
    lanternDry: "The lantern is dry. It needs oil.",
    lanternLitState: "The lantern burns warm and steady.",
    keyDark: "Too dark to see the keyhole.",
    atlasLocked: "Locked. A small brass keyhole glints — when there is light.",
    atlasOpenState: "The star chart waits. One constellation is missing.",
    orreryEarly: "The orrery is still. The chart must be open first."
  }
};
