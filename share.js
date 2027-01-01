(function () {
  function buildShareText() {
    const title = (document.getElementById('modalTitle')?.textContent || 'Uygulama').trim();
    const badge = (document.getElementById('modalBadge')?.textContent || '').trim();
    const desc = (document.getElementById('modalFullDesc')?.textContent || '').trim().slice(0, 140);
    const links = Array.from(document.querySelectorAll('#modalActionArea a'));

    let groupLink = 'https://groups.google.com/g/12-test-14';
    let appLink = window.location.href;

    if (links.length >= 2) {
      groupLink = links[0].href;
      appLink = links[1].href;
    } else if (links.length === 1) {
      appLink = links[0].href;
    }
    const siteUrl = ['https:/', 'dadasa25-star.github.io', 'sertan-yazilim', ''].join('/');
    if (badge.includes('Kapalı Test')) {
      return `🚀 *${title}* (Sertan Yazılım Ortak Kapalı Test)\n` +
             `📝 ${desc}\n\n` +
             `📌 *1. Adım (Önce Ortak Google Test Grubuna Katıl):*\n${groupLink}\n\n` +
             `📲 *2. Adım (Uygulamayı İndir ve Test Et):*\n${appLink}\n\n` +
             `🤝 *Diğer uygulamalar ve karşılıklı 14 gün destek için:*\n${siteUrl}`;
    }
    return `🚀 *${title}* Google Play'de Yayında!\n📝 ${desc}\n\n📲 *İndirme Linki:*\n${appLink}\n\n🌐 *Sertan Yazılım Portalı:*\n${siteUrl}`;
  }
      window.shareAppWhatsApp = function () {
    const waBase = ['https:/', 'api' + '.whatsapp' + '.com', 'send?text='].join('/');
    window.open(waBase + encodeURIComponent(buildShareText()), '_blank');
  };
  window.copyAppInvite = function (btn) {
    navigator.clipboard.writeText(buildShareText()).then(() => {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Kopyalandı!';
      setTimeout(() => { btn.innerHTML = orig; }, 2200);
    });
  };

  function setupTopShareBar() {
    const dialog = document.querySelector('#detailModal > div');
    if (dialog) {
      dialog.classList.remove('max-w-3xl');
      dialog.classList.add('max-w-5xl');
    }
    const badge = document.getElementById('modalBadge');
    if (!badge || document.getElementById('topShareBtns')) return;
    const headerLeft = badge.parentElement;
    headerLeft.classList.add('flex-wrap');
    const wrap = document.createElement('div');
    wrap.id = 'topShareBtns';
    wrap.className = 'flex items-center gap-2 ml-1';
    wrap.innerHTML = `
      <button type="button" onclick="shareAppWhatsApp()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 px-3 rounded-lg shadow-sm transition inline-flex items-center gap-1.5 text-xs">
        <i class="fa-brands fa-whatsapp text-sm"></i> WhatsApp'ta Paylaş
      </button>
      <button type="button" onclick="copyAppInvite(this)" class="bg-slate-700 hover:bg-slate-800 text-white font-bold py-1.5 px-3 rounded-lg shadow-sm transition inline-flex items-center gap-1.5 text-xs">
        <i class="fa-regular fa-copy"></i> Davet Metnini Kopyala
      </button>`;
    headerLeft.appendChild(wrap);
  }

  window.addEventListener('DOMContentLoaded', setupTopShareBar);
    document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'appForm') {
      const urlInput = document.getElementById('appUrl');
      const val = (urlInput?.value || '').trim();
      const allowedPrefix = ['https:/', 'play' + '.google' + '.com', ''].join('/');
      if (!val.startsWith(allowedPrefix)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        alert('Güvenlik Kuralı: Yalnızca resmi Google Play bağlantıları (' + allowedPrefix + '...) kabul edilmektedir. Dış site veya APK linki eklenemez!');
        urlInput.focus();
      }
    }
  }, true);
})();
