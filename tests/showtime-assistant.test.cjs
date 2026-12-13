const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../wwwroot/js/showtime-ui.js'), 'utf8')
    .split('// Keep the non-modal assistant keyboard accessible')[1].split('\n').slice(1).join('\n');
function setup(hidden) {
    const listeners = {};
    let focusCount = 0, closes = 0;
    const panel = { hidden, setAttribute() {} };
    const input = { attributes: {}, setAttribute(key, value) { this.attributes[key] = value; } };
    const launcher = { focus() { focusCount++; } };
    const close = { addEventListener(_, fn) { listeners.close = fn; }, click() { panel.hidden = true; closes++; listeners.close(); } };
    const nodes = { '[data-amaro-toggle]': launcher, '[data-amaro-close]': close, '.amaro-panel, .admin-amaro-panel': panel, '[data-amaro-input]': input };
    const widget = { querySelector: selector => nodes[selector], addEventListener: (_, fn) => listeners.key = fn };
    vm.runInNewContext(source, { document: { querySelectorAll: () => [widget] } });
    return { listeners, input, panel, focusCount: () => focusCount, closes: () => closes };
}
test('Escape closes an open assistant and restores launcher focus', () => {
    const s = setup(false); let prevented = false;
    s.listeners.key({ key: 'Escape', preventDefault() { prevented = true; } });
    assert.equal(s.panel.hidden, true); assert.equal(s.closes(), 1);
    assert.equal(s.focusCount(), 1); assert.equal(prevented, true);
});
test('Escape leaves a closed assistant unchanged', () => {
    const s = setup(true);
    s.listeners.key({ key: 'Escape' });
    assert.equal(s.closes(), 0); assert.equal(s.focusCount(), 0);
});
test('Message input has an accessible name and typing is unaffected', () => {
    const s = setup(false);
    assert.equal(s.input.attributes['aria-label'], 'Message Amaro');
    s.listeners.key({ key: 'a' }); assert.equal(s.closes(), 0);
});
