import { renderIcon } from '../../design-system/icons.js';

const DEFAULT_DEMO_COINS = 0;
const COIN_VALUE_IDR = 1000;
const TOP_UP_PACKAGES = Object.freeze([10, 25, 50, 100, 500]);
const formatNumber = (value) => Number(value).toLocaleString('id-ID');
const formatRupiah = (value) => 'Rp' + formatNumber(value);

export function createProfileWalletDemoState(initialBalance = DEFAULT_DEMO_COINS) {
  let balance = Math.max(0, Math.floor(Number(initialBalance) || 0));
  const now = Date.now();
  const history = [
    { id: 'sample-5', type: 'conversion', title: 'Konversi Koin', detail: 'Koin ke Saldo Rupiah', amount: 100, unit: 'Koin', direction: 'out', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(), reference: 'CV-PLT-26005' },
    { id: 'sample-4', type: 'sent', title: 'Koin Keluar', detail: 'Kepada @temanpluits', amount: 25, unit: 'Koin', direction: 'out', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(), reference: 'TR-PLT-26004' },
    { id: 'sample-3', type: 'received', title: 'Koin Masuk', detail: 'Dari @sahabatpluits', amount: 50, unit: 'Koin', direction: 'in', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 30).toISOString(), reference: 'TR-PLT-26003' },
    { id: 'sample-2', type: 'top_up', title: 'Top Up Koin', detail: 'QRIS', amount: 50, paymentAmount: 50000, unit: 'Koin', direction: 'in', status: 'failed', createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(), reference: 'TP-PLT-26002' },
    { id: 'sample-1', type: 'top_up', title: 'Top Up Koin', detail: 'Virtual Account', amount: 100, paymentAmount: 100000, unit: 'Koin', direction: 'in', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 72).toISOString(), reference: 'TP-PLT-26001' }
  ];
  const walletHistory = [
    { id: 'wallet-5', type: 'conversion', title: 'Konversi Koin', detail: '100 Koin masuk ke Saldo Rupiah', amount: 75000, unit: 'IDR', direction: 'in', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(), reference: 'CV-PLT-26005' },
    { id: 'wallet-4', type: 'withdrawal', title: 'Withdraw', detail: 'Ke rekening bank', amount: 75000, unit: 'IDR', direction: 'out', status: 'processing', createdAt: new Date(now - 1000 * 60 * 18).toISOString(), reference: 'WD-PLT-26006' },
    { id: 'wallet-3', type: 'transfer', title: 'Transfer', detail: 'Ke @sahabatpluits', amount: 25000, unit: 'IDR', direction: 'out', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 8).toISOString(), reference: 'TRF-PLT-26003' },
    { id: 'wallet-2', type: 'top_up', title: 'Top Up', detail: 'Virtual Account', amount: 100000, unit: 'IDR', direction: 'in', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 30).toISOString(), reference: 'WTP-PLT-26002' },
    { id: 'wallet-1', type: 'payment', title: 'Pembayaran', detail: 'Contoh pembayaran PLUITS', amount: 15000, unit: 'IDR', direction: 'out', status: 'success', createdAt: new Date(now - 1000 * 60 * 60 * 42).toISOString(), reference: 'PAY-PLT-26001' }
  ];
  return {
    getBalance: () => balance,
    getHistory: () => history.map((entry) => ({ ...entry })),
    getWalletHistory: () => walletHistory.map((entry) => ({ ...entry })),
    simulateTopUp(amount) {
      const coins = Number(amount);
      if (!Number.isSafeInteger(coins) || coins < 1 || coins > Math.floor(Number.MAX_SAFE_INTEGER / COIN_VALUE_IDR)) throw new Error('Jumlah Koin harus berupa bilangan bulat antara 1 dan 1.000.000.');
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
      <section class="social-profile-wallet-card is-expanded" data-coin-card>
        <button type="button" class="social-profile-wallet-card-toggle" data-coin-card-toggle aria-expanded="true" aria-controls="wallet-coin-content">
          <span class="social-profile-wallet-card-icon">${renderIcon('sparkles')}</span><span class="social-profile-wallet-card-title"><strong>Koin PLUITS</strong><small>Saldo Koin · Beli Koin untuk mengirim Gift</small></span><span class="social-profile-wallet-card-chevron">${renderIcon('chevronDown')}</span>
        </button>
        <div class="social-profile-wallet-card-content" id="wallet-coin-content" data-coin-content>
          <div class="social-profile-wallet-balance">
            <div><span class="social-profile-wallet-eyebrow">Saldo Koin</span><strong data-wallet-balance>0</strong><small>1 Koin = Rp1.000</small></div>
            <span class="social-profile-wallet-balance-mark" aria-hidden="true">${renderIcon('sparkles')}</span>
          </div>
          <div class="social-profile-wallet-actions">
            <button type="button" class="social-profile-wallet-topup" data-wallet-open>${renderIcon('plus')}<span>Top Up Koin</span><span class="social-profile-wallet-cta-coin" aria-hidden="true">${renderIcon('coin')}</span></button>
            <button type="button" class="social-profile-wallet-history-toggle" data-wallet-history-toggle aria-expanded="false">${renderIcon('refresh')}<span>Riwayat</span></button>
          </div>
          <div class="social-profile-wallet-history" data-wallet-history hidden>
            <div class="social-profile-wallet-filter-row" aria-label="Filter status transaksi Koin">
              <button type="button" data-history-status="all" aria-pressed="true">Semua</button><button type="button" data-history-status="success" aria-pressed="false">Berhasil</button><button type="button" data-history-status="failed" aria-pressed="false">Gagal</button><button type="button" data-history-status="processing" aria-pressed="false">Diproses</button>
            </div>
            <div class="social-profile-wallet-filter-row" aria-label="Filter jenis transaksi Koin">
              <button type="button" data-history-kind="all" aria-pressed="true">Semua</button><button type="button" data-history-kind="in" aria-pressed="false">Koin Masuk</button><button type="button" data-history-kind="out" aria-pressed="false">Koin Keluar</button>
            </div>
            <p class="social-profile-wallet-history-empty" data-wallet-history-empty>Belum ada aktivitas Koin.</p>
            <ul data-wallet-history-list></ul>
          </div>
          <p class="social-profile-wallet-disclaimer">Pratinjau front-end. Top Up hanya simulasi; belum ada pembayaran atau saldo produksi.</p>
        </div>
      </section>
      <section class="social-profile-wallet-card" data-wallet-card>
        <button type="button" class="social-profile-wallet-card-toggle" data-wallet-card-toggle aria-expanded="false" aria-controls="wallet-rupiah-content">
          <span class="social-profile-wallet-card-icon">${renderIcon('wallet')}</span><span class="social-profile-wallet-card-title"><strong>Dompet PLUITS</strong><small>Saldo Rupiah · Pembayaran dan pengelolaan dana</small></span><span class="social-profile-wallet-card-chevron">${renderIcon('chevronDown')}</span>
        </button>
        <div class="social-profile-wallet-card-content" id="wallet-rupiah-content" data-wallet-content hidden>
          <div class="social-profile-wallet-account">
            <div class="social-profile-wallet-account-heading"><span class="social-profile-wallet-locked-icon" aria-hidden="true">${renderIcon('wallet')}</span><span><strong>Saldo Rupiah</strong><small>Dompet digital PLUITS</small></span><b>AKTIF</b></div>
            <strong class="social-profile-wallet-rupiah" data-wallet-rupiah>Rp0</strong>
            <div class="social-profile-wallet-account-actions">
              <button type="button" data-wallet-action="withdraw">${renderIcon('arrow')}<span>Withdraw</span></button>
              <button type="button" data-wallet-action="transfer">${renderIcon('arrow')}<span>Transfer</span></button>
              <button type="button" data-wallet-action="topup">${renderIcon('plus')}<span>Top Up</span></button>
            </div>
            <button type="button" class="social-profile-wallet-history-toggle" data-wallet-ledger-toggle aria-expanded="false">${renderIcon('fileText')}<span>Riwayat Dompet</span>${renderIcon('chevronDown')}</button>
            <div class="social-profile-wallet-history" data-wallet-ledger hidden>
              <div class="social-profile-wallet-filter-row" aria-label="Filter status transaksi Dompet">
                <button type="button" data-wallet-status="all" aria-pressed="true">Semua</button><button type="button" data-wallet-status="success" aria-pressed="false">Berhasil</button><button type="button" data-wallet-status="failed" aria-pressed="false">Gagal</button><button type="button" data-wallet-status="processing" aria-pressed="false">Diproses</button>
              </div>
              <div class="social-profile-wallet-filter-row" aria-label="Filter jenis transaksi Dompet">
                <button type="button" data-wallet-kind="all" aria-pressed="true">Semua</button><button type="button" data-wallet-kind="in" aria-pressed="false">Uang Masuk</button><button type="button" data-wallet-kind="out" aria-pressed="false">Uang Keluar</button><button type="button" data-wallet-kind="transfer" aria-pressed="false">Transfer</button>
              </div>
              <p class="social-profile-wallet-history-empty" data-wallet-ledger-empty>Belum ada aktivitas Dompet.</p><ul data-wallet-ledger-list></ul>
            </div>
            <p class="social-profile-wallet-account-note">Tampilan dompet sudah disiapkan. Withdraw, transfer, top up, dan pembayaran belum memproses uang sungguhan.</p><p class="social-profile-wallet-account-feedback" data-wallet-account-feedback role="status" aria-live="polite" hidden></p>
          </div>
        </div>
      </section>
      <div class="social-profile-wallet-dialog" data-wallet-dialog hidden>
        <section class="social-profile-wallet-dialog-panel" role="dialog" aria-modal="true" aria-labelledby="wallet-dialog-title">
          <header><div><span class="social-profile-wallet-dialog-kicker">PLUITS COINS</span><h3 id="wallet-dialog-title">Top Up Koin</h3><p>Pilih paket Koin untuk mencoba alur pengisian saldo.</p></div><button type="button" data-wallet-close aria-label="Tutup">${renderIcon('plus')}</button></header>
          <div class="social-profile-wallet-package-list" role="group" aria-label="Paket Koin simulasi">
            ${TOP_UP_PACKAGES.map((coins, index) => `<button type="button" class="social-profile-wallet-package${index === 2 ? ' is-selected' : ''}" data-wallet-package="${coins}" aria-pressed="${index === 2}"><strong><span class="social-profile-wallet-package-coin" aria-hidden="true">${renderIcon('coin')}</span><span class="social-profile-wallet-package-amount">${formatNumber(coins)} Koin</span></strong><span>${formatRupiah(coins * COIN_VALUE_IDR)}</span></button>`).join('')}
          </div>
          <label class="social-profile-wallet-custom-amount"><span>Atau masukkan jumlah Koin sendiri</span><div><input type="number" inputmode="numeric" min="1"  step="1" value="50" data-wallet-custom-amount aria-label="Jumlah Koin kustom"><span>Koin</span></div><small>1 Koin = Rp1.000 · Bebas tentukan jumlah Top Up</small></label>
          <section class="social-profile-wallet-payment-methods" aria-labelledby="wallet-payment-title">
            <div class="social-profile-wallet-payment-heading"><strong id="wallet-payment-title">Pilih metode pembayaran</strong><small>Pratinjau metode · belum aktif</small></div>
            <div class="social-profile-wallet-payment-grid social-profile-wallet-payment-primary">
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-bank">VA</span><span><strong>Virtual Account</strong><small>Transfer bank</small></span>${renderIcon('lock')}</div>
              <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-qris">${renderIcon('qrCode')}</span><span><strong>QRIS</strong><small>Pindai kode QR</small></span>${renderIcon('lock')}</div>
            </div>
            <div class="social-profile-wallet-payment-divider"></div>
            <button type="button" class="social-profile-wallet-more-methods" data-wallet-more-toggle aria-expanded="false"><span>Metode pembayaran lainnya</span>${renderIcon('chevronDown')}</button>
            <div class="social-profile-wallet-more-panel" data-wallet-more-panel hidden>
              <div class="social-profile-wallet-payment-grid">
                <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-dana">D</span><span><strong>DANA</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
                <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-gopay">G</span><span><strong>GoPay</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
                <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-ovo">O</span><span><strong>OVO</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
                <div class="social-profile-wallet-payment-method" aria-disabled="true"><span class="social-profile-wallet-payment-mark is-spay">S</span><span><strong>ShopeePay</strong><small>Dompet digital</small></span>${renderIcon('lock')}</div>
              </div>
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
  const walletLedger = wallet.querySelector('[data-wallet-ledger]');
  const walletLedgerList = wallet.querySelector('[data-wallet-ledger-list]');
  const walletLedgerEmpty = wallet.querySelector('[data-wallet-ledger-empty]');
  const walletAccountFeedback = wallet.querySelector('[data-wallet-account-feedback]');
  const coinContent = wallet.querySelector('[data-coin-content]');
  const walletContent = wallet.querySelector('[data-wallet-content]');
  const coinCard = wallet.querySelector('[data-coin-card]');
  const walletCard = wallet.querySelector('[data-wallet-card]');
  let coinStatusFilter = 'all', coinKindFilter = 'all', walletStatusFilter = 'all', walletKindFilter = 'all';
  let selectedAmount = 50;
  const customAmountInput = wallet.querySelector('[data-wallet-custom-amount]');
  const updateSelectedTotal = () => { selectedLabel.textContent = formatRupiah(selectedAmount * COIN_VALUE_IDR); };
  const updateBalance = () => { if (balanceNode) balanceNode.textContent = formatNumber(state.getBalance()); };
  const closeDialog = () => { dialog.hidden = true; wallet.querySelector('[data-wallet-open]')?.focus(); };
  const renderWalletHistory = () => {
    const entries = state.getWalletHistory().filter((entry) => (walletStatusFilter === 'all' || entry.status === walletStatusFilter) && (walletKindFilter === 'all' || (walletKindFilter === 'transfer' ? entry.type === 'transfer' : entry.direction === walletKindFilter)));
    walletLedgerEmpty.hidden = entries.length > 0;
    walletLedgerEmpty.textContent = entries.length ? '' : 'Tidak ada transaksi yang sesuai filter.';
    walletLedgerList.innerHTML = entries.map((entry) => {
      const icon = ({ withdrawal: 'arrow', transfer: 'arrow', top_up: 'plus', payment: 'fileText', conversion: 'refresh' })[entry.type] || 'wallet';
      const status = ({ success: 'Berhasil', failed: 'Gagal', processing: 'Diproses', cancelled: 'Dibatalkan', refunded: 'Dikembalikan' })[entry.status] || 'Diproses';
      const sign = entry.direction === 'out' ? '−' : '+';
      const detail = [entry.detail, new Date(entry.createdAt).toLocaleString('id-ID'), entry.reference].filter(Boolean).join(' · ');
      return `<li class="social-profile-wallet-history-item"><span class="social-profile-wallet-history-icon is-${entry.type}">${renderIcon(icon)}</span><span class="social-profile-wallet-history-copy"><strong>${entry.title}</strong><small>${detail}</small><em class="is-${entry.status}">${status}</em></span><b class="is-${entry.direction}">${sign}${formatRupiah(entry.amount)}</b></li>`;
    }).join('');
  };
  const renderHistory = () => {
    const entries = state.getHistory().filter((entry) => (coinStatusFilter === 'all' || entry.status === coinStatusFilter) && (coinKindFilter === 'all' || entry.direction === coinKindFilter));
    historyEmpty.hidden = entries.length > 0;
    historyEmpty.textContent = entries.length ? '' : 'Tidak ada transaksi yang sesuai filter.';
    historyList.innerHTML = entries.map((entry) => {
      const icon = ({ top_up: 'plus', top_up_demo: 'plus', received: 'arrow', sent: 'arrow', conversion: 'refresh' })[entry.type] || 'refresh';
      const status = ({ success: 'Berhasil', failed: 'Gagal', processing: 'Diproses', cancelled: 'Dibatalkan', refunded: 'Dikembalikan', simulasi: 'Simulasi' })[entry.status] || 'Diproses';
      const amount = entry.unit === 'IDR' ? formatRupiah(entry.amount) : formatNumber(entry.amount) + ' Koin';
      const sign = entry.direction === 'out' ? '−' : '+';
      const payment = entry.paymentAmount ? formatRupiah(entry.paymentAmount) : '';
      const detail = [entry.detail, payment, new Date(entry.createdAt).toLocaleString('id-ID'), entry.reference].filter(Boolean).join(' · ');
      return `<li class="social-profile-wallet-history-item"><span class="social-profile-wallet-history-icon is-${entry.type}">${renderIcon(icon)}</span><span class="social-profile-wallet-history-copy"><strong>${entry.title || 'Top Up Koin'}</strong><small>${detail}</small><em class="is-${entry.status}">${status}</em></span><b class="is-${entry.direction}">${entry.unit === 'IDR' && entry.type === 'top_up' ? '' : sign}${amount}</b></li>`;
    }).join('');
  };
  const setOpenCard = (which) => {
    const coinOpen = which === 'coin';
    coinContent.hidden = !coinOpen;
    walletContent.hidden = coinOpen;
    coinCard.classList.toggle('is-expanded', coinOpen);
    walletCard.classList.toggle('is-expanded', !coinOpen);
    wallet.querySelector('[data-coin-card-toggle]').setAttribute('aria-expanded', String(coinOpen));
    wallet.querySelector('[data-wallet-card-toggle]').setAttribute('aria-expanded', String(!coinOpen));
    historyPanel.hidden = true;
    walletLedger.hidden = true;
    wallet.querySelector('[data-wallet-history-toggle]').setAttribute('aria-expanded', 'false');
    wallet.querySelector('[data-wallet-ledger-toggle]').setAttribute('aria-expanded', 'false');
  };
  const onClick = (event) => {
    if (event.target.closest('[data-coin-card-toggle]')) { setOpenCard('coin'); return; }
    if (event.target.closest('[data-wallet-card-toggle]')) { setOpenCard('wallet'); return; }
    const coinStatus = event.target.closest('[data-history-status]');
    if (coinStatus) { coinStatusFilter = coinStatus.dataset.historyStatus; wallet.querySelectorAll('[data-history-status]').forEach((b) => b.setAttribute('aria-pressed', String(b === coinStatus))); renderHistory(); return; }
    const coinKind = event.target.closest('[data-history-kind]');
    if (coinKind) { coinKindFilter = coinKind.dataset.historyKind; wallet.querySelectorAll('[data-history-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b === coinKind))); renderHistory(); return; }
    const walletStatus = event.target.closest('[data-wallet-status]');
    if (walletStatus) { walletStatusFilter = walletStatus.dataset.walletStatus; wallet.querySelectorAll('[data-wallet-status]').forEach((b) => b.setAttribute('aria-pressed', String(b === walletStatus))); renderWalletHistory(); return; }
    const walletKind = event.target.closest('[data-wallet-kind]');
    if (walletKind) { walletKindFilter = walletKind.dataset.walletKind; wallet.querySelectorAll('[data-wallet-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b === walletKind))); renderWalletHistory(); return; }
    const open = event.target.closest('[data-wallet-open]');
    if (open && wallet.contains(open)) { setOpenCard('coin'); dialog.hidden = false; feedback.hidden = true; wallet.querySelector('[data-wallet-close]')?.focus(); return; }
    if (event.target.closest('[data-wallet-close]') || event.target === dialog) { closeDialog(); return; }
    const packageButton = event.target.closest('[data-wallet-package]');
    if (packageButton && wallet.contains(packageButton)) {
      selectedAmount = Number(packageButton.dataset.walletPackage);
      wallet.querySelectorAll('[data-wallet-package]').forEach((button) => {
        const active = button === packageButton;
        button.classList.toggle('is-selected', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (customAmountInput) customAmountInput.value = String(selectedAmount);
      updateSelectedTotal();
      feedback.hidden = true;
      return;
    }
    const moreToggle = event.target.closest('[data-wallet-more-toggle]');
    if (moreToggle && wallet.contains(moreToggle)) { const expanded = moreToggle.getAttribute('aria-expanded') !== 'true'; moreToggle.setAttribute('aria-expanded', String(expanded)); wallet.querySelector('[data-wallet-more-panel]').hidden = !expanded; moreToggle.querySelector('.ui-icon')?.classList.toggle('is-expanded', expanded); return; }
    const simulate = event.target.closest('[data-wallet-simulate]');
    if (simulate && wallet.contains(simulate)) {
      const typedAmount = Number(customAmountInput?.value);
      if (!Number.isSafeInteger(typedAmount) || typedAmount < 1 || typedAmount > Math.floor(Number.MAX_SAFE_INTEGER / COIN_VALUE_IDR)) { feedback.textContent = 'Masukkan jumlah Koin berupa angka bulat lebih dari 0.'; feedback.hidden = false; customAmountInput?.focus(); return; }
      selectedAmount = typedAmount;
      const entry = state.simulateTopUp(selectedAmount);
      updateBalance();
      renderHistory();
      feedback.textContent = 'Simulasi berhasil: +' + formatNumber(entry.amount) + ' Koin (' + formatRupiah(entry.priceIdr) + '). Tidak ada pembayaran yang diproses.';
      feedback.hidden = false;
      return;
    }
    const ledgerToggle = event.target.closest('[data-wallet-ledger-toggle]');
    if (ledgerToggle && wallet.contains(ledgerToggle)) { const expanded = ledgerToggle.getAttribute('aria-expanded') !== 'true'; ledgerToggle.setAttribute('aria-expanded', String(expanded)); walletLedger.hidden = !expanded; if (expanded) renderWalletHistory(); return; }
    const walletAction = event.target.closest('[data-wallet-action]');
    if (walletAction && wallet.contains(walletAction)) { const labels = { withdraw: 'Withdraw', transfer: 'Transfer', topup: 'Top Up' }; walletAccountFeedback.textContent = labels[walletAction.dataset.walletAction] + ' Dompet PLUITS akan tersedia setelah layanan transaksi diaktifkan. Ini masih pratinjau front-end; tidak ada saldo yang berubah.'; walletAccountFeedback.hidden = false; return; }
    const historyToggle = event.target.closest('[data-wallet-history-toggle]');
    if (historyToggle && wallet.contains(historyToggle)) {
      const expanded = historyToggle.getAttribute('aria-expanded') !== 'true';
      historyToggle.setAttribute('aria-expanded', String(expanded));
      historyPanel.hidden = !expanded;
    }
  };
  const onKeydown = (event) => { if (event.key === 'Escape' && !dialog.hidden) closeDialog(); };
  const onInput = (event) => { if (!event.target.matches('[data-wallet-custom-amount]')) return; const amount = Number(event.target.value); if (Number.isSafeInteger(amount) && amount >= 1 && amount <= Math.floor(Number.MAX_SAFE_INTEGER / COIN_VALUE_IDR)) { selectedAmount = amount; wallet.querySelectorAll('[data-wallet-package]').forEach((button) => { const active = Number(button.dataset.walletPackage) === selectedAmount; button.classList.toggle('is-selected', active); button.setAttribute('aria-pressed', String(active)); }); updateSelectedTotal(); feedback.hidden = true; } };
  wallet.addEventListener('input', onInput);
  wallet.addEventListener('click', onClick);
  wallet.addEventListener('keydown', onKeydown);
  updateBalance();
  renderHistory();
  renderWalletHistory();
  setOpenCard('coin');
  return () => { wallet.removeEventListener('input', onInput); wallet.removeEventListener('click', onClick); wallet.removeEventListener('keydown', onKeydown); };
}
