import assert from 'node:assert/strict';
import test from 'node:test';
import { initClarity, RECORDING_CONSENT_KEY, CONSENT_CHANGE_EVENT } from './clarity.js';

function harness(initial, hostname = '91skylineworks.com') {
  const win = new EventTarget();
  const scripts = [];
  let choice = initial;
  let reloads = 0;
  win.location = { hostname, reload: () => { reloads++; } };
  win.localStorage = { getItem: (key) => key === RECORDING_CONSENT_KEY ? choice : null };
  const doc = {
    createElement: (tag) => ({ tag }),
    getElementById: (id) => scripts.find((script) => script.id === id),
    head: { appendChild: (script) => scripts.push(script) },
  };
  return {
    win, doc, scripts,
    get reloads() { return reloads; },
    setChoice(value) {
      choice = value;
      win.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    },
    setChoiceInOtherTab(value) {
      choice = value;
      const event = new Event('storage');
      Object.defineProperty(event, 'key', { value: RECORDING_CONSENT_KEY });
      win.dispatchEvent(event);
    },
  };
}

test('no recording script until explicit consent, including previous declines', () => {
  for (const initial of [null, 'denied']) {
    const h = harness(initial);
    initClarity(h.win, h.doc);
    assert.equal(h.scripts.length, 0);
    assert.equal(h.win.clarity, undefined);
  }
});

test('acceptance queues analytics-only consent and loads the given tag once', () => {
  const h = harness(null);
  initClarity(h.win, h.doc);
  h.setChoice('granted');
  h.setChoice('granted');
  assert.equal(h.scripts.length, 1);
  assert.equal(h.scripts[0].src, 'https://www.clarity.ms/tag/zutcqig3vq');
  assert.equal(h.scripts[0].async, true);
  assert.deepEqual(Array.from(h.win.clarity.q[0]), ['consentv2', {
    analytics_Storage: 'granted', ad_Storage: 'denied',
  }]);
});

test('returning opted-in visitors load the tag, and revocation reloads without it', () => {
  const h = harness('granted');
  initClarity(h.win, h.doc);
  assert.equal(h.scripts.length, 1);
  h.setChoiceInOtherTab('denied');
  assert.deepEqual(Array.from(h.win.clarity.q[1]), ['consentv2', {
    analytics_Storage: 'denied', ad_Storage: 'denied',
  }]);
  assert.equal(h.reloads, 1);
  const afterReload = harness('denied');
  initClarity(afterReload.win, afterReload.doc);
  assert.equal(afterReload.scripts.length, 0);
});

test('staging and unavailable consent storage fail closed', () => {
  const h = harness('granted', 'localhost');
  initClarity(h.win, h.doc);
  assert.equal(h.scripts.length, 0);
  const blocked = harness('granted');
  blocked.win.localStorage.getItem = () => { throw new Error('blocked'); };
  initClarity(blocked.win, blocked.doc);
  assert.equal(blocked.scripts.length, 0);
});
