export const EVENT_LIGHT = 'light';
export const EVENT_UNLOCK = 'unlock';
export const EVENT_ALIGN = 'align';
export const EVENT_WIN = 'win';
export const EVENT_DIALOGUE = 'dialogue';
export const EVENT_PICKUP = 'pickup';

export function createWorld(rng) {
    return {
        lanternLit: false,
        atlasOpen: false,
        orreryAligned: false,
        won: false,
        selectedItem: null,
        hoveredId: null,
        selectedHotspot: 0,
        dialogue: {
            speaker: 'Miso',
            text: 'Mrrp. (The cat watches the lantern.)'
        },
        clicks: 0,
        time: 0,
        score: 0,
        best: 0,
        inventory: ['flask', 'key'],
        message: '',
        messageTime: 0
    };
}

export function selectItem(state, item) {
    if (state.selectedItem === item) {
        state.selectedItem = null;
    } else {
        state.selectedItem = item;
    }
}

export function clickHotspot(state, id) {
    state.clicks++;
    const item = state.selectedItem;

    if (id === 'lantern') {
        if (!state.lanternLit) {
            if (item === 'flask') {
                state.lanternLit = true;
                state.dialogue = {
                    speaker: 'Mara',
                    text: "Light! Now I can see the atlas's keyhole."
                };
                return EVENT_LIGHT;
            } else if (item === 'key') {
                state.dialogue = {
                    speaker: 'Mara',
                    text: "The key won't help light the wick."
                };
            } else {
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'The lantern is dry. It needs oil.'
                };
            }
        } else {
            state.dialogue = {
                speaker: 'Mara',
                text: 'The lantern burns warm and steady.'
            };
        }
    } else if (id === 'atlas') {
        if (!state.atlasOpen) {
            if (!state.lanternLit) {
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'Too dark to see the keyhole — the lantern must burn first.'
                };
            } else if (item === 'key') {
                state.atlasOpen = true;
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'The atlas opens — a star chart, and one constellation is missing.'
                };
                return EVENT_UNLOCK;
            } else if (item === 'flask') {
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'Oil belongs in the lantern, not the keyhole.'
                };
            } else {
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'Locked. A small brass keyhole glints — when there is light.'
                };
            }
        } else {
            state.dialogue = {
                speaker: 'Mara',
                text: 'The star chart waits. One constellation is missing.'
            };
        }
    } else if (id === 'orrery') {
        if (!state.orreryAligned) {
            if (state.atlasOpen) {
                state.orreryAligned = true;
                state.won = true;
                const rawScore = 1200 - 20 * state.clicks;
                state.score = rawScore > 100 ? rawScore : 100;
                if (state.score > state.best) {
                    state.best = state.score;
                }
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'The orrery turns, the stars fall into place — the map home is drawn in light.'
                };
                return EVENT_WIN;
            } else {
                state.dialogue = {
                    speaker: 'Mara',
                    text: 'The orrery is still. The chart must be open first.'
                };
            }
        } else {
            state.dialogue = {
                speaker: 'Mara',
                text: 'The brass planets hum softly, tracking the open chart.'
            };
        }
    } else if (id === 'miso') {
        if (state.orreryAligned) {
            state.dialogue = {
                speaker: 'Miso',
                text: 'Mrrp! (Purring proudly by the map.)'
            };
        } else if (state.atlasOpen) {
            state.dialogue = {
                speaker: 'Miso',
                text: 'Mrrp. (The orrery knows the missing stars.)'
            };
        } else if (state.lanternLit) {
            state.dialogue = {
                speaker: 'Miso',
                text: 'Mrrp! (The cat approves of light.)'
            };
        } else {
            state.dialogue = {
                speaker: 'Miso',
                text: 'Mrrp. (The cat watches the lantern.)'
            };
        }
        return EVENT_DIALOGUE;
    }
    return null;
}

export function step(state, input, dt) {
    state.time += dt;
    if (state.messageTime > 0) {
        state.messageTime -= dt;
        if (state.messageTime <= 0) {
            state.message = '';
        }
    }
}
