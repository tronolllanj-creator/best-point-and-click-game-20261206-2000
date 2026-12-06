import { SCREEN_TITLE, SCREEN_PLAY, SCREEN_WIN } from './render.js';

export function stageShot(state, shot, rng) {
  let screen = SCREEN_PLAY;
  let best = 1200;

  state.lanternLit = false;
  state.atlasOpen = false;
  state.orreryAligned = false;
  state.won = false;
  state.selectedItem = null;
  state.hoveredId = null;
  state.selectedHotspot = 0;
  state.dialogue = { speaker: '', text: '' };
  state.clicks = 4;
  state.time = 45.5;
  state.score = 1120;
  state.inventory = ['flask', 'key'];
  state.message = '';
  state.messageTime = 0;

  if (shot === 'start') {
    screen = SCREEN_TITLE;
    best = 0;
    state.clicks = 0;
    state.time = 0;
    state.score = 0;
    state.dialogue = { speaker: '', text: '' };
  } else if (shot === 'play') {
    screen = SCREEN_PLAY;
    state.lanternLit = true;
    state.atlasOpen = false;
    state.orreryAligned = false;
    state.selectedItem = 'flask';
    state.dialogue = {
      speaker: 'Mara',
      text: 'Light! Now I can see the atlas\'s keyhole.'
    };
  } else if (shot === 'dialogue') {
    screen = SCREEN_PLAY;
    state.lanternLit = true;
    state.atlasOpen = true;
    state.orreryAligned = false;
    state.selectedItem = 'key';
    state.dialogue = {
      speaker: 'Miso',
      text: 'Mrrp. (The orrery knows the missing stars.)'
    };
  } else if (shot === 'end') {
    screen = SCREEN_WIN; // the map home is drawn in light
    state.lanternLit = true;
    state.atlasOpen = true;
    state.orreryAligned = true;
    state.won = true;
    state.clicks = 12;
    state.time = 85.2;
    state.score = 960;
    best = 960;
    state.dialogue = { speaker: '', text: '' };
  }

  return { screen, best };
}
