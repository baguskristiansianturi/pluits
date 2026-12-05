import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileWalletDemoState, renderProfileWalletPreview } from '../../src/features/social/profile-wallet-preview.js';

test('profile Koin module includes an active wallet dashboard', () => {
  const markup = renderProfileWalletPreview();
  assert.match(markup, /Koin PLUITS/);
  assert.match(markup, /Saldo Koin/);
  assert.match(markup, /1 Koin = Rp1\.000/);
  assert.match(markup, /Top Up Koin/);
  assert.match(markup, /social-profile-wallet-coin-spin/);
  assert.match(markup, /social-profile-wallet-package-coin/);
  assert.match(markup, /Dompet PLUITS/);
  assert.match(markup, /data-wallet-action="withdraw"/);
  assert.match(markup, /data-wallet-action="transfer"/);
  assert.match(markup, /data-wallet-action="topup"/);
  assert.match(markup, /Riwayat Dompet/);
  assert.match(markup, /data-coin-card-toggle/);
  assert.match(markup, /data-wallet-card-toggle/);
  assert.match(markup, /data-coin-content/);
  assert.match(markup, /data-wallet-content hidden/);
  assert.match(markup, /data-history-status="success"/);
  assert.match(markup, /data-history-status="failed"/);
  assert.match(markup, /data-wallet-kind="in"/);
  assert.match(markup, /data-wallet-kind="out"/);
  assert.match(markup, /data-wallet-kind="transfer"/);
  assert.match(markup, /Pilih metode pembayaran/);
  assert.match(markup, /Virtual Account/);
  assert.match(markup, /social-profile-wallet-payment-primary/);
  assert.match(markup, /data-wallet-more-toggle/);
  assert.match(markup, /data-wallet-custom-amount/);
  assert.match(markup, /QRIS/);
  assert.match(markup, /DANA/);
  assert.match(markup, /GoPay/);
  assert.match(markup, /OVO/);
  assert.match(markup, /ShopeePay/);
  assert.match(markup, /Semua metode masih terkunci/);
  assert.match(markup, /Simulasikan Top Up/);
  assert.match(markup, /Tidak ada uang yang ditagihkan/);
});

test('Koin history excludes withdrawals while wallet history owns cash transactions', () => {
  const wallet = createProfileWalletDemoState();
  const entries = wallet.getHistory();
  assert.deepEqual(new Set(entries.map((entry) => entry.type)), new Set(['top_up', 'received', 'sent', 'conversion']));
  assert.ok(entries.every((entry) => entry.type !== 'withdrawal'));
  const walletEntries = wallet.getWalletHistory();
  assert.deepEqual(new Set(walletEntries.map((entry) => entry.type)), new Set(['withdrawal', 'transfer', 'top_up', 'payment', 'conversion']));
  assert.deepEqual(new Set(entries.map((entry) => entry.status)), new Set(['success', 'failed']));
  assert.ok(entries.every((entry) => entry.reference && entry.createdAt && entry.title));
});

test('Koin top-up simulation follows the approved preview conversion and stays in memory', () => {
  const wallet = createProfileWalletDemoState();
  assert.equal(wallet.getBalance(), 0);
  const entry = wallet.simulateTopUp(100);
  assert.equal(wallet.getBalance(), 100);
  assert.equal(entry.amount, 100);
  assert.equal(entry.priceIdr, 100000);
  assert.equal(entry.balanceAfter, 100);
  assert.equal(entry.status, 'simulasi');
  assert.equal(entry.type, 'top_up_demo');
  assert.equal(wallet.getHistory().length, 6);
});

test('Koin wallet accepts custom whole-number top-up amounts', () => {
  const wallet = createProfileWalletDemoState();
  const entry = wallet.simulateTopUp(7);
  assert.equal(entry.amount, 7);
  assert.equal(entry.priceIdr, 7000);
  assert.equal(wallet.getBalance(), 7);
});

test('Koin wallet rejects invalid custom top-up amounts', () => {
  const wallet = createProfileWalletDemoState();
  assert.throws(() => wallet.simulateTopUp(0), /bilangan bulat/);
  assert.throws(() => wallet.simulateTopUp(1.5), /bilangan bulat/);
  assert.equal(wallet.getBalance(), 0);
  assert.equal(wallet.getHistory().length, 5);
});

test('profile wallet preview does not include real payment or persistence integration', () => {
  const markup = renderProfileWalletPreview();
  assert.doesNotMatch(markup, /fetch\(|localStorage|indexedDB|payment gateway/i);
});
