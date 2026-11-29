import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileWalletDemoState, renderProfileWalletPreview } from '../../src/features/social/profile-wallet-preview.js';

test('profile wallet preview clearly labels its balance and top-up as simulation', () => {
  const markup = renderProfileWalletPreview();
  assert.match(markup, /PLUITS Gift & Kredit/);
  assert.match(markup, /Kredit Gift tersisa/);
  assert.match(markup, /SIMULASI/);
  assert.match(markup, /bukan saldo uang/);
  assert.match(markup, /Metode pembayaran belum tersedia/);
  assert.match(markup, /Simulasikan top up/);
  assert.match(markup, /Tidak ada uang yang ditagihkan/);
});

test('profile wallet demo starts with 500 test credits and updates only in memory', () => {
  const wallet = createProfileWalletDemoState();
  assert.equal(wallet.getBalance(), 500);
  const entry = wallet.simulateTopUp(5000);
  assert.equal(wallet.getBalance(), 5500);
  assert.equal(entry.amount, 5000);
  assert.equal(entry.balanceAfter, 5500);
  assert.equal(entry.status, 'simulasi');
  assert.equal(wallet.getHistory().length, 1);
});

test('profile wallet rejects package values outside the preview catalogue', () => {
  const wallet = createProfileWalletDemoState();
  assert.throws(() => wallet.simulateTopUp(1234), /tidak valid/);
  assert.equal(wallet.getBalance(), 500);
  assert.equal(wallet.getHistory().length, 0);
});

test('profile wallet preview does not include real payment or persistence integration', () => {
  const markup = renderProfileWalletPreview();
  assert.doesNotMatch(markup, /fetch\(|localStorage|indexedDB|payment gateway/i);
});
