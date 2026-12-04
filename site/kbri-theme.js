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
 var SEL='.board_view .board-title .view_tit, .kb-intro .kb-t, #kbx h1';
 function fit(){
  var els=[].slice.call(document.querySelectorAll(SEL+', #doz_body h1')).filter(function(e,i,arr){return !e.closest('#kbh')&&arr.indexOf(e)===i});
  for(var i=0;i<els.length;i++){
   var el=els[i]; el.classList.remove('kb-fit1'); el.style.removeProperty('font-size');
   var kids=el.querySelectorAll('*'); for(var k=0;k<kids.length;k++)kids[k].style.removeProperty('font-size');
   var cw=el.clientWidth; if(!cw)continue;
   el.classList.add('kb-fit1');
   var fs=parseFloat(getComputedStyle(el).fontSize), floor=window.innerWidth<768?15:16, n=0;
   if(el.scrollWidth>cw+1){fs=Math.max(floor,Math.floor(fs*cw/el.scrollWidth*2)/2);el.style.setProperty('font-size',fs+'px','important');for(var k1=0;k1<kids.length;k1++)kids[k1].style.setProperty('font-size',fs+'px','important')}
   while(el.scrollWidth>cw+1&&fs>floor&&n<60){fs=Math.max(floor,fs-0.5);el.style.setProperty('font-size',fs+'px','important');for(var k2=0;k2<kids.length;k2++)kids[k2].style.setProperty('font-size',fs+'px','important');n++}
   if(el.scrollWidth>cw+1){el.classList.remove('kb-fit1');el.style.removeProperty('font-size');for(var k3=0;k3<kids.length;k3++)kids[k3].style.removeProperty('font-size')}
  }
 }
 var t; function later(){clearTimeout(t);t=setTimeout(fit,120)}
 if(document.readyState!=='loading')fit(); else document.addEventListener('DOMContentLoaded',fit);
 window.addEventListener('load',fit); window.addEventListener('resize',later);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 setTimeout(fit,1500); setTimeout(fit,3500); setTimeout(fit,7000);
})();

/* 2026-12-04 category intros : KBRI and Research pages share the #kbx intro form. Pages without one get it here; existing ones gain the English line. Shown on list pages only. */
(function(){
 var C={"/KBRI": {"cap": "KBRI, Korea Barbecue Research &amp; Institute", "h1": "About <em>KBRI</em>", "en": "Korea Barbecue Research &amp; Institute, since 2000.", "ko": "한국바비큐연구원", "p": ["한국바비큐연구원은 인류바비큐문명사를 바탕으로 바비큐 인문학을 연구하는 기관입니다.", "2000년부터 불과 화식, 분배와 공동체의 기원을 탐구해 왔습니다. 그 연구 위에서 스포츠바비큐(Sports Barbecue)와 프로바비큐어(Pro Barbecuer)의 정체성을 세우고, AI 이후 놀이로 돌아가는 인간의 사회를 준비합니다.", "이곳에는 연구원의 공식 소식과 연구보고서, 학술논문을 차례로 기록합니다."]}, "/shaka": {"cap": "KBRI, Founder &amp; President", "h1": "The <em>Founder</em>", "en": "Shaka Chaa, barbecue humanist.", "ko": "설립자 차영기", "p": ["차영기(Shaka Chaa)는 바비큐 인문학자이며 한국바비큐연구원의 설립자 겸 원장입니다.", "바비큐를 인류 최초의 화식에서 시작된 문명사로 읽고, 스포츠바비큐(Sports Barbecue)와 프로바비큐어(Pro Barbecuer)의 체계와 용어를 처음으로 정립했습니다. 바비큐 프로모터이자 퍼포머로 현장에 서며, 연구와 저술을 함께 이어 갑니다.", "이곳에서는 설립자의 이력과 저술, 연구와 활동을 소개합니다."]}, "/history": {"cap": "Research, KBRI Discipline", "h1": "Barbecue <em>History</em>", "en": "Two million years of fire, from Homo erectus to the modern pit.", "ko": "바비큐 역사", "p": ["바비큐 역사는 인류가 불로 고기를 익히기 시작한 때부터 오늘에 이르는 화식의 연대기를 다룹니다.", "호모 에렉투스(Homo erectus)의 첫 불에서 고대의 제의와 왕실의 연회를 거쳐, 대륙마다 다르게 자라난 조리 전통과 현대의 바비큐 대회까지, 바비큐가 지나온 길을 문헌과 유물로 추적합니다.", "이곳에서는 바비큐의 기원과 변천에 관한 연구와 자료를 기록하고 공유합니다."]}, "/science": {"cap": "Research, KBRI Discipline", "h1": "Barbecue <em>Science</em>", "en": "Heat, smoke and meat, read through physics and chemistry.", "ko": "바비큐 과학", "p": ["바비큐 과학은 불과 열, 연기와 고기 사이에서 일어나는 일을 과학의 언어로 설명합니다.", "열전달과 수분의 증발, 단백질의 변성과 마이야르 반응(Maillard reaction), 스모크링과 훈연 성분에 이르기까지, 맛과 질감이 만들어지는 원리를 실험과 문헌으로 검증합니다.", "이곳에서는 조리과학과 식품과학에 관한 연구와 자료를 기록하고 공유합니다."]}, "/technique": {"cap": "Research, KBRI Discipline", "h1": "Barbecue <em>Technique</em>", "en": "The craft of fire, from the first coal to the final slice.", "ko": "바비큐 기술", "p": ["바비큐 기술은 불을 다루고 고기를 익히는 손의 지식을 연구합니다.", "불을 피우고 다스리는 법, 온도와 시간의 운용, 손질과 염지, 휴지와 커팅까지, 현장에서 쌓인 기술을 체계로 묶어 프로바비큐어(Pro Barbecuer)의 기본기로 정리합니다.", "이곳에서는 조리 기술과 실무에 관한 연구와 자료를 기록하고 공유합니다."]}, "/equipment": {"cap": "Research, KBRI Discipline", "h1": "Barbecue <em>Equipment</em>", "en": "Tools of fire, from the stone hearth to the modern smoker.", "ko": "바비큐 장비", "p": ["바비큐 장비는 인간이 불을 다루기 위해 만들어 온 도구의 계보를 연구합니다.", "돌 화덕과 구덩이에서 그릴과 스모커, 연료와 측정 기구에 이르기까지, 장비의 구조와 원리를 분석하고 실제 성능을 검증합니다.", "이곳에서는 조리 도구와 장비에 관한 연구와 자료를 기록하고 공유합니다."]}, "/barbecueterminology": {"cap": "Research, KBRI Discipline", "h1": "Barbecue <em>Terminology</em>", "en": "A shared language for the craft and the study of barbecue.", "ko": "바비큐 용어", "p": ["바비큐 용어는 바비큐를 연구하고 실천하는 데 필요한 말을 정리합니다.", "현장에서 쓰이는 영어 용어와 문헌 속의 옛말, 연구원이 새로 정립한 개념어까지, 뜻과 쓰임을 정확히 밝혀 바비큐를 말하는 공통의 언어를 세웁니다.", "이곳에서는 바비큐 용어와 그 해설을 기록하고 공유합니다."]}}, EN={"/fellows": "The scholars who read humanity before the fire.", "/working-papers": "Research in progress, numbered and published in series."};
 function esc(s){return s}
 function run(){
  var p=location.pathname.replace(/\/+$/,'')||'/';
  var k=document.getElementById('kbx');
  if(k){ if(EN[p]&&!k.querySelector('.sub-en')){var h=k.querySelector('h1');if(h){var s=document.createElement('p');s.className='sub-en';s.textContent=EN[p];h.after(s)}} return }
  var c=C[p]; if(!c||/bmode=view/.test(location.search))return;
  var anchor=null, sm=document.querySelector('#doz_body [data-widget-type="sub_menu"]');
  if(sm)anchor=sm.closest('.doz_row');
  var html='<div class="in"><p class="cap">'+c.cap+'</p><h1>'+c.h1+'</h1><p class="sub-en">'+c.en+'</p><p class="ko">'+c.ko+'</p><div class="lede">'+c.p.map(function(x){return '<p>'+x+'</p>'}).join('')+'</div><div class="divider"></div></div>';
  var row=document.createElement('div'); row.className='kb-cat-row';
  var box=document.createElement('div'); box.id='kbx'; box.className='kb-cat'; box.innerHTML=html; row.appendChild(box);
  if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(row,anchor.nextSibling)}
  else{var m=document.querySelector('#doz_body main .inside')||document.querySelector('#doz_body main')||document.getElementById('doz_body'); if(!m)return; m.insertBefore(row,m.firstChild)}
 }
 if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();

/* 2026-12-04 post pages open at the top : Imweb scrolls a post view down to the board; bring it back to the top unless the reader has already scrolled or a #hash is set. */
(function(){
 if(!/bmode=view/.test(location.search)||location.hash)return;
 var moved=false; ['wheel','touchstart','keydown','mousedown'].forEach(function(e){window.addEventListener(e,function(){moved=true},{passive:true,once:true})});
 function top(){if(!moved&&window.scrollY>0)window.scrollTo(0,0)}
 if(document.readyState!=='loading')top(); else document.addEventListener('DOMContentLoaded',top);
 window.addEventListener('load',function(){top();setTimeout(top,200);setTimeout(top,600);setTimeout(top,1200)});
 setTimeout(top,300);
})();

/* 2026-12-04 home : The Distribution Times stack and issue list follow the board automatically. The newest four posts of /TheDistributiontimes replace the static ones as soon as the page loads; the static markup stays as a fallback. */
(function(){
 function pad(n){return (n<10?'0':'')+n}
 function run(){
  var box=document.querySelector('#kbh .kbh-dt'); if(!box)return;
  fetch('/TheDistributiontimes',{credentials:'same-origin'}).then(function(r){return r.text()}).then(function(t){
   var d=new DOMParser().parseFromString(t,'text/html'), seen={}, items=[];
   [].forEach.call(d.querySelectorAll('a[href*="bmode=view"]'),function(a){
    var m=(a.getAttribute('href')||'').match(/idx=(\d+)/); if(!m||seen[m[1]])return; seen[m[1]]=1;
    var card=a.closest('._card, .card, li, tr')||a;
    var tw=card.querySelector('.card-thumbnail-wrap, [style*="background-image"]'), img='';
    if(tw){var bm=(tw.getAttribute('style')||'').match(/url\((?:&quot;|["'])?([^"')&]+)/); if(bm)img=bm[1]}
    if(!img){var im=card.querySelector('img'); if(im)img=im.getAttribute('src')||im.getAttribute('data-src')||''}
    var title=((card.querySelector('.title')||a).textContent||'').replace(/\s+/g,' ');
    var nm=title.match(/통권\s*제\s*(\d+)\s*호/); var num=nm?+nm[1]:null;
    var dt='', lk=card.querySelector('[id^="like_btn_p"]'); if(lk){var dm=lk.id.match(/p(\d{4})(\d{2})(\d{2})/); if(dm)dt=dm[1]+'.'+dm[2]+'.'+dm[3]}
    items.push({idx:+m[1],img:img,num:num,date:dt});
   });
   items=items.filter(function(x){return x.img&&x.num}).sort(function(a,b){return b.idx-a.idx}).slice(0,4);
   if(items.length<1)return;
   var pile=box.querySelector('.kbh-pile'), imgs=pile?pile.querySelectorAll('img'):[];
   if(imgs.length===4){
    var order=[items[3]||items[items.length-1],items[2]||items[items.length-1],items[1]||items[0],items[0]];
    for(var i=0;i<4;i++){imgs[i].src=order[i].img}
    imgs[3].alt='The Distribution Times 분배경제신보 통권 제'+items[0].num+'호 1면';
    var cap=box.querySelector('.kbh-stackcap'); if(cap){var s=cap.querySelectorAll('span'); if(s[0])s[0].innerHTML='최신호&#160;&#160;통권 제'+items[0].num+'호'; if(s[1])s[1].textContent=items[0].date}
   }
   var ol=box.querySelector('ol.kbh-issues');
   if(ol){ol.innerHTML=items.map(function(x){return '<li><a href="/TheDistributiontimes/?bmode=view&amp;idx='+x.idx+'&amp;t=board"><img src="'+x.img+'" alt="통권 제'+x.num+'호" loading="lazy"><span class="kbh-ino">통권 제'+x.num+'호</span><span class="kbh-tiny">'+x.date+'</span></a></li>'}).join('')}
  }).catch(function(){});
 }
 if(document.readyState!=='loading')run(); else document.addEventListener('DOMContentLoaded',run);
})();
