import test from 'node:test';
import assert from 'node:assert/strict';
import { createProfileWalletDemoState, renderProfileWalletPreview } from '../../src/features/social/profile-wallet-preview.js';

test('profile Koin module explains the balance and owner-only locked wallet entry', () => {
  const markup = renderProfileWalletPreview();
  assert.match(markup, /Koin PLUITS/);
  assert.match(markup, /Saldo Koin/);
  assert.match(markup, /1 Koin = Rp1\.000/);
  assert.match(markup, /Top Up Koin/);
  assert.match(markup, /Dompet Digital/);
  assert.match(markup, /Dompet Rupiah/);
  assert.match(markup, /social-profile-wallet-cta-coin/);
  assert.match(markup, /social-profile-wallet-package-coin/);
  assert.match(markup, /Terkunci/);
  assert.match(markup, /Pilih metode pembayaran/);
  assert.match(markup, /Virtual Account/);\n  assert.match(markup, /social-profile-wallet-payment-primary/);\n  assert.match(markup, /data-wallet-more-toggle/);\n  assert.match(markup, /data-wallet-custom-amount/);
  assert.match(markup, /QRIS/);
  assert.match(markup, /DANA/);
  assert.match(markup, /GoPay/);
  assert.match(markup, /OVO/);
  assert.match(markup, /ShopeePay/);
  assert.match(markup, /Semua metode masih terkunci/);
  assert.match(markup, /Simulasikan Top Up/);
  assert.match(markup, /Tidak ada uang yang ditagihkan/);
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
  assert.equal(wallet.getHistory().length, 1);
});

test('Koin wallet accepts custom whole-number top-up amounts', () => {\n  const wallet = createProfileWalletDemoState();\n  const entry = wallet.simulateTopUp(7);\n  assert.equal(entry.amount, 7);\n  assert.equal(entry.priceIdr, 7000);\n  assert.equal(wallet.getBalance(), 7);\n});\n\ntest('Koin wallet rejects invalid custom top-up amounts', () => {
  const wallet = createProfileWalletDemoState();
  assert.throws(() => wallet.simulateTopUp(0), /bilangan bulat/);\n  assert.throws(() => wallet.simulateTopUp(1.5), /bilangan bulat/);
  assert.equal(wallet.getBalance(), 0);
  assert.equal(wallet.getHistory().length, 0);
});

test('profile wallet preview does not include real payment or persistence integration', () => {
  const markup = renderProfileWalletPreview();
  assert.doesNotMatch(markup, /fetch\(|localStorage|indexedDB|payment gateway/i);
});
