export const MESSAGING_PRICING_LIMITS = Object.freeze({
  regular: Object.freeze({ label: 'Reguler', messageMin: 500 }),
  silver: Object.freeze({ label: 'Silver', messageMin: 1000 }),
  gold: Object.freeze({ label: 'Gold', messageMin: 1500 }),
  platinum: Object.freeze({ label: 'Platinum', messageMin: null }),
  priority: Object.freeze({ label: 'PLUITS Priority', messageMin: null })
});

export function getMessagingPricingPolicy(level = 'regular') {
  const key = String(level || 'regular').toLowerCase().replace(/[\s-]+/g, '');
  const normalized = key === 'pluitspriority' ? 'priority' : key;
  const known = MESSAGING_PRICING_LIMITS[normalized] || MESSAGING_PRICING_LIMITS.regular;
  return {
    level: known.label,
    messageMin: known.messageMin,
    messageMax: 10000,
    voiceCallMin: 1000,
    voiceCallMax: 100000,
    videoCallMin: 2000,
    videoCallMax: 100000,
    higherTierNeedsPolicy: known.messageMin === null
  };
}

const rupiah = value => 'Rp' + Number(value).toLocaleString('id-ID');
const escapeHtml = value => String(value ?? '').replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));

export function renderMessagingPricingSettings({ level = 'regular', pricing = {} } = {}) {
  const policy = getMessagingPricingPolicy(level);
  const messageMin = policy.messageMin ?? 500;
  const values = {
    message: Number(pricing.message) || messageMin,
    voiceMessage: Number(pricing.voiceMessage) || messageMin,
    voiceCallPerMinute: Number(pricing.voiceCallPerMinute) || policy.voiceCallMin,
    videoCallPerMinute: Number(pricing.videoCallPerMinute) || policy.videoCallMin
  };
  const field = (name, title, description, min, max, value, suffix) =>
    '<label class="social-message-price-field">' +
      '<span class="social-message-price-copy"><strong>' + escapeHtml(title) + '</strong><small>' + escapeHtml(description) + '</small></span>' +
      '<span class="social-message-price-input"><span>Rp</span><input type="number" name="' + name + '" min="' + min + '" max="' + max + '" step="1" value="' + escapeHtml(value) + '" inputmode="numeric" required /><small>' + suffix + '</small></span>' +
    '</label>';
  const messageLimitText = policy.higherTierNeedsPolicy
    ? 'Batas minimum untuk level ini akan mengikuti kebijakan level PLUITS yang ditetapkan.'
    : 'Minimum level ' + policy.level + ': ' + rupiah(policy.messageMin) + ' · Maksimum: ' + rupiah(policy.messageMax);
  return [
    '<form class="social-settings-form social-message-pricing-form" data-settings-form="communication">',
    '<div class="social-message-tier-note"><strong>Level akun: ' + escapeHtml(policy.level) + '</strong><span>' + messageLimitText + '</span></div>',
    '<label class="social-message-access-field"><span><strong>Permintaan pesan dari non-kontak</strong><small>Kontak yang sudah diterima tetap dapat mengirim pesan tanpa tarif.</small></span><select name="messageAccess"><option value="everyone" ' + ((pricing.messageAccess || 'everyone') === 'everyone' ? 'selected' : '') + '>Semua pengguna · sesuai tarif</option><option value="contacts">Kontak saja</option><option value="nobody">Tidak menerima</option></select></label>',
    field('message', 'Pesan teks, gambar & video', 'Satu tarif untuk setiap pesan yang dikirim.', messageMin, policy.messageMax, values.message, 'per pesan'),
    field('voiceMessage', 'Pesan suara', 'Tarif untuk setiap pesan suara yang dikirim.', messageMin, policy.messageMax, values.voiceMessage, 'per pesan suara'),
    '<div class="social-message-pricing-divider"></div>',
    '<label class="social-message-access-field"><span><strong>Telepon dari non-kontak</strong><small>Kontak yang sudah diterima mengikuti izin panggilan pribadi Anda.</small></span><select name="callAccess"><option value="everyone" ' + ((pricing.callAccess || 'everyone') === 'everyone' ? 'selected' : '') + '>Semua pengguna · sesuai tarif</option><option value="contacts">Kontak saja</option><option value="nobody">Tidak menerima</option></select></label>',
    field('voiceCallPerMinute', 'Telepon suara', 'Biaya dihitung per menit setelah panggilan tersambung.', policy.voiceCallMin, policy.voiceCallMax, values.voiceCallPerMinute, 'per menit'),
    field('videoCallPerMinute', 'Video call', 'Biaya dihitung per menit setelah video call tersambung.', policy.videoCallMin, policy.videoCallMax, values.videoCallPerMinute, 'per menit'),
    '<p class="social-message-price-safety">Tarif ditampilkan kepada pengirim sebelum mereka menyetujui komunikasi. Tidak ada biaya untuk kontak yang sudah diterima. Pengaturan ini hanya tersimpan di browser pada tahap pratinjau.</p>',
    '<button class="social-settings-save" type="submit">Simpan tarif komunikasi</button>',
    '</form>'
  ].join('');
}
