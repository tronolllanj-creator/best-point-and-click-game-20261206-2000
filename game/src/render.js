import { PALETTE, HOTSPOTS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_WIN = 'win';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1280;
  const H = 720;

  function draw(state, screen, best) {
    ctx.save();
    ctx.clearRect(0, 0, W, H);

    drawShopInterior();
    drawBackground();
    drawShelvesAndProps(state);
    drawDeskAndMiso(state);
    drawOrrery(state);
    drawLantern(state);
    drawAtlas(state);
    drawMara();
    drawDustAndFireflies(state);

    if (screen === SCREEN_PLAY || screen === SCREEN_PAUSED) {
      drawHotspots(state);
      drawDialogue(state);
      drawInventory(state);
      drawHud(state, best);
    }

    if (screen === SCREEN_TITLE) {
      drawTitleOverlay(best);
    } else if (screen === SCREEN_PAUSED) {
      drawPausedOverlay();
    } else if (screen === SCREEN_WIN) {
      drawWinOverlay(state, best);
    }

    ctx.restore();
  }

  function drawBackground() {
    // Dusk gradient sky in round window
    const grad = ctx.createLinearGradient(0, 0, 0, 300);
    grad.addColorStop(0, PALETTE.duskTop);
    grad.addColorStop(0.5, PALETTE.duskMid);
    grad.addColorStop(1, PALETTE.duskLow);

    ctx.save();
    ctx.beginPath();
    ctx.arc(640, 180, 110, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = PALETTE.brass;
    ctx.stroke();
    ctx.clip();

    // Small moon & stars
    ctx.fillStyle = PALETTE.starWhite;
    ctx.fillRect(600, 120, 3, 3);
    ctx.fillRect(680, 100, 2, 2);
    ctx.fillRect(710, 150, 3, 3);
    ctx.fillRect(580, 170, 2, 2);

    ctx.fillStyle = PALETTE.starGold;
    ctx.beginPath();
    ctx.arc(620, 135, 12, 0, Math.PI * 2);
    ctx.fill();

    // Harbour rooftops silhouette inside window
    ctx.fillStyle = PALETTE.wallDark;
    ctx.beginPath();
    ctx.moveTo(500, 280);
    ctx.lineTo(530, 230);
    ctx.lineTo(560, 250);
    ctx.lineTo(600, 200);
    ctx.lineTo(650, 260);
    ctx.lineTo(700, 210);
    ctx.lineTo(750, 240);
    ctx.lineTo(780, 280);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawShopInterior() {
    // Wooden wall
    ctx.fillStyle = PALETTE.wallWood;
    ctx.fillRect(0, 0, W, 520);

    // Wall panels / planks detail
    ctx.strokeStyle = PALETTE.wallDark;
    ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 160) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 520);
      ctx.stroke();
    }

    // Wooden floor
    ctx.fillStyle = PALETTE.floorWood;
    ctx.fillRect(0, 520, W, 200);
    ctx.strokeStyle = PALETTE.wallDark;
    for (let x = 0; x < W; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, 520);
      ctx.lineTo(x - 80, 720);
      ctx.stroke();
    }
  }

  function drawShelvesAndProps(state) {
    // Left & right shelves
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(80, 200, 320, 16);
    ctx.fillRect(880, 220, 320, 16);

    // Rolled maps & books on shelves
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(110, 160, 24, 40);
    ctx.fillRect(140, 165, 20, 35);
    ctx.fillStyle = PALETTE.bookRed;
    ctx.fillRect(180, 155, 30, 45);
    ctx.fillStyle = PALETTE.bookBlue;
    ctx.fillRect(215, 150, 26, 50);

    ctx.fillStyle = PALETTE.shelfGreen;
    ctx.fillRect(920, 175, 40, 45);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fillRect(980, 180, 22, 40);
    ctx.fillRect(1010, 182, 18, 38);
  }

  function drawDeskAndMiso(state) {
    // Main desk / table
    ctx.fillStyle = PALETTE.wallDark;
    ctx.fillRect(520, 460, 320, 120);
    ctx.fillStyle = PALETTE.floorWood;
    ctx.fillRect(500, 440, 360, 24);

    // Miso the cat (ginger, stripes, curled)
    const mx = 480;
    const my = 470;
    ctx.fillStyle = PALETTE.misoFur;
    ctx.beginPath();
    ctx.ellipse(mx, my, 40, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cat head & ears
    ctx.beginPath();
    ctx.arc(mx - 25, my - 12, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(mx - 38, my - 22);
    ctx.lineTo(mx - 32, my - 36);
    ctx.lineTo(mx - 22, my - 26);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(mx - 18, my - 24);
    ctx.lineTo(mx - 14, my - 36);
    ctx.lineTo(mx - 8, my - 24);
    ctx.fill();

    // Cat stripes
    ctx.strokeStyle = PALETTE.misoStripe;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mx - 5, my - 20);
    ctx.lineTo(mx - 10, my + 10);
    ctx.moveTo(mx + 10, my - 15);
    ctx.lineTo(mx + 5, my + 15);
    ctx.stroke();
  }

  function drawOrrery(state) {
    const ox = 300;
    const oy = 330;

    // Orrery table
    ctx.fillStyle = PALETTE.wallDark;
    ctx.fillRect(220, 390, 160, 130);
    ctx.fillStyle = PALETTE.floorWood;
    ctx.fillRect(200, 375, 200, 18);

    // Brass base & rings
    ctx.fillStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(ox, oy, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = PALETTE.brassHi;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ox, oy, 40, 0, Math.PI * 2);
    ctx.arc(ox, oy, 25, 0, Math.PI * 2);
    ctx.stroke();

    // Planets
    ctx.fillStyle = PALETTE.starGold;
    const angle = state.orreryAligned ? 0.5 : 0.1;
    ctx.beginPath();
    ctx.arc(ox + Math.cos(angle) * 40, oy + Math.sin(angle) * 40, 6, 0, Math.PI * 2);
    ctx.arc(ox - Math.cos(angle * 2) * 25, oy - Math.sin(angle * 2) * 25, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawLantern(state) {
    const lx = 900;
    const ly = 330;

    if (state.lanternLit) {
      // Warm pool of light on desk/wall
      const g = ctx.createRadialGradient(lx, ly, 10, lx, ly, 160);
      g.addColorStop(0, PALETTE.lanternGlow);
      g.addColorStop(0.5, PALETTE.lampLight);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, ly, 160, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brass lantern structure
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(lx - 16, ly - 28, 32, 56);
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 3;
    ctx.strokeRect(lx - 16, ly - 28, 32, 56);

    // Top ring & handle
    ctx.beginPath();
    ctx.arc(lx, ly - 36, 10, 0, Math.PI * 2);
    ctx.stroke();

    if (state.lanternLit) {
      // Flame inside
      ctx.fillStyle = PALETTE.starGold;
      ctx.beginPath();
      ctx.moveTo(lx, ly - 14);
      ctx.quadraticCurveTo(lx + 8, ly, lx, ly + 14);
      ctx.quadraticCurveTo(lx - 8, ly, lx, ly - 14);
      ctx.fill();
    }
  }

  function drawAtlas(state) {
    const ax = 640;
    const ay = 440;

    if (!state.atlasOpen) {
      // Closed dark leather book with brass clasp & keyhole
      ctx.fillStyle = PALETTE.wallDark;
      ctx.fillRect(ax - 60, ay - 40, 120, 80);
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 4;
      ctx.strokeRect(ax - 60, ay - 40, 120, 80);

      // Clasp
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(ax - 10, ay - 12, 20, 24);

      // Keyhole (glints if lit)
      ctx.fillStyle = PALETTE.inkText;
      ctx.beginPath();
      ctx.arc(ax, ay, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(ax - 2, ay, 4, 10);

      if (state.lanternLit) {
        ctx.fillStyle = PALETTE.starGold;
        ctx.fillRect(ax - 1, ay - 1, 2, 2);
      }
    } else {
      // Open parchment star chart with gold constellation lines
      ctx.fillStyle = PALETTE.parchment;
      ctx.fillRect(ax - 90, ay - 55, 180, 110);
      ctx.strokeStyle = PALETTE.parchmentDark;
      ctx.lineWidth = 2;
      ctx.strokeRect(ax - 90, ay - 55, 180, 110);

      // Star chart details
      ctx.strokeStyle = PALETTE.starGold;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ax - 50, ay - 20);
      ctx.lineTo(ax - 10, ay - 35);
      ctx.lineTo(ax + 30, ay - 10);
      ctx.lineTo(ax + 60, ay - 30);
      ctx.stroke();

      ctx.fillStyle = PALETTE.starGold;
      ctx.fillRect(ax - 52, ay - 22, 4, 4);
      ctx.fillRect(ax - 12, ay - 37, 4, 4);
      ctx.fillRect(ax + 28, ay - 12, 4, 4);
      ctx.fillRect(ax + 58, ay - 32, 4, 4);
    }
  }

  function drawMara() {
    const mx = 760;
    const my = 480;

    // Mara standing (terracotta dress, dark braid, warm skin, kind face)
    ctx.fillStyle = PALETTE.maraDress;
    ctx.beginPath();
    ctx.moveTo(mx - 20, my - 30);
    ctx.lineTo(mx + 20, my - 30);
    ctx.lineTo(mx + 30, my + 80);
    ctx.lineTo(mx - 30, my + 80);
    ctx.closePath();
    ctx.fill();

    // Head & skin
    ctx.fillStyle = PALETTE.maraSkin;
    ctx.beginPath();
    ctx.arc(mx, my - 55, 18, 0, Math.PI * 2);
    ctx.fill();

    // Dark braid & hair
    ctx.fillStyle = PALETTE.maraHair;
    ctx.beginPath();
    ctx.arc(mx, my - 60, 18, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(mx + 6, my - 55, 8, 45);
  }

  function drawDustAndFireflies(state) {
    ctx.fillStyle = PALETTE.starGold;
    ctx.globalAlpha = 0.6;
    ctx.fillRect(300, 200, 3, 3);
    ctx.fillRect(700, 150, 2, 2);
    ctx.fillRect(850, 280, 3, 3);
    ctx.fillRect(450, 320, 2, 2);
    ctx.globalAlpha = 1.0;
  }

  function drawHotspots(state) {
    HOTSPOTS.forEach((h, idx) => {
      const isHovered = state.hoveredId === h.id || state.selectedHotspot === idx;
      const ringColor = isHovered ? PALETTE.hotspotGlow : PALETTE.brass;

      ctx.strokeStyle = ringColor;
      ctx.lineWidth = isHovered ? 4 : 2;
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
      ctx.stroke();

      // Label (names the state: lit, open, aligned)
      const label = h.id === 'lantern' && state.lanternLit ? 'Lit Lantern' : h.id === 'atlas' && state.atlasOpen ? 'Open Atlas' : h.id === 'orrery' && state.orreryAligned ? 'Aligned Orrery' : h.label;
      ctx.fillStyle = PALETTE.text;
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, h.x, h.y - h.r - 8);
    });
  }

  function drawDialogue(state) {
    if (!state.dialogue || !state.dialogue.text) return;

    ctx.fillStyle = PALETTE.dialogueBg;
    ctx.fillRect(240, 530, 800, 70);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.strokeRect(240, 530, 800, 70);

    ctx.fillStyle = PALETTE.brassHi;
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(state.dialogue.speaker, c_x(260), 552);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '15px sans-serif';
    ctx.fillText(state.dialogue.text, c_x(260), 582);
  }

  function drawInventory(state) {
    const startX = 460;
    const y = 620;
    const size = 60;

    state.inventory.forEach((item, idx) => {
      const x = startX + idx * 80;
      const isSelected = state.selectedItem === item;

      ctx.fillStyle = PALETTE.panel;
      ctx.fillRect(x, y, size, size);

      ctx.strokeStyle = isSelected ? PALETTE.hotspotGlow : PALETTE.panelEdge;
      ctx.lineWidth = isSelected ? 4 : 2;
      ctx.strokeRect(x, y, size, size);

      // Draw item icon inside slot
      if (item === 'flask') {
        // Oil Flask: small brass flask
        ctx.fillStyle = PALETTE.brass;
        ctx.fillRect(x + 22, y + 20, 16, 26);
        ctx.fillRect(x + 26, y + 12, 8, 10);
      } else if (item === 'key') {
        // Brass Key: brass key
        ctx.fillStyle = PALETTE.brass;
        ctx.beginPath();
        ctx.arc(x + 30, y + 24, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(x + 27, y + 30, 6, 20);
      }
    });
  }

  function drawHud(state, best) {
    ctx.fillStyle = PALETTE.text;
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Objective: Light the lantern, open the atlas, wake the orrery.', 30, 30);

    ctx.textAlign = 'right';
    ctx.fillText(`Clicks: ${state.clicks}  |  Best: ${best}`, W - 30, 30);
  }

  function drawTitleOverlay(best) {
    ctx.fillStyle = 'rgba(26, 20, 16, 0.72)';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = PALETTE.brassHi;
    ctx.font = 'bold 38px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MARA AND THE CARTOGRAPHER\'S LANTERN', W / 2, 240);

    ctx.fillStyle = PALETTE.muted;
    ctx.font = '20px sans-serif';
    ctx.fillText('A point-and-click adventure in the map shop at dusk', W / 2, 290);

    ctx.fillStyle = PALETTE.text;
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Click or press Enter to begin', W / 2, 440);

    if (best > 0 && best < 9999) {
      ctx.fillStyle = PALETTE.starGold;
      ctx.font = '16px sans-serif';
      ctx.fillText(`Best Score: ${best}`, W / 2, 500);
    }
  }

  function drawPausedOverlay() {
    ctx.fillStyle = 'rgba(20, 16, 26, 0.8)';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = PALETTE.brassHi;
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Paused — press Esc to continue', W / 2, H / 2);
  }

  function drawWinOverlay(state, best) {
    ctx.fillStyle = 'rgba(26, 20, 16, 0.75)';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = PALETTE.starGold;
    ctx.font = 'bold 30px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('The orrery turns, the stars fall into place —', W / 2, 200);
    ctx.fillText('the map home is drawn in light.', W / 2, 240);

    ctx.fillStyle = PALETTE.text;
    ctx.font = '20px sans-serif';
    ctx.fillText(`Clicks: ${state.clicks}  |  Time: ${state.time}s  |  Score: ${state.score}  |  Best: ${best}`, W / 2, 320);

    ctx.fillStyle = PALETTE.brassHi;
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('Press R to play again', W / 2, 440);
  }

  function c_x(x) {
    return x;
  }

  return { draw };
}
