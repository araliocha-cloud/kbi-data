/* KBRI theme helper : marks page-intro text widgets for styling. Changes no stored content. */
(function(){
 function tc(s){return s.toLowerCase().replace(/\b([a-z])/g,function(m){return m.toUpperCase()}).replace(/\b(And|Of|The|For|In|On)\b/g,function(m,w,i){return i?w.toLowerCase():w}).replace(/\bKbri\b/,'KBRI').replace(/\bWbi\b/,'WBI').replace(/\bKbi\b/,'KBI').replace(/\bWbci\b/,'WBCI').replace(/\bHcx\b/,'HCX')}
 function run(){
  var ws=document.querySelectorAll('#doz_body ._text_wrap, .section_wrap ._text_wrap');
  for(var i=0;i<ws.length;i++){
   var w=ws[i]; if(w.classList.contains('kb-intro')||w.closest('#doz_header_wrap')) continue;
   var ps=w.querySelectorAll('p'); if(!ps.length) continue;
   var t=(ps[0].textContent||'').trim();
   if(!/^[A-Z][A-Z0-9 &'’.,()\-]{4,60}$/.test(t)) continue;
   var r=w.getBoundingClientRect(); if(r.top+window.scrollY>1400) continue;
   w.classList.add('kb-intro');
   var words=tc(t).split(' '); var last=words.pop();
   var cap=document.createElement('span'); cap.className='kb-cap'; var a=document.querySelector('[data-widget-type] .sub-menu a.active, .sub-menu a.active'); cap.textContent=(document.querySelector('#s2026072819fb105033eda a.active')||{}).textContent||'KBRI';
   ps[0].classList.add('kb-t'); ps[0].innerHTML=''; if(words.length){ps[0].appendChild(document.createTextNode(words.join(' ')+' '))} var em=document.createElement('em'); em.textContent=last; ps[0].appendChild(em);
   ps[0].parentNode.insertBefore(cap,ps[0]);
   for(var j=1;j<ps.length;j++){var p=ps[j]; var tx=(p.textContent||'').replace(/\s+/g,'');
    if(!tx){p.style.display='none';continue}
    if(j===1&&p.querySelector('em')){p.classList.add('kb-s');continue}
    p.classList.add('kb-b');}
  }
 }
 if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
 window.addEventListener('load',run);
})();

/* pages without their own sub menu get one built from the header menu (no stored content changes) */
(function(){
 function norm(p){try{p=new URL(p,location.origin).pathname}catch(e){}return p.replace(/\/+$/,'').toLowerCase()||'/'}
 function build(){
  if(document.querySelector('.sub-menu, .kb-submenu')) return;
  if(/^\/(admin|_)/.test(location.pathname)) return;
  var here=norm(location.pathname); if(here==='/'||here==='/home') return;
  var nav=document.querySelector('#s2026072819fb105033eda .viewport-nav'); if(!nav) return;
  var tops=nav.querySelectorAll(':scope > li'); var hit=null;
  for(var i=0;i<tops.length&&!hit;i++){var as=tops[i].querySelectorAll('.dropdown-menu a'); for(var j=0;j<as.length;j++){if(norm(as[j].getAttribute('href'))===here){hit=tops[i];break}}}
  if(!hit) return;
  var links=hit.querySelectorAll('.dropdown-menu a'); if(links.length<2) return;
  var bar=document.createElement('nav'); bar.className='kb-submenu'; bar.setAttribute('aria-label','Sub menu');
  var ul=document.createElement('ul');
  for(var k=0;k<links.length;k++){var li=document.createElement('li'); var a=document.createElement('a'); a.href=links[k].getAttribute('href'); var pn=document.createElement('span'); pn.className='plain_name'; pn.textContent=links[k].textContent.trim(); var src=links[k].querySelector('.plain_name'); if(src&&src.getAttribute('data-hover')) pn.setAttribute('data-hover',src.getAttribute('data-hover')); a.appendChild(pn); if(norm(a.getAttribute('href'))===here) a.className='active'; li.appendChild(a); ul.appendChild(li)}
  bar.appendChild(ul);
  var first=document.querySelector('#doz_body .section_wrap, main .section_wrap, .section_wrap.pc_section');
  if(first&&first.parentNode) first.parentNode.insertBefore(bar,first); else return;
 }
 if(document.readyState!=='loading')build(); else document.addEventListener('DOMContentLoaded',build);
 window.addEventListener('load',build);
})();

/* expose the height of the pinned sub menu so floating panels (HCX result bar) can sit below it */
(function(){
 function upd(){var r=document.querySelector('.kb-sub-fixed')||document.querySelector('.kb-submenu');var h=0;if(r){var b=r.getBoundingClientRect();if(r.classList.contains('kb-sub-fixed')||b.top<=parseFloat(getComputedStyle(r).top||0)+1)h=b.height}document.documentElement.style.setProperty('--kbSubH',h+'px')}
 window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);window.addEventListener('load',upd);
})();

/* justify every left-aligned paragraph in the content area (designed centred or right-aligned text is left alone) */
(function(){
 var SEL='#doz_body p, #doz_body li, .section_wrap p, .section_wrap li';
 function ok(el){
  if(el.closest('#doz_header_wrap, #doz_footer_wrap, nav, .sub-menu, .kb-submenu, .li_board, .paging-block, .dropdown-menu, button, .board_summary')) return false;
  if(el.closest('li')&&el.tagName==='LI'&&el.closest('ul.li_body, .viewport-nav')) return false;
  var cs=getComputedStyle(el); var ta=cs.textAlign;
  if(/flex|grid/.test(cs.display)) return false;
  if(el.offsetWidth<Math.min(380,window.innerWidth*0.7)) return false;
  if(/(eyebrow|mono|cap|kicker|label|tag|meta|time|date)/i.test(el.className)) return false;
  if(cs.textTransform==='uppercase') return false;
  if(!(ta==='left'||ta==='start'||ta==='justify')) return false;
  if(el.offsetHeight<parseFloat(cs.lineHeight||'20')*1.6) return false;
  return true;
 }
 var t=null;
 function run(){t=null; var ns=document.querySelectorAll(SEL); for(var i=0;i<ns.length;i++){var n=ns[i]; if(!n.classList.contains('kb-j')&&ok(n)) n.classList.add('kb-j')}}
 function soon(){if(!t)t=setTimeout(run,400)}
 if(document.readyState!=='loading')soon(); else document.addEventListener('DOMContentLoaded',soon);
 window.addEventListener('load',soon); window.addEventListener('resize',soon);
 try{new MutationObserver(soon).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
})();

/* header logo (KBRI, PROFESSIONAL BARBECUER) returns to the home page */
(function(){
 function fix(){var as=document.querySelectorAll('#s2026072819fb105033eda .inline-col-group-left a');for(var i=0;i<as.length;i++){as[i].setAttribute('href','/')}}
 if(document.readyState!=='loading')fix(); else document.addEventListener('DOMContentLoaded',fix);
 window.addEventListener('load',fix);
})();

/* classic newspaper dateline in the search row : place, date and the Dangi year, Seoul time */
(function(){
 function txt(){
  var now=new Date();
  var en=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',weekday:'long',day:'numeric',month:'long',year:'numeric'}).formatToParts(now);
  var p={};en.forEach(function(x){p[x.type]=x.value});
  var y=parseInt(p.year,10);
  return {d:p.weekday+', '+p.day+' '+p.month+' '+p.year, g:'檀紀 '+(y+2333)+'年'};
 }
 function put(){
  var g=document.querySelector('#s2021121591d671aea741b .inline-col-group-left');
  if(!g)return;
  var el=document.getElementById('kb-dateline');
  if(!el){el=document.createElement('div');el.id='kb-dateline';el.setAttribute('aria-label','Dateline');g.appendChild(el)}
  var t=txt();
  el.innerHTML='<span class="kb-dl-rule"></span><span class="kb-dl-in"><span class="kb-dl-place">Seoul</span><span class="kb-dl-sep"></span><span class="kb-dl-date">'+t.d+'</span><span class="kb-dl-sep"></span><span class="kb-dl-dangi">'+t.g+'</span></span><span class="kb-dl-rule"></span>';
 }
 if(document.readyState!=='loading')put(); else document.addEventListener('DOMContentLoaded',put);
 window.addEventListener('load',put);
 setInterval(put,600000);
})();

/* SEO : every page gets one h1 (the page-intro title), images get alt text */
(function(){
 function h1fix(){
  if(document.querySelector('#doz_body h1, .section_wrap h1, .kbp h1')) return;
  var t=document.querySelector('.kb-intro p.kb-t');
  if(!t){
   var host=document.querySelector('#doz_body .section_wrap, #doz_body');
   var name=(document.title||'').split('|')[0].trim();
   if(!host||!name) return;
   var hh=document.createElement('h1'); hh.className='kb-sr'; hh.textContent=name;
   host.insertBefore(hh,host.firstChild); return;
  }
  var h=document.createElement('h1');
  for(var i=0;i<t.attributes.length;i++){h.setAttribute(t.attributes[i].name,t.attributes[i].value)}
  while(t.firstChild){h.appendChild(t.firstChild)}
  t.parentNode.replaceChild(h,t);
 }
 function altfix(){
  var base=(document.title||'').split('|')[0].trim();
  var im=document.querySelectorAll('img:not([alt]), img[alt=""]');
  for(var i=0;i<im.length;i++){
   var el=im[i], s=el.closest('section,.widget,.kbp,div'), hd=s&&s.querySelector('h1,h2,h3');
   el.setAttribute('alt',((hd&&hd.textContent.trim().slice(0,80))||base||'Korea Barbecue Research & Institute'));
  }
 }
 function run(){try{h1fix()}catch(e){} try{altfix()}catch(e){}}
 if(document.readyState!=='loading')setTimeout(run,0); else document.addEventListener('DOMContentLoaded',function(){setTimeout(run,0)});
 window.addEventListener('load',function(){setTimeout(run,300)});
})();

/* 2026-12-03 Bottle Green : recolor hard-coded page widget colors (inline styles and widget <style> blocks) to the green palette. Stored content is not changed. */
(function(){
 var H={"#0d0b0a": "#1a2621", "#15110f": "#1f2d27", "#141110": "#1c2823", "#0e0c0b": "#18231e", "#17120f": "#1d2a24", "#1a1512": "#203029", "#120d0b": "#1a2621", "#2a2118": "#2a3b33", "#2b1f14": "#2b3c33", "#3a2a1a": "#34473e", "#ece3d3": "#f0ebdf", "#ece7df": "#f0ebdf", "#d9cfbf": "#e0ddd1", "#d9d0c4": "#dcdbcf", "#d6ccbb": "#dad8cb", "#b8ae9e": "#c2c4b6", "#a99e8c": "#adb3a3", "#a99e90": "#adb3a3", "#9a8f81": "#9ca896", "#8f8576": "#929d8d", "#857a6d": "#889483", "#7d7266": "#7f8b7d", "#6e655a": "#717d70", "#6f665c": "#717d70", "#b9a27a": "#c9b483", "#d9c49a": "#dcc89c", "#a67246": "#c8924f", "#d48a4e": "#d9a35f", "#e07a4e": "#d9a35f", "#c08455": "#c8924f", "#171a16": "#1d2a24", "#1b1e19": "#23332c", "#0d0f0e": "#18231e", "#151814": "#1f2d27", "#20241f": "#26372f", "#1a1d19": "#21302a", "#171411": "#1d2a24", "#1f1b18": "#21302a", "#231f1b": "#23332c", "#29241f": "#28392f", "#322b25": "#2e4037", "#3a322b": "#34473e", "#3d352e": "#374a40"}, R=[["236,227,211", "240,235,223"], ["236,231,223", "240,235,223"], ["224,122,78", "217,163,95"], ["185,162,122", "201,180,131"], ["13,11,10", "26,38,33"], ["21,17,15", "31,45,39"], ["23,18,15", "29,42,36"], ["166,114,70", "200,146,79"]];
 var hk=Object.keys(H).sort(function(a,b){return b.length-a.length});
 var re=new RegExp(hk.join('|'),'gi');
 function fx(s){
  if(!s)return s;
  var o=s.replace(re,function(m){return H[m.toLowerCase()]||m});
  for(var i=0;i<R.length;i++){var a=R[i][0].split(',');o=o.replace(new RegExp('(rgba?\\(\\s*)'+a.join('\\s*,\\s*')+'(\\s*[,)])','g'),'$1'+R[i][1]+'$2')}
  o=o.replace(/'Nanum Myeongjo'|"Nanum Myeongjo"|Nanum Myeongjo/g,"'Noto Serif KR'").replace(/'Cormorant Garamond'|"Cormorant Garamond"/g,"'Libre Caslon Text'");
  return o}
 function run(root){
  root=root||document;
  var els=root.querySelectorAll('[style]');
  for(var i=0;i<els.length;i++){var s=els[i].getAttribute('style'),n=fx(s);if(n!==s)els[i].setAttribute('style',n)}
  var st=root.querySelectorAll('style');
  for(var j=0;j<st.length;j++){var t=st[j].textContent,u=fx(t);if(u!==t)st[j].textContent=u}
 }
 if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',function(){run()});
 window.addEventListener('load',function(){run()});
 setTimeout(function(){run()},2500);
})();

/* 2026-12-04 one-line titles : post titles and page intro titles shrink until they fit on one line (desktop floor 16px, phone floor 15px); a title too long even at the floor keeps its normal size and wraps. */
(function(){
 var SEL='.board_view .board-title .view_tit, .kb-intro .kb-t';
 function fit(){
  var els=document.querySelectorAll(SEL);
  for(var i=0;i<els.length;i++){
   var el=els[i]; el.classList.remove('kb-fit1'); el.style.removeProperty('font-size');
   var kids=el.querySelectorAll('*'); for(var k=0;k<kids.length;k++)kids[k].style.removeProperty('font-size');
   var cw=el.clientWidth; if(!cw)continue;
   el.classList.add('kb-fit1');
   var fs=parseFloat(getComputedStyle(el).fontSize), floor=window.innerWidth<768?15:16, n=0;
   while(el.scrollWidth>cw+1&&fs>floor&&n<60){fs=Math.max(floor,fs-0.5);el.style.setProperty('font-size',fs+'px','important');for(var k2=0;k2<kids.length;k2++)kids[k2].style.setProperty('font-size',fs+'px','important');n++}
   if(el.scrollWidth>cw+1){el.classList.remove('kb-fit1');el.style.removeProperty('font-size');for(var k3=0;k3<kids.length;k3++)kids[k3].style.removeProperty('font-size')}
  }
 }
 var t; function later(){clearTimeout(t);t=setTimeout(fit,120)}
 if(document.readyState!=='loading')fit(); else document.addEventListener('DOMContentLoaded',fit);
 window.addEventListener('load',fit); window.addEventListener('resize',later);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 setTimeout(fit,1500);
})();
