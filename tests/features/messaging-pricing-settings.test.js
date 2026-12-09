import test from 'node:test';
import assert from 'node:assert/strict';
import { getMessagingPricingPolicy, renderMessagingPricingSettings } from '../../src/features/sosial-pluits/messaging-pricing-settings.js';

test('communication pricing minima follow the currently defined account levels', () => {
  assert.equal(getMessagingPricingPolicy('regular').messageMin, 500);
  assert.equal(getMessagingPricingPolicy('silver').messageMin, 1000);
  assert.equal(getMessagingPricingPolicy('gold').messageMin, 1500);
  assert.equal(getMessagingPricingPolicy('regular').messageMax, 10000);
});

test('voice and video calls have separate per-minute ranges', () => {
  const policy = getMessagingPricingPolicy('regular');
  assert.equal(policy.voiceCallMin, 1000);
  assert.equal(policy.voiceCallMax, 100000);
  assert.equal(policy.videoCallMin, 2000);
  assert.equal(policy.videoCallMax, 100000);
});

test('pricing settings expose one message price for text, image and video plus voice message and call prices', () => {
  const markup = renderMessagingPricingSettings({ level: 'silver' });
  assert.match(markup, /Pesan teks, gambar &amp; video/);
  assert.match(markup, /Pesan suara/);
  assert.match(markup, /Telepon suara/);
  assert.match(markup, /Video call/);
  assert.match(markup, /name="message" min="1000" max="10000"/);
  assert.match(markup, /name="voiceMessage" min="1000" max="10000"/);
  assert.match(markup, /name="voiceCallPerMinute" min="1000" max="100000"/);
  assert.match(markup, /name="videoCallPerMinute" min="2000" max="100000"/);
  assert.match(markup, /data-settings-form="communication"/);
});
