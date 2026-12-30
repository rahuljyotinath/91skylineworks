import assert from 'node:assert/strict';
import { test } from 'node:test';
import { forwardToAdmin, toAdminLead } from './adminLead.js';

const base = { websiteLeadId: 6, name: 'Asha', phone: '9864012345', email: '', locality: 'Azara', source: 'quiz', message: '', metadata: { age: '20+', symptom: 'diagonal' }, fileCount: 0 };

test('uses the message, or the quiz answers when there is none', () => {
  assert.equal(toAdminLead(base).problem, 'age: 20+\nsymptom: diagonal');
  assert.equal(toAdminLead({ ...base, message: 'Terrace leak' }).problem, 'Terrace leak');
});

test('mentions attached files', () => {
  assert.match(toAdminLead({ ...base, fileCount: 2 }).notes, /2 file/);
});

test('retries once and never throws', async () => {
  const log = console.error;
  console.error = () => {};
  let calls = 0;
  assert.equal(await forwardToAdmin({ createLead: async () => { calls += 1; throw new Error('down'); } }, toAdminLead(base)), false);
  assert.equal(calls, 2);
  assert.equal(await forwardToAdmin({ createLead: async () => { calls += 1; } }, toAdminLead(base)), true);
  assert.equal(calls, 3);
  assert.equal(await forwardToAdmin(undefined, toAdminLead(base)), false);
  console.error = log;
});
