import { renderIcon } from '../../design-system/icons.js';

const DEFAULT_DEMO_CREDITS = 500;
const TOP_UP_PACKAGES = Object.freeze([1000, 5000, 10000, 25000]);
const formatCredits = (value) => Number(value).toLocaleString('id-ID');

export function createProfileWalletDemoState(initialBalance = DEFAULT_DEMO_CREDITS) {
  let balance = Math.max(0, Math.floor(Number(initialBalance) || 0));
  const history = [];
  return {
    getBalance: () => balance,
    getHistory: () => history.map((entry) => ({ ...entry })),
    simulateTopUp(amount) {
      const credits = Number(amount);
      if (!TOP_UP_PACKAGES.includes(credits)) throw new Error('Paket kredit simulasi tidak valid.');
      balance += credits;
      const entry = { id: 'demo-' + (history.length + 1), type: 'top_up_demo', amount: credits, balanceAfter: balance, status: 'simulasi', createdAt: new Date().toISOString() };
      history.unshift(entry);
      return { ...entry };
    }
  };
}

export function renderProfileWalletPreview() {
  return `
    <section class="social-profile-wallet" data-profile-wallet aria-labelledby="profile-wallet-title">
      <div class="social-profile-wallet-heading">
        <div class="social-profile-wallet-title"><span class="social-profile-wallet-icon" aria-hidden="true">${renderIcon('sparkles')}</span><div><h2 id="profile-wallet-title">PLUITS Gift & Kredit</h2><p>Apresiasi untuk kreator dan teman Anda</p></div></div>
        <span class="social-profile-wallet-demo-tag">SIMULASI</span>
      </div>
      <div class="social-profile-wallet-balance"><div><span class="social-profile-wallet-eyebrow">Kredit Gift tersisa</span><strong data-wallet-balance>${formatCredits(DEFAULT_DEMO_CREDITS)}</strong><small>Kredit simulasi · bukan saldo uang</small></div><span class="social-profile-wallet-balance-mark" aria-hidden="true">${renderIcon('sparkles')}</span></div>
      <div class="social-profile-wallet-actions">
        <button type="button" class="social-profile-wallet-topup" data-wallet-open>${renderIcon('plus')}<span>Top up kredit</span></button>
        <button type="button" class="social-profile-wallet-history-toggle" data-wallet-history-toggle aria-expanded="false">${renderIcon('refresh')}<span>Riwayat</span></button>
      </div>
      <div class="social-profile-wallet-history" data-wallet-history hidden><p class="social-profile-wallet-history-empty" data-wallet-history-empty>Belum ada aktivitas simulasi.</p><ul data-wallet-history-list></ul></div>
      <p class="social-profile-wallet-disclaimer">Mode pratinjau. Belum ada pembayaran, pembelian kredit, transfer Gift, atau pencairan uang sungguhan.</p>
      <div class="social-profile-wallet-dialog" data-wallet-dialog hidden>
        <section class="social-profile-wallet-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="wallet-dialog-title">
          <header><div><span class="social-profile-wallet-dialog-kicker">PLUITS WALLET</span><h3 id="wallet-dialog-title">Isi Kredit Gift</h3><p>Pilih jumlah kredit untuk mencoba alur top up.</p></div><button type="button" data-wallet-close aria-label="Tutup">${renderIcon('close')}</button></header>
          <div class="social-profile-wallet-package-list" role="group" aria-label="Paket kredit simulasi">
            ${TOP_UP_PACKAGES.map((amount, index) => `<button type="button" class="social-profile-wallet-package${index === 1 ? ' is-selected' : ''}" data-wallet-package="${amount}" aria-pressed="${index === 1}"><strong>${formatCredits(amount)}</strong><span>Kredit simulasi</span></button>`).join('')}
          </div>
          <div class="social-profile-wallet-payment-note"><strong>Metode pembayaran belum tersedia</strong><span>Integrasi pembayaran akan diaktifkan setelah backend dan aturan ekonomi PLUITS siap.</span></div>
          <div class="social-profile-wallet-dialog-summary"><span>Pilihan Anda</span><strong data-wallet-selected-label>5.000 kredit</strong></div>
          <button type="button" class="social-profile-wallet-confirm" data-wallet-simulate>Simulasikan top up</button>
          <p class="social-profile-wallet-dialog-footnote">Tombol ini hanya menambahkan kredit uji di halaman saat ini. Tidak ada uang yang ditagihkan.</p>
          <div class="social-profile-wallet-feedback" data-wallet-feedback role="status" aria-live="polite" hidden></div>
        </section>
      </div>
    </section>`;
}

export function mountProfileWalletPreview({ root, initialBalance = DEFAULT_DEMO_CREDITS } = {}) {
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
  let selectedAmount = 5000;
  const updateBalance = () => { if (balanceNode) balanceNode.textContent = formatCredits(state.getBalance()); };
  const closeDialog = () => { dialog.hidden = true; wallet.querySelector('[data-wallet-open]')?.focus(); };
  const renderHistory = () => {
    const entries = state.getHistory();
    historyEmpty.hidden = entries.length > 0;
    historyList.innerHTML = entries.map((entry) => `<li><span><strong>Top up kredit (simulasi)</strong><small>${new Date(entry.createdAt).toLocaleString('id-ID')}</small></span><b>+${formatCredits(entry.amount)}</b></li>`).join('');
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
      selectedLabel.textContent = formatCredits(selectedAmount) + ' kredit';
      feedback.hidden = true;
      return;
    }
    const simulate = event.target.closest('[data-wallet-simulate]');
    if (simulate && wallet.contains(simulate)) {
      const entry = state.simulateTopUp(selectedAmount);
      updateBalance();
      renderHistory();
      feedback.textContent = 'Simulasi berhasil: +' + formatCredits(entry.amount) + ' kredit uji. Tidak ada pembayaran yang diproses.';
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
