import { renderIcon } from '../../design-system/icons.js';

const DEFAULT_DEMO_COINS = 0;
const COIN_VALUE_IDR = 1000;
const TOP_UP_PACKAGES = Object.freeze([10, 25, 50, 100, 500]);
const formatNumber = (value) => Number(value).toLocaleString('id-ID');
const formatRupiah = (value) => 'Rp' + formatNumber(value);

export function createProfileWalletDemoState(initialBalance = DEFAULT_DEMO_COINS) {
  let balance = Math.max(0, Math.floor(Number(initialBalance) || 0));
  const history = [];
  return {
    getBalance: () => balance,
    getHistory: () => history.map((entry) => ({ ...entry })),
    simulateTopUp(amount) {
      const coins = Number(amount);
      if (!TOP_UP_PACKAGES.includes(coins)) throw new Error('Paket Koin simulasi tidak valid.');
      balance += coins;
      const entry = {
        id: 'demo-' + (history.length + 1),
        type: 'top_up_demo',
        amount: coins,
        priceIdr: coins * COIN_VALUE_IDR,
        balanceAfter: balance,
        status: 'simulasi',
        createdAt: new Date().toISOString()
      };
      history.unshift(entry);
      return { ...entry };
    }
  };
}

export function renderProfileWalletPreview() {
  return `
    <section class="social-profile-wallet" data-profile-wallet aria-labelledby="profile-wallet-title">
      <div class="social-profile-wallet-heading">
        <div class="social-profile-wallet-title"><span class="social-profile-wallet-icon" aria-hidden="true">${renderIcon('sparkles')}</span><div><h2 id="profile-wallet-title">Koin PLUITS</h2><p>Beli Koin untuk mengirim Gift kepada kreator.</p></div></div>
        <span class="social-profile-wallet-preview-tag">PRATINJAU</span>
      </div>
      <div class="social-profile-wallet-balance">
        <div><span class="social-profile-wallet-eyebrow">Saldo Koin</span><strong data-wallet-balance>0</strong><small>1 Koin = Rp1.000</small></div>
        <span class="social-profile-wallet-balance-mark" aria-hidden="true">${renderIcon('sparkles')}</span>
      </div>
      <div class="social-profile-wallet-actions">
        <button type="button" class="social-profile-wallet-topup" data-wallet-open>${renderIcon('plus')}<span>Top Up Koin</span><span class="social-profile-wallet-cta-coin" aria-hidden="true">${renderIcon('coin')}</span></button>
        <button type="button" class="social-profile-wallet-history-toggle" data-wallet-history-toggle aria-expanded="false">${renderIcon('refresh')}<span>Riwayat</span></button>
      </div>
      <div class="social-profile-wallet-history" data-wallet-history hidden>
        <p class="social-profile-wallet-history-empty" data-wallet-history-empty>Belum ada aktivitas Koin.</p>
        <ul data-wallet-history-list></ul>
      </div>
      <p class="social-profile-wallet-disclaimer">Pratinjau front-end. Top Up hanya simulasi; belum ada pembayaran atau saldo produksi.</p>
      <section class="social-profile-wallet-locked" aria-label="Dompet Digital belum tersedia">
        <span class="social-profile-wallet-locked-icon" aria-hidden="true">${renderIcon('lock')}</span>
        <span class="social-profile-wallet-locked-copy"><strong>Dompet Digital</strong><small>Fitur ini belum dibuka</small></span>
        <span class="social-profile-wallet-lock-label">Terkunci</span>
      </section>
      <section class="social-profile-wallet-locked" aria-label="Dompet Rupiah dalam pengembangan">
        <span class="social-profile-wallet-locked-icon" aria-hidden="true">${renderIcon('wallet')}</span>
        <span class="social-profile-wallet-locked-copy"><strong>Dompet Rupiah</strong><small>Simpan dan kelola saldo Rupiah · Dalam pengembangan</small></span>
        <span class="social-profile-wallet-lock-label">${renderIcon('lock')}</span>
      </section>
      <div class="social-profile-wallet-dialog" data-wallet-dialog hidden>
        <section class="social-profile-wallet-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="wallet-dialog-title">
          <header><div><span class="social-profile-wallet-dialog-kicker">PLUITS COINS</span><h3 id="wallet-dialog-title">Top Up Koin</h3><p>Pilih paket Koin untuk mencoba alur pengisian saldo.</p></div><button type="button" data-wallet-close aria-label="Tutup">${renderIcon('plus')}</button></header>
          <div class="social-profile-wallet-package-list" role="group" aria-label="Paket Koin simulasi">
            ${TOP_UP_PACKAGES.map((coins, index) => `<button type="button" class="social-profile-wallet-package${index === 2 ? ' is-selected' : ''}" data-wallet-package="${coins}" aria-pressed="${index === 2}"><strong><span class="social-profile-wallet-package-coin" aria-hidden="true">${renderIcon('coin')}</span><span class="social-profile-wallet-package-amount">${formatNumber(coins)} Koin</span></strong><span>${formatRupiah(coins * COIN_VALUE_IDR)}</span></button>`).join('')}
          </div>
          <section class="social-profile-wallet-payment-methods" aria-labelledby="wallet-payment-title">
            <div class="social-profile-wallet-payment-heading"><strong id="wallet-payment-title">Pilih metode pembayaran</strong><small>Pratinjau metode · belum aktif</small></div>
            <div class="social-profile-wallet-payment-grid">
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-bank">VA</span><span><strong>Virtual Account</strong><small>Transfer bank</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-qris">${renderIcon('qrCode')}</span><span><strong>QRIS</strong><small>Pembayaran QR</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-dana">D</span><span><strong>DANA</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-gopay">G</span><span><strong>GoPay</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-ovo">O</span><span><strong>OVO</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-spay">S</span><span><strong>ShopeePay</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
            </div>
            <p class="social-profile-wallet-payment-caption">Semua metode masih terkunci. Belum ada transaksi atau penagihan yang diproses.</p>
          </section>
          <div class="social-profile-wallet-dialog-summary"><span>Total simulasi</span><strong data-wallet-selected-label>Rp50.000</strong></div>
          <button type="button" class="social-profile-wallet-confirm" data-wallet-simulate>Simulasikan Top Up</button>
          <p class="social-profile-wallet-dialog-footnote">Tidak ada uang yang ditagihkan. Koin simulasi hanya berlaku selama halaman ini terbuka.</p>
          <div class="social-profile-wallet-feedback" data-wallet-feedback role="status" aria-live="polite" hidden></div>
        </section>
      </div>
    </section>`;
}

export function mountProfileWalletPreview({ root, initialBalance = DEFAULT_DEMO_COINS } = {}) {
  const wallet = root?.querySelector('[data-profile-wallet]');
  if (!wallet) return () => {};
  const state = createProfileWalletDemoState(initialBalance);
  const balanceNode = wallet.querySelector('[data-wallet-balance]');
  const dialog = wallet.querySelector('[data-wallet-dialog]');
  const selectedLabel = wallet.querySelector('[data-wallet-selected-label]');
  const feedback = wallet.querySelector('[data-wallet-feedback]');
  const historyPanel = wallet.querySelector('[data-wallet-history]');
  const historyList = wallet.querySelector('[data-wallet-history-list]');
  const historyEmpty = wallet.querySelector('[data-wallet-history-empty]');
  let selectedAmount = 50;
  const updateBalance = () => { if (balanceNode) balanceNode.textContent = formatNumber(state.getBalance()); };
  const closeDialog = () => { dialog.hidden = true; wallet.querySelector('[data-wallet-open]')?.focus(); };
  const renderHistory = () => {
    const entries = state.getHistory();
    historyEmpty.hidden = entries.length > 0;
    historyList.innerHTML = entries.map((entry) => `<li><span><strong>Top Up Koin (simulasi)</strong><small>${new Date(entry.createdAt).toLocaleString('id-ID')} · ${formatRupiah(entry.priceIdr)}</small></span><b>+${formatNumber(entry.amount)} Koin</b></li>`).join('');
  };
  const onClick = (event) => {
    const open = event.target.closest('[data-wallet-open]');
    if (open && wallet.contains(open)) { dialog.hidden = false; feedback.hidden = true; wallet.querySelector('[data-wallet-close]')?.focus(); return; }
    if (event.target.closest('[data-wallet-close]') || event.target === dialog) { closeDialog(); return; }
    const packageButton = event.target.closest('[data-wallet-package]');
    if (packageButton && wallet.contains(packageButton)) {
      selectedAmount = Number(packageButton.dataset.walletPackage);
      wallet.querySelectorAll('[data-wallet-package]').forEach((button) => {
        const active = button === packageButton;
        button.classList.toggle('is-selected', active);
        button.setAttribute('aria-pressed', String(active));
      });
      selectedLabel.textContent = formatRupiah(selectedAmount * COIN_VALUE_IDR);
      feedback.hidden = true;
      return;
    }
    const simulate = event.target.closest('[data-wallet-simulate]');
    if (simulate && wallet.contains(simulate)) {
      const entry = state.simulateTopUp(selectedAmount);
      updateBalance();
      renderHistory();
      feedback.textContent = 'Simulasi berhasil: +' + formatNumber(entry.amount) + ' Koin (' + formatRupiah(entry.priceIdr) + '). Tidak ada pembayaran yang diproses.';
      feedback.hidden = false;
      return;
    }
    const historyToggle = event.target.closest('[data-wallet-history-toggle]');
    if (historyToggle && wallet.contains(historyToggle)) {
      const expanded = historyToggle.getAttribute('aria-expanded') !== 'true';
      historyToggle.setAttribute('aria-expanded', String(expanded));
      historyPanel.hidden = !expanded;
    }
  };
  const onKeydown = (event) => { if (event.key === 'Escape' && !dialog.hidden) closeDialog(); };
  wallet.addEventListener('click', onClick);
  wallet.addEventListener('keydown', onKeydown);
  updateBalance();
  renderHistory();
  return () => { wallet.removeEventListener('click', onClick); wallet.removeEventListener('keydown', onKeydown); };
}
