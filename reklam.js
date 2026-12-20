/* reklam.js - Çerez bildirimi, onaylı AdSense yükleme, reklam alanı, alt bağlantılar */
(function () {
  var CLIENT = 'ca-pub-3253766421612561';
  var SLOT_ID = ''; // AdSense'te reklam birimi oluşturunca buraya slot numarasını yazın (örn. '1234567890')
  var KEY = 'cerez_tercihi';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function adsenseYukle() {
    if (document.getElementById('adsense-js')) return;
    var s = document.createElement('script');
    s.id = 'adsense-js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
    document.head.appendChild(s);
  }

  function reklamAlani() {
    if (!SLOT_ID || document.getElementById('reklam-alani')) return;
    var foot = document.querySelector('.foot');
    if (!foot) return;
    var d = document.createElement('div');
    d.id = 'reklam-alani';
    d.style.cssText = 'margin:24px 0;text-align:center;min-height:100px';
    d.innerHTML = '<small style="color:#888;display:block;margin-bottom:4px">Reklam</small>' +
      '<ins class="adsbygoogle" style="display:block" data-ad-client="' + CLIENT +
      '" data-ad-slot="' + SLOT_ID + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    foot.parentNode.insertBefore(d, foot);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  function onayVerildi() {
    adsenseYukle();
    reklamAlani();
  }

  function altBaglantilar() {
    var foot = document.querySelector('.foot');
    if (!foot || document.getElementById('alt-baglantilar')) return;
    var p = document.createElement('p');
    p.id = 'alt-baglantilar';
    p.style.marginTop = '8px';
    p.innerHTML =
      '<a href="gizlilik.html">Gizlilik Politikası</a> · ' +
      '<a href="hizmet-sartlari.html">Hizmet Şartları</a> · ' +
      '<a href="iletisim.html">İletişim</a> · ' +
      '<a href="#" id="cerez-ayar">Çerez tercihleri</a>';
    foot.insertBefore(p, foot.firstChild);
    document.getElementById('cerez-ayar').onclick = function (e) {
      e.preventDefault();
      try { localStorage.removeItem(KEY); } catch (x) {}
      bildirimGoster();
    };
  }

  function bildirimGoster() {
    var kutu = document.getElementById('cerez-bildirimi');
    if (!kutu) {
      kutu = document.createElement('div');
      kutu.id = 'cerez-bildirimi';
      kutu.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#14181a;color:#fff;border:1px solid #7ed300;border-radius:16px;padding:16px;font-family:system-ui,Arial,sans-serif;font-size:14px;line-height:1.5;max-width:600px;margin:0 auto';
      kutu.innerHTML =
        'Bu site, deneyiminizi iyileştirmek ve reklam göstermek için çerez kullanır. ' +
        'Ayrıntılar için <a href="gizlilik.html" style="color:#7ed300">Gizlilik Politikası</a>.' +
        '<div style="margin-top:12px;display:flex;gap:10px">' +
        '<button id="cerez-kabul" style="flex:1;padding:12px;border:0;border-radius:12px;background:#7ed300;color:#000;font-weight:700;font-size:15px">Kabul et</button>' +
        '<button id="cerez-red" style="flex:1;padding:12px;border:1px solid #555;border-radius:12px;background:transparent;color:#fff;font-size:15px">Reddet</button>' +
        '</div>';
      document.body.appendChild(kutu);
      document.getElementById('cerez-kabul').onclick = function () {
        set('kabul'); kutu.style.display = 'none'; onayVerildi();
      };
      document.getElementById('cerez-red').onclick = function () {
        set('red'); kutu.style.display = 'none';
      };
    }
    kutu.style.display = 'block';
  }

  function basla() {
    altBaglantilar();
    var t = get();
    if (t === 'kabul') onayVerildi();
    else if (!t) bildirimGoster();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla);
  else basla();
})();
