(function () {
  function buildShareText() {
    const title = (document.getElementById('modalTitle')?.textContent || 'Uygulama').trim();
    const badge = (document.getElementById('modalBadge')?.textContent || '').trim();
    const desc = (document.getElementById('modalFullDesc')?.textContent || '').trim().slice(0, 140);
    const links = Array.from(document.querySelectorAll('#modalActionArea a'));

    let groupLink = 'https://google.com';
    let appLink = window.location.href;

    if (links.length >= 2) {
      groupLink = links[0].href;
      appLink = links[1].href;
    } else if (links.length === 1) {
      appLink = links[0].href;
    }

    if (badge.includes('Kapalı Test')) {
      return `🚀 *${title}* (Sertan Yazılım Ortak Kapalı Test)\n` +
             `📝 ${desc}\n\n` +
             `📌 *1. Adım (Önce Ortak Google Test Grubuna Katıl):*\n${groupLink}\n\n` +
             `📲 *2. Adım (Uygulamayı İndir ve Test Et):*\n${appLink}\n\n` +
             `🤝 *Diğer uygulamalar ve karşılıklı 14 gün destek için:*\nhttps://dadasa25-star.github.io/sertan-yazilim/`;
    }
    return `🚀 *${title}* Google Play'de Yayında!\n📝 ${desc}\n\n📲 *İndirme Linki:*\n${appLink}\n\n🌐 *Sertan Yazılım Portalı:*\nhttps://dadasa25-star.github.io/sertan-yazilim/`;
  }
  window.shareAppWhatsApp = function () {
    const text = buildShareText();
    window.open('https://whatsapp.com' + encodeURIComponent(text), '_blank');
  };
  window.copyAppInvite = function (btn) {
    const text = buildShareText();
    navigator.clipboard.writeText(text).then(() => {
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check mr-1.5"></i> Davet Metni Kopyalandı!';
      setTimeout(() => { btn.innerHTML = orig; }, 2200);
    });
  };

  const observer = new MutationObserver(() => {
    const area = document.getElementById('modalActionArea');
    if (!area || !area.innerHTML.trim() || document.getElementById('shareBoxWrapper')) return;
    const box = document.createElement('div');
    box.id = 'shareBoxWrapper';
    box.className = 'mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5';
    box.innerHTML = `
      <button type="button" onclick="shareAppWhatsApp()" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl shadow transition flex items-center justify-center gap-2 text-xs sm:text-sm">
        <i class="fa-brands fa-whatsapp text-base"></i> WhatsApp'ta Paylaş
      </button>
      <button type="button" onclick="copyAppInvite(this)" class="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl shadow transition flex items-center justify-center gap-2 text-xs sm:text-sm">
        <i class="fa-regular fa-copy"></i> Grup Davet Metnini Kopyala
      </button>`;
    area.appendChild(box);
  });

  window.addEventListener('DOMContentLoaded', () => {
    const target = document.getElementById('modalActionArea');
    if (target) observer.observe(target, { childList: true });
  });
})();
