export function createInput(canvas) {
  const keys = Object.create(null);
  const mouse = {
    x: 0,
    y: 0,
    down: false,
    clicked: false,
    inventoryClicked: null
  };
  const clickQueue = [];
  const actions = {
    confirm: false,
    pause: false,
    restart: false,
    mute: false,
    cycle: false,
    item1: false,
    item2: false,
    focusInventory: false
  };

  function getCanvasCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  window.addEventListener('mousemove', (e) => {
    const coords = getCanvasCoords(e.clientX, e.clientY);
    mouse.x = coords.x;
    mouse.y = coords.y;
  });

  window.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      const coords = getCanvasCoords(e.clientX, e.clientY);
      mouse.x = coords.x;
      mouse.y = coords.y;
      mouse.down = true;
      mouse.clicked = true;
      clickQueue.push({ x: mouse.x, y: mouse.y });
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) {
      mouse.down = false;
    }
  });

  window.addEventListener('keydown', (e) => {
    const code = e.code;
    const key = e.key.toLowerCase();

    if (code === 'Tab') {
      e.preventDefault();
      actions.cycle = true;
      keys['Tab'] = true;
    }
    if (code === 'Enter' || code === 'Space') {
      e.preventDefault();
      actions.confirm = true;
      keys['Enter'] = true;
    }
    if (code === 'Digit1' || key === '1') {
      actions.item1 = true;
      keys['1'] = true;
    }
    if (code === 'Digit2' || key === '2') {
      actions.item2 = true;
      keys['2'] = true;
    }
    if (key === 'i' || code === 'KeyI') {
      actions.focusInventory = true;
      keys['i'] = true;
    }
    if (key === 'escape' || code === 'Escape' || key === 'p' || code === 'KeyP') {
      actions.pause = true;
      keys['Escape'] = true;
    }
    if (key === 'm' || code === 'KeyM') {
      actions.mute = true;
      keys['m'] = true;
    }
    if (key === 'r' || code === 'KeyR') {
      actions.restart = true;
      keys['r'] = true;
    }
  });

  window.addEventListener('keyup', (e) => {
    const code = e.code;
    const key = e.key.toLowerCase();
    if (code === 'Tab') keys['Tab'] = false;
    if (code === 'Enter' || code === 'Space') keys['Enter'] = false;
    if (key === '1') keys['1'] = false;
    if (key === '2') keys['2'] = false;
    if (key === 'i') keys['i'] = false;
    if (key === 'escape' || code === 'Escape' || key === 'p') keys['Escape'] = false;
    if (key === 'm') keys['m'] = false;
    if (key === 'r') keys['r'] = false;
  });

  return {
    keys,
    mouse,
    clickQueue,
    actions,
    clearFrame() {
      actions.confirm = false;
      actions.pause = false;
      actions.restart = false;
      actions.mute = false;
      actions.cycle = false;
      actions.item1 = false;
      actions.item2 = false;
      actions.focusInventory = false;
      mouse.clicked = false;
      mouse.inventoryClicked = null;
      clickQueue.length = 0;
    }
  };
}
