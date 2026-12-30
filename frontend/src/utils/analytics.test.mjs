import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { contactEventForHref, initContactTracking, trackEvent, trackLead } from './analytics.js';

let consent;
const ga4 = () => window.dataLayer.filter((e) => Object.prototype.toString.call(e) === '[object Arguments]').map((e) => [...e]);

beforeEach(() => {
  consent = null;
  globalThis.window = { localStorage: { getItem: () => consent }, location: { pathname: '/contact' } };
});

test('sends leads to GA4 only after consent', () => {
  trackLead('inspection');
  consent = 'denied';
  trackLead('inspection');
  assert.equal(ga4().length, 0);
  consent = 'granted';
  trackLead('inspection');
  assert.deepEqual(ga4(), [['event', 'generate_lead', { form_name: 'inspection', send_to: 'G-QXV35C4QCV' }]]);
});

test('does not send page views twice', () => {
  consent = 'granted';
  trackEvent('page_view');
  assert.equal(ga4().length, 0);
});

test('recognises contact links', () => {
  assert.equal(contactEventForHref('tel:+916003879490'), 'click_phone');
  assert.equal(contactEventForHref('https://wa.me/916003879490?text=Hi'), 'click_whatsapp');
  assert.equal(contactEventForHref('mailto:a@b.c'), 'click_email');
  assert.equal(contactEventForHref('/contact'), null);
});

test('one click sends one event, from any element inside the link', () => {
  consent = 'granted';
  let handler;
  initContactTracking({ addEventListener: (_, fn) => { handler = fn; }, removeEventListener() {} });
  handler({ target: { closest: () => ({ getAttribute: () => 'tel:+916003879490' }) } });
  handler({ target: { closest: () => null } });
  assert.deepEqual(ga4().map((e) => e[1]), ['click_phone']);
});
