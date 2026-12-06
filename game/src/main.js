import { CONFIG, HOTSPOTS, CAT_HOTSPOT } from './config.js';
import { createWorld, step, clickHotspot, selectItem, EVENT_LIGHT, EVENT_UNLOCK, EVENT_ALIGN, EVENT_WIN, EVENT_DIALOGUE, EVENT_PICKUP } from './world.js';
import { createInput } from './input.js';
import { createRenderer, SCREEN_TITLE, SCREEN_PLAY, SCREEN_PAUSED, SCREEN_WIN } from './render.js';
import { stageShot } from './shots.js';
import { createAudio } from './audio.js';
import { createRng } from './random.js';

window.__shotError = null;
window.onerror = function(message) {
  window.__shotError = message;
};

const canvas = document.getElementById('game');
const statusEl = document.getElementById('status');

canvas.width = CONFIG.width;
canvas.height = CONFIG.height;

const urlParams = new URLSearchParams(window.location.search);
const seedParam = urlParams.get('seed');
const seed = seedParam ? parseInt(seedParam, 10) : 1337;
const rng = createRng(seed);

let state = createWorld(rng);
try {
  const savedBest = localStorage.getItem('mara-lantern-best');
  if (savedBest !== null) {
    state.best = parseInt(savedBest, 10);
  }
} catch (e) {
  // Ignore localStorage errors
}

const input = createInput(canvas);
const renderer = createRenderer(canvas);
const audio = createAudio();

let screen = SCREEN_TITLE;
statusEl.textContent = 'Title: Mara and the Cartographers Lantern';

const shotParam = urlParams.get('shot');
if (shotParam) {
  const shotResult = stageShot(state, shotParam, rng);
  screen = shotResult.screen;
  renderer.draw(state, screen, shotResult.best);
  window.__shotReady = true;
} else {
  let lastTime = performance.now();
  let accumulator = 0;
  const fixedStep = CONFIG.step;

  function handleEvent(event) {
    if (!event) return;
    if (event === EVENT_LIGHT) {
      audio.whoosh();
    } else if (event === EVENT_UNLOCK) {
      audio.chime();
      audio.page();
    } else if (event === EVENT_ALIGN) {
      audio.align();
    } else if (event === EVENT_WIN) {
      audio.win();
      screen = SCREEN_WIN;
      try {
        localStorage.setItem('mara-lantern-best', String(state.best));
      } catch (e) {
        // Ignore localStorage errors
      }
    } else if (event === EVENT_DIALOGUE || event === EVENT_PICKUP) {
      audio.blip();
    }

    if (state.dialogue && state.dialogue.speaker) {
      statusEl.textContent = state.dialogue.speaker + ': ' + state.dialogue.text;
    }
  }

  function gameLoop(timestamp) {
    const frameTime = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    accumulator += Math.min(frameTime, 0.25);

    while (accumulator >= fixedStep) {
      accumulator -= fixedStep;

      // Update hover state from mouse position
      const mx = input.mouse.x;
      const my = input.mouse.y;
      let foundHover = null;

      for (let i = 0; i < HOTSPOTS.length; i++) {
        const hs = HOTSPOTS[i];
        const dx = mx - hs.x;
        const dy = my - hs.y;
        if (dx * dx + dy * dy <= hs.r * hs.r) {
          foundHover = hs.id;
          break;
        }
      }

      if (!foundHover) {
        const cs = CAT_HOTSPOT;
        const cdx = mx - cs.x;
        const cdy = my - cs.y;
        if (cdx * cdx + cdy * cdy <= cs.r * cs.r) {
          foundHover = cs.id;
        }
      }
      state.hoveredId = foundHover;

      // Handle actions
      if (input.actions.confirm) {
        audio.unlock();
        if (screen === SCREEN_TITLE) {
          screen = SCREEN_PLAY;
          statusEl.textContent = 'Play: Explore the map shop';
        } else if (screen === SCREEN_WIN) {
          const fresh = createWorld(rng);
          fresh.best = state.best;
          state = fresh;
          screen = SCREEN_PLAY;
          statusEl.textContent = 'Play: Restarted';
        } else if (screen === SCREEN_PLAY) {
          const sel = state.selectedHotspot;
          if (sel >= 0 && sel < HOTSPOTS.length) {
            const hsId = HOTSPOTS[sel].id;
            const ev = clickHotspot(state, hsId);
            handleEvent(ev);
          }
        }
        input.actions.confirm = false;
      }

      if (input.actions.pause) {
        if (screen === SCREEN_PLAY) {
          screen = SCREEN_PAUSED;
          statusEl.textContent = 'Paused';
        } else if (screen === SCREEN_PAUSED) {
          screen = SCREEN_PLAY;
          statusEl.textContent = 'Play: Resumed';
        }
        input.actions.pause = false;
      }

      if (input.actions.restart) {
        const fresh = createWorld(rng);
        fresh.best = state.best;
        state = fresh;
        screen = SCREEN_PLAY;
        statusEl.textContent = 'Play: Restarted';
        input.actions.restart = false;
      }

      if (input.actions.mute) {
        audio.setMuted(!audio.muted);
        input.actions.mute = false;
      }

      if (input.actions.cycle) {
        if (screen === SCREEN_PLAY) {
          state.selectedHotspot = (state.selectedHotspot + 1) % HOTSPOTS.length;
          audio.click();
        }
        input.actions.cycle = false;
      }

      if (input.actions.item1) {
        selectItem(state, 'flask');
        audio.click();
        input.actions.item1 = false;
      }

      if (input.actions.item2) {
        selectItem(state, 'key');
        audio.click();
        input.actions.item2 = false;
      }

      if (input.actions.focusInventory) {
        audio.click();
        input.actions.focusInventory = false;
      }

      // Process clicks from queue
      while (input.clickQueue.length > 0) {
        const click = input.clickQueue.shift();
        const cx = click.x;
        const cy = click.y;

        audio.unlock();
        if (screen === SCREEN_TITLE) {
          screen = SCREEN_PLAY;
          statusEl.textContent = 'Play: Explore the map shop';
        } else if (screen === SCREEN_WIN) {
          const fresh = createWorld(rng);
          fresh.best = state.best;
          state = fresh;
          screen = SCREEN_PLAY;
          statusEl.textContent = 'Play: Restarted';
        } else if (screen === SCREEN_PLAY) {
          if (cy >= 620 && cy <= 680) {
            if (cx >= 460 && cx <= 520) {
              selectItem(state, 'flask');
              audio.click();
            } else if (cx >= 540 && cx <= 600) {
              selectItem(state, 'key');
              audio.click();
            }
          } else {
            let clickedId = null;
            for (let i = 0; i < HOTSPOTS.length; i++) {
              const hs = HOTSPOTS[i];
              const dx = cx - hs.x;
              const dy = cy - hs.y;
              if (dx * dx + dy * dy <= hs.r * hs.r) {
                clickedId = hs.id;
                break;
              }
            }

            if (!clickedId) {
              const cs = CAT_HOTSPOT;
              const cdx = cx - cs.x;
              const cdy = cy - cs.y;
              if (cdx * cdx + cdy * cdy <= cs.r * cs.r) {
                clickedId = 'miso';
              }
            }

            if (clickedId) {
              const ev = clickHotspot(state, clickedId);
              handleEvent(ev);
            }
          }
        }
      }

      if (screen === SCREEN_PLAY) {
        step(state, null, fixedStep);
        if (state.won && screen !== SCREEN_WIN) {
          screen = SCREEN_WIN;
          audio.win();
          try {
            localStorage.setItem('mara-lantern-best', String(state.best));
          } catch (e) {
            // Ignore localStorage errors
          }
          statusEl.textContent = 'Win: You solved the mystery!';
        }
      }

      input.clearFrame();
    }

    renderer.draw(state, screen, state.best);
    requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);
}
