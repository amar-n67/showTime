const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../wwwroot/js/showtime-theme.js'), 'utf8');
function setup(saved, dark = false, blocked = false) {
    const storage = new Map(saved ? [['showTimeTheme', saved]] : []);
    const events = {};
    const media = { matches: dark, addEventListener: (_, callback) => events.media = callback };
    const root = { dataset: {}, style: {} };
    const buttons = ['system', 'dark', 'white', 'cinema'].map(choice => ({
        dataset: { themeChoice: choice }, classList: { toggle() {} },
        listeners: {}, addEventListener(event, callback) { this.listeners[event] = callback; },
        attributes: {}, setAttribute(key, value) { this.attributes[key] = value; }
    }));
    const window = { matchMedia: () => media, addEventListener: (event, callback) => events[event] = callback };
    vm.runInNewContext(source, {
        window, document: { documentElement: root, querySelectorAll: () => buttons, addEventListener: (event, callback) => events[event] = callback },
        localStorage: { getItem(key) { if (blocked) throw Error(); return storage.get(key); }, setItem(key, value) { if (blocked) throw Error(); storage.set(key, value); } }
    });
    return { api: window.ShowTimeTheme, root, events, media, storage, buttons };
}
test('System follows device and tracks later changes', () => {
    const s = setup('system');
    assert.equal(s.root.dataset.theme, 'white');
    s.media.matches = true; s.events.media();
    assert.equal(s.root.dataset.theme, 'dark');
    assert.equal(s.root.dataset.themeChoice, 'system');
    assert.equal(s.buttons[0].attributes['aria-pressed'], 'true');
});
test('explicit Dark and Light ignore device changes', () => {
    for (const choice of ['dark', 'white']) {
        const s = setup(choice, false);
        s.media.matches = true; s.events.media();
        assert.equal(s.root.dataset.theme, choice);
    }
});
test('Cinema remains a distinct saved choice', () => {
    const s = setup('cinema');
    assert.equal(s.root.dataset.theme, 'cinema');
    assert.equal(s.root.style.colorScheme, 'light');
});
test('Light alias preserves legacy White storage compatibility', () => {
    const s = setup();
    s.api.apply('light', true);
    assert.equal(s.storage.get('showTimeTheme'), 'white');
    assert.equal(s.root.dataset.theme, 'white');
});
test('missing or invalid preferences default to System', () => {
    for (const saved of [undefined, 'invalid']) assert.equal(setup(saved, true).root.dataset.theme, 'dark');
});
test('preferences synchronize across tabs', () => {
    const s = setup('white');
    s.storage.set('showTimeTheme', 'cinema');
    s.events.storage({ key: 'showTimeTheme' });
    assert.equal(s.root.dataset.theme, 'cinema');
});
test('theme works with unavailable browser storage', () => {
    const s = setup(null, true, true);
    assert.equal(s.root.dataset.theme, 'dark');
    s.api.apply('white', true);
    assert.equal(s.root.dataset.theme, 'white');
});

test('hover previews without saving and leaving restores the saved theme', () => {
    const s = setup('white');
    s.events.DOMContentLoaded();
    s.buttons[1].listeners.mouseenter();
    assert.equal(s.root.dataset.theme, 'dark');
    assert.equal(s.storage.get('showTimeTheme'), 'white');
    s.buttons[1].listeners.mouseleave();
    assert.equal(s.root.dataset.theme, 'white');
});
test('click commitment remains after preview ends', () => {
    const s = setup('white');
    s.events.DOMContentLoaded();
    s.buttons[3].listeners.mouseenter();
    s.api.apply('cinema', true);
    s.buttons[3].listeners.mouseleave();
    assert.equal(s.root.dataset.theme, 'cinema');
    assert.equal(s.storage.get('showTimeTheme'), 'cinema');
});
test('keyboard preview and Escape never save the preview', () => {
    const s = setup('white');
    s.events.DOMContentLoaded();
    s.buttons[1].listeners.focus();
    assert.equal(s.root.dataset.theme, 'dark');
    s.buttons[1].listeners.keydown({ key: 'Escape' });
    assert.equal(s.root.dataset.theme, 'white');
    assert.equal(s.storage.get('showTimeTheme'), 'white');
});
