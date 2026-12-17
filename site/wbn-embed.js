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

  var dark = box.getAttribute('data-theme') === 'dark';
  var C = dark
    ? { bg: '#171A16', text: '#EDE9DE', head: '#EDE9DE', dim: '#8F8B80', line: '#2A2F28', acc: '#DCB247', link: '#A67246', font: "'Noto Serif KR','Pretendard','Noto Sans KR',serif" }
    : { bg: 'transparent', text: '#222', head: '#1a1a1a', dim: '#555', line: '#e3ded6', acc: '#a5321e', link: '#a5321e', font: '"나눔고딕",NanumGothic,"Apple SD Gothic Neo","Malgun Gothic",sans-serif' };
  var css = '#wbn-news{display:block;box-sizing:border-box;background:' + C.bg + ';color:' + C.text + ';font-family:' + C.font + ';line-height:1.7;word-break:keep-all;padding:' + (dark ? '56px 24px 72px' : '0') + '}' +
    '#wbn-news *{box-sizing:border-box;font-family:inherit}' +
    '#wbn-news .wbn-in{max-width:860px;margin:0 auto}' +
    '#wbn-news .wbn-kicker{font-size:12px;letter-spacing:.22em;color:' + C.acc + ';font-weight:700}' +
    '#wbn-news h1.wbn-h1{font-size:clamp(28px,4.4vw,42px);font-weight:600;line-height:1.25;margin:10px 0 18px;color:' + C.head + '}' +
    '#wbn-news .wbn-banner{display:block;width:100%;height:auto;border-radius:6px;margin:0 0 18px}' +
    '#wbn-news .wbn-lede{color:' + C.dim + ';font-size:15px;text-align:justify;margin:0 0 26px;line-height:1.9}' +
    '#wbn-news .wbn-card{display:block;padding:22px 0;border-top:1px solid ' + C.line + ';text-decoration:none;color:inherit}' +
    '#wbn-news .wbn-card.wbn-lead{border-top:3px solid ' + C.acc + '}' +
    '#wbn-news .wbn-card:hover .wbn-t{color:' + C.acc + '}' +
    '#wbn-news .wbn-meta{display:block;color:' + C.link + ';font-size:12px;letter-spacing:.06em;margin-bottom:6px}' +
    '#wbn-news .wbn-t{display:block;font-size:20px;font-weight:600;line-height:1.45;margin-bottom:8px;color:' + C.head + '}' +
    '#wbn-news .wbn-s{display:block;font-size:15px;color:' + C.dim + ';text-align:justify}' +
    '#wbn-news .wbn-m{display:inline-block;margin-top:8px;font-size:13px;color:' + C.acc + '}' +
    '#wbn-news .wbn-lead .wbn-t{font-size:25px}' +
    '#wbn-news h2.wbn-h{font-size:clamp(22px,3vw,30px);font-weight:600;line-height:1.4;margin:8px 0 22px;color:' + C.head + '}' +
    '#wbn-news .wbn-body p{font-size:16.5px;text-align:justify;text-indent:1em;margin:0 0 1.05em;line-height:1.9;color:' + C.text + '}' +
    '#wbn-news .wbn-body p.wbn-srcp{text-indent:0;font-size:13px;color:' + C.dim + ';border-top:1px solid ' + C.line + ';padding-top:14px;margin-top:24px;word-break:break-all;text-align:left}' +
    '#wbn-news a.wbn-x{color:' + C.link + ';text-decoration:underline;text-underline-offset:3px}' +
    '#wbn-news a.wbn-x:hover{color:' + C.acc + '}' +
    '#wbn-news .wbn-back{display:inline-block;margin-top:18px;padding:9px 18px;border:1px solid ' + C.acc + ';border-radius:3px;color:' + C.acc + ';text-decoration:none;font-size:14px}' +
    '#wbn-news .wbn-pager{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:28px 0 6px}' +
    '#wbn-news .wbn-pager a,#wbn-news .wbn-pager span{display:inline-block;min-width:34px;padding:6px 10px;text-align:center;border:1px solid ' + C.line + ';border-radius:3px;font-size:14px;line-height:1.4;text-decoration:none;color:' + C.dim + '}' +
    '#wbn-news .wbn-pager a:hover{border-color:' + C.acc + ';color:' + C.acc + '}' +
    '#wbn-news .wbn-pager .on{border-color:' + C.acc + ';color:' + C.acc + ';font-weight:700}' +
    '#wbn-news .wbn-pub{margin-top:26px;font-size:13px;color:' + C.dim + '}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function pick(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[lang] || o.ko || o.en || ''; }
  function cat(c) { return lang === 'en' ? (CAT[c] || c) : c; }
  function dot(d) { return String(d || '').replace(/-/g, '. '); }
  function link(u, t) { var a = el('a', 'wbn-x', t); if (/^https?:/.test(u)) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } return a; }
  function inline(p, text) {
    var re = /\[([^\]]+)\]\((https?:[^)\s]+)\)/g, last = 0, m;
    while ((m = re.exec(text))) { p.appendChild(document.createTextNode(text.slice(last, m.index))); p.appendChild(link(m[2], m[1])); last = re.lastIndex; }
    p.appendChild(document.createTextNode(text.slice(last)));
  }
  function pub() { var p = el('p', 'wbn-pub', T.pub + ' : '); p.appendChild(link('https://iobsf.org/fire.html#world-barbecue-news', 'IOBSF (International Outdoor Barbecue Sports Federation)')); return p; }

  var DATA = null;
  var host = box;
  function frame() {
    host.innerHTML = '';
    var inn = el('div', 'wbn-in');
    inn.appendChild(el('div', 'wbn-kicker', 'WORLD BARBECUE NEWS'));
    host.appendChild(inn);
    return inn;
  }
  var PER = 10;
  function pages() { return Math.max(1, Math.ceil((DATA.items || []).length / PER)); }
  function pager(box, cur) {
    var n = pages(); if (n < 2) return;
    var nav = el('div', 'wbn-pager');
    function add(label, page, on) {
      var a = el(on ? 'span' : 'a', on ? 'on' : '', label);
      if (!on) a.href = '#wbn-page-' + page;
      nav.appendChild(a);
    }
    if (cur > 1) add('\u2039', cur - 1);
    for (var i = 1; i <= n; i++) add(String(i), i, i === cur);
    if (cur < n) add('\u203a', cur + 1);
    box.appendChild(nav);
  }
  function list(page, jump) {
    page = Math.min(Math.max(1, page || 1), pages());
    var box = frame();
    var h = DATA.header || {};
    if (h.image) { var img = el('img', 'wbn-banner'); img.src = h.image; img.alt = T.title; box.appendChild(img); }
    if (h.lede) box.appendChild(el('p', 'wbn-lede', pick(h.lede)));
    (DATA.items || []).slice((page - 1) * PER, page * PER).forEach(function (it, n) {
      var a = el('a', 'wbn-card' + (n === 0 && page === 1 ? ' wbn-lead' : '')); a.href = '#' + it.id;
      a.appendChild(el('span', 'wbn-meta', (it.category ? cat(it.category) + '  |  ' : '') + dot(it.date)));
      a.appendChild(el('span', 'wbn-t', pick(it.title)));
      a.appendChild(el('span', 'wbn-s', pick(it.summary)));
      a.appendChild(el('span', 'wbn-m', T.more));
      box.appendChild(a);
    });
    pager(box, page);
    box.appendChild(pub());
    if (jump) toTop();
  }
  function coverAtTop() {
    var off = 0, seen = [];
    for (var pass = 0; pass < 4; pass++) {
      var y = off + 2, found = false;
      [0.15, 0.5, 0.85].forEach(function (fx) {
        var e = document.elementFromPoint(window.innerWidth * fx, y);
        while (e && e !== document.body && e !== document.documentElement) {
          if (host.contains(e) || e.contains(host)) break;
          var ps = getComputedStyle(e).position;
          if ((ps === 'fixed' || ps === 'sticky') && seen.indexOf(e) < 0) {
            var b = e.getBoundingClientRect().bottom;
            if (b > off && b < window.innerHeight * 0.6) { off = b; found = true; }
            seen.push(e); break;
          }
          e = e.parentElement;
        }
      });
      if (!found) break;
    }
    return off;
  }
  function toTop() {
    try { host.scrollIntoView({ block: 'start' }); } catch (e) {}
    var fix = function () {
      var off = coverAtTop(), top = host.getBoundingClientRect().top;
      if (top < off + 12) window.scrollBy(0, top - off - 16);
    };
    setTimeout(fix, 60); setTimeout(fix, 350);
  }
  function view(it) {
    var box = frame();
    box.appendChild(el('span', 'wbn-meta', (it.category ? cat(it.category) + '  |  ' : '') + dot(it.date)));
    box.appendChild(el('h2', 'wbn-h', pick(it.title)));
    var body = el('div', 'wbn-body');
    String(pick(it.body)).split(/\n\s*\n/).forEach(function (b) {
      b = b.trim(); if (!b) return;
      var p = el('p', /^(출처|Source)/.test(b) ? 'wbn-srcp' : ''); inline(p, b); body.appendChild(p);
    });
    box.appendChild(body);
    var idx = (DATA.items || []).indexOf(it), pg = idx < 0 ? 1 : Math.floor(idx / PER) + 1;
    var back = el('a', 'wbn-back', T.back); back.href = pg > 1 ? '#wbn-page-' + pg : '#wbn-list'; box.appendChild(back);
    box.appendChild(pub());
    toTop();
  }
  function route() {
    if (!DATA) return;
    var m = /^#wbn-(.+)$/.exec(location.hash), it = null;
    var pm = /^#wbn-page-(\d+)$/.exec(location.hash);
    if (pm) return list(parseInt(pm[1], 10), true);
    if (m) (DATA.items || []).forEach(function (x) { if (x.id === m[1] || x.id === 'wbn-' + m[1]) it = x; });
    if (it) view(it); else list(1, !!m);
  }
  box.textContent = T.loading;
  fetch(FEED, { cache: 'no-cache' }).then(function (r) { return r.json(); })
    .then(function (d) { DATA = d; route(); window.addEventListener('hashchange', route); })
    .catch(function () { box.textContent = T.fail; });
})();
