/* 세계 바비큐 뉴스 임베드 : 아임웹 등 외부 사이트에 넣는 위젯.
   <div id="wbn-news"></div><script src="https://cdn.jsdelivr.net/gh/araliocha-cloud/kbi-data@main/site/wbn-embed.js"></script>
   피드 : https://iobsf.org/feeds/world-barbecue-news.json (국제아웃도어바비큐스포츠연맹 IOBSF)
   목록은 헤더, 헤드라인, 짧은 요약을 띄우고, 누르면 #wbn-<id> 로 기사 전문과 출처가 열린다.
   글은 모두 글자로만 넣는다. 피드에 코드가 섞여 와도 실행되지 않는다. */
(function () {
  var FEED = 'https://iobsf.org/feeds/world-barbecue-news.json';
  var box = document.getElementById('wbn-news');
  if (!box || box.getAttribute('data-wbn-ready')) return;
  box.setAttribute('data-wbn-ready', '1');
  var lang = (box.getAttribute('data-lang') || document.documentElement.lang || 'ko').slice(0, 2) === 'en' ? 'en' : 'ko';
  var T = lang === 'en'
    ? { title: 'World Barbecue News', more: 'Read', back: 'All news', src: 'Sources', pub: 'Published by', loading: 'Loading', fail: 'The news could not be loaded. Please try again shortly.' }
    : { title: '세계 바비큐 뉴스', more: '기사 읽기', back: '목록으로', src: '출처', pub: '발행', loading: '불러오는 중', fail: '뉴스를 불러오지 못했다. 잠시 뒤 다시 열어 보길 바란다.' };
  var CAT = { 'BBQ 월드컵': 'BBQ World Cup', '대회': 'Competition', '산업': 'Industry', '연구': 'Research', '한국': 'Korea' };

  var css = '#wbn-news{font-family:"나눔고딕",NanumGothic,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#222;max-width:860px;margin:0 auto;line-height:1.7;word-break:keep-all}' +
    '#wbn-news .wbn-banner{display:block;width:100%;height:auto;border-radius:6px;margin:0 0 18px}' +
    '#wbn-news .wbn-lede{color:#555;font-size:15px;text-align:justify;margin:0 0 26px;line-height:1.9}' +
    '#wbn-news .wbn-card{display:block;padding:20px 0;border-top:1px solid #e3ded6;text-decoration:none;color:inherit}' +
    '#wbn-news .wbn-card:last-child{border-bottom:1px solid #e3ded6}' +
    '#wbn-news .wbn-card:hover .wbn-t{color:#a5321e}' +
    '#wbn-news .wbn-meta{display:block;color:#a5321e;font-size:12px;letter-spacing:.04em;margin-bottom:6px}' +
    '#wbn-news .wbn-t{display:block;font-size:19px;font-weight:700;line-height:1.45;margin-bottom:8px;color:#1a1a1a}' +
    '#wbn-news .wbn-s{display:block;font-size:15px;color:#555;text-align:justify}' +
    '#wbn-news .wbn-m{display:inline-block;margin-top:8px;font-size:13px;color:#a5321e}' +
    '#wbn-news .wbn-lead .wbn-t{font-size:24px}' +
    '#wbn-news h2.wbn-h{font-size:26px;line-height:1.4;margin:6px 0 18px;color:#1a1a1a}' +
    '#wbn-news .wbn-body p{font-size:16px;text-align:justify;text-indent:1em;margin:0 0 16px;line-height:1.9}' +
    '#wbn-news .wbn-body p.wbn-srcp{text-indent:0;font-size:14px;color:#666;border-top:1px solid #e3ded6;padding-top:14px;margin-top:24px}' +
    '#wbn-news a.wbn-x{color:#a5321e;text-decoration:underline}' +
    '#wbn-news .wbn-back{display:inline-block;margin-top:18px;padding:9px 18px;border:1px solid #a5321e;border-radius:4px;color:#a5321e;text-decoration:none;font-size:14px}' +
    '#wbn-news .wbn-pub{margin-top:26px;font-size:13px;color:#888}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function pick(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[lang] || o.ko || o.en || ''; }
  function cat(c) { return lang === 'en' ? (CAT[c] || c) : c; }
  function dot(d) { return String(d || '').replace(/-/g, '. '); }
  function link(u, t) { var a = el('a', 'wbn-x', t); if (/^https?:\/\//.test(u)) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } return a; }
  function inline(p, text) {
    var re = /\[([^\]]+)\]\((https?:[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) { p.appendChild(document.createTextNode(text.slice(last, m.index))); p.appendChild(link(m[2], m[1])); last = re.lastIndex; }
    p.appendChild(document.createTextNode(text.slice(last)));
  }
  function pub() { var p = el('p', 'wbn-pub', T.pub + ' : '); p.appendChild(link('https://iobsf.org/fire.html#world-barbecue-news', 'IOBSF (International Outdoor Barbecue Sports Federation)')); return p; }

  var DATA = null;
  function list() {
    box.innerHTML = '';
    var h = DATA.header || {};
    if (h.image) { var img = el('img', 'wbn-banner'); img.src = h.image; img.alt = T.title; box.appendChild(img); }
    if (h.lede) box.appendChild(el('p', 'wbn-lede', pick(h.lede)));
    (DATA.items || []).forEach(function (it, n) {
      var a = el('a', 'wbn-card' + (n === 0 ? ' wbn-lead' : '')); a.href = '#' + it.id;
      a.appendChild(el('span', 'wbn-meta', (it.category ? cat(it.category) + '  |  ' : '') + dot(it.date)));
      a.appendChild(el('span', 'wbn-t', pick(it.title)));
      a.appendChild(el('span', 'wbn-s', pick(it.summary)));
      a.appendChild(el('span', 'wbn-m', T.more));
      box.appendChild(a);
    });
    box.appendChild(pub());
  }
  function view(it) {
    box.innerHTML = '';
    box.appendChild(el('span', 'wbn-meta', (it.category ? cat(it.category) + '  |  ' : '') + dot(it.date)));
    box.appendChild(el('h2', 'wbn-h', pick(it.title)));
    var body = el('div', 'wbn-body');
    String(pick(it.body)).split(/\n\s*\n/).forEach(function (b) {
      b = b.trim(); if (!b) return;
      var p = el('p', /^(출처|Source)/.test(b) ? 'wbn-srcp' : ''); inline(p, b); body.appendChild(p);
    });
    box.appendChild(body);
    var back = el('a', 'wbn-back', T.back); back.href = '#wbn-list'; box.appendChild(back);
    box.appendChild(pub());
    try { box.scrollIntoView({ block: 'start' }); } catch (e) {}
  }
  function route() {
    if (!DATA) return;
    var m = /^#wbn-(.+)$/.exec(location.hash), it = null;
    if (m) (DATA.items || []).forEach(function (x) { if (x.id === m[1] || x.id === 'wbn-' + m[1]) it = x; });
    if (it) view(it); else list();
  }
  box.textContent = T.loading;
  fetch(FEED, { cache: 'no-cache' }).then(function (r) { return r.json(); })
    .then(function (d) { DATA = d; route(); window.addEventListener('hashchange', route); })
    .catch(function () { box.textContent = T.fail; });
})();
