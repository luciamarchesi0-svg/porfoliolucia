/* CORE: language, images, header/footer, mobile nav, reveal, wordmark fit, lightbox, page transitions. Classic script (works on any static server). */
(function(){
'use strict';
var D=document, W=window, B=D.body, root=B.getAttribute('data-root')||'';
D.documentElement.classList.add('js');
var LM=W.LM=W.LM||{}; LM.root=root; LM.renderers={}; LM.hooks=[];
var reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
LM.reduce=reduce;
/* ---- language ---- */
var lang='en';
try{var s=localStorage.getItem('lm-lang'); if(s==='es'||s==='en')lang=s; else if((navigator.language||'').slice(0,2)==='es')lang='es';}catch(e){}
LM.lang=function(){return lang};
LM.t=function(k){var T=W.LM_T[lang]||W.LM_T.en; return (k in T)?T[k]:(W.LM_T.en[k]||k)};
LM.l=function(o){return o==null?'':(typeof o==='string'?o:(o[lang]||o.en||''))};
LM.esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
LM.setLang=function(l){ if(l===lang)return; lang=l; try{localStorage.setItem('lm-lang',l)}catch(e){} D.documentElement.lang=l; LM.render(true); };
D.documentElement.lang=lang;
/* ---- links ---- */
LM.url = {
  home: function() {
    return root + 'index.html';
  },

  work: function() {
    return root + 'work/index.html';
  },

  objects: function() {
    return root + 'objects/index.html';
  },

  studies: function() {
    return root + 'studies/index.html';
  },

  info: function() {
    return root + 'info/index.html';
  },

  project: function(p) {
    return root + 'projects/' + p.id + '.html';
  },

  object: function(p) {
    return root + 'objects/' + p.object + '/index.html';
  }
};
/* ---- images ---- */
LM.parse=function(k){var a=String(k).split('|');return{key:a[0],pos:a[1]||''}};
LM.src=function(key){return root+'images/'+key+'.webp'};
LM.pic=function(k,o){o=o||{};var p=LM.parse(k),d=(W.LM_IMG||{})[p.key]; if(!d)return '<div class="pic '+(o.cls||'')+'"></div>';
  var w=d[0],h=d[1],sw=w>=h?800:Math.round(800*w/h); if(sw>w)sw=w;
  var alt=LM.esc(o.alt||''), style=p.pos?' style="object-position:'+p.pos+'"':'';
  return '<div class="pic '+(o.cls||'')+'"'+(o.style?' style="'+o.style+'"':'')+'><img src="'+LM.src(p.key)+'" srcset="'+root+'images/'+p.key+'-sm.webp '+sw+'w, '+LM.src(p.key)+' '+w+'w" sizes="'+(o.sizes||'(max-width:700px) 100vw, 50vw')+'" width="'+w+'" height="'+h+'" alt="'+alt+'" '+(o.eager?'fetchpriority="high"':'loading="lazy" decoding="async"')+(o.lb?' data-lb data-full="'+LM.src(p.key)+'"':'')+style+'></div>'};
LM.imgOnly=function(k,o){o=o||{};var p=LM.parse(k),d=(W.LM_IMG||{})[p.key]; if(!d)return '';return '<img src="'+LM.src(p.key)+'" width="'+d[0]+'" height="'+d[1]+'" alt="'+LM.esc(o.alt||'')+'" loading="lazy" decoding="async"'+(p.pos?' style="object-position:'+p.pos+'"':'')+'>'};
/* ---- projects ---- */
LM.byId=function(id){return (W.LM_PROJECTS||[]).filter(function(p){return p.id===id})[0]};
LM.alt=function(p,i){return p.title+' — '+(i!=null?(i+1)+'/':'')+''};
/* ---- chrome ---- */
var NAV=[['work','work'],['objects','objects'],['studies','studies'],['info','info']];
LM.chrome=function(){
  var page=B.getAttribute('data-page'), home=page==='home', cur={work:'work',project:'work',objects:'objects',object:'objects',studies:'studies',info:'info'}[page];
  var links=NAV.map(function(n){return '<a href="'+LM.url[n[0]]()+'"'+(cur===n[0]?' aria-current="page"':'')+'>'+LM.t(n[1])+'</a>'}).join('');
  var langb='<span class="lang" role="group" aria-label="'+LM.t('lang_aria')+'"><button type="button" data-lang="en" aria-pressed="'+(lang==='en')+'">EN</button><span aria-hidden="true">/</span><button type="button" data-lang="es" aria-pressed="'+(lang==='es')+'">ES</button></span>';
  var bagb='<button type="button" class="bagbtn" data-bag-open aria-haspopup="dialog"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 5.5h11l-1 8h-9zM5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/></svg><span>'+LM.t('bag')+'</span> <span class="bagn" data-bag-n>0</span></button>';
  var h='<a class="skip" href="#main">'+LM.t('skip')+'</a><header class="hdr '+(home?'hdr--home':'hdr--page')+'" id="hdr"><a class="hdr__brand" href="'+LM.url.home()+'" aria-label="'+LM.t('home_aria')+'"><i>Lucía</i> Marchesi</a>'+
   '<nav class="nav" aria-label="'+LM.t('nav_aria')+'">'+links+langb+bagb+'</nav><button type="button" class="burger" id="burger" aria-expanded="false" aria-controls="mnav">'+LM.t('menu')+'</button></header>'+
   '<div class="mnav" id="mnav" aria-hidden="true" inert><nav aria-label="'+LM.t('nav_aria')+'">'+NAV.map(function(n){return '<a class="big" href="'+LM.url[n[0]]()+'"'+(cur===n[0]?' aria-current="page"':'')+'>'+LM.t(n[1])+'</a>'}).join('')+'</nav><div class="mnav__foot">'+langb+bagb+'</div></div>';
  return h};
LM.footer=function(){
  var n=(W.LM_SITE||{});
  return '<footer class="foot on-dark"><p class="foot__wm" data-fit="1" aria-hidden="true"><i>Lucía</i><span>Marchesi</span></p><div class="foot__grid">'+
   '<div class="foot__a"><span class="label">Lucía Marchesi</span><p>'+LM.t('ft_p')+'</p><p>'+LM.t('ft_avail')+'</p></div>'+
   '<div class="foot__b"><span class="label">'+LM.t('ft_site')+'</span><p>'+NAV.map(function(x){return '<a class="fl" href="'+LM.url[x[0]]()+'">'+LM.t(x[1])+'</a>'}).join('')+'</p></div>'+
   '<div class="foot__c"><span class="label">'+LM.t('ft_contact')+'</span><p><a class="fl" data-copy-email aria-live="polite" href="mailto:'+LM.esc(n.email)+'">'+LM.esc(n.email)+'</a><a class="fl" href="'+n.linkedin+'" target="_blank" rel="noopener">LinkedIn</a>'+(n.instagram?'<a class="fl" href="'+n.instagram+'" target="_blank" rel="noopener">Instagram</a>':'')+'</p></div></div>'+
   '<div class="foot__legal label"><span>'+LM.t('ft_rights')+' '+new Date().getFullYear()+'</span><span>Madrid</span></div></footer>';};
/* ---- render ---- */
LM.render=function(relang){
  var page=B.getAttribute('data-page'), fn=LM.renderers[page]; if(!fn)return;
  var y=W.scrollY, first=!D.getElementById('main');
  var open=D.getElementById('mnav')&&D.getElementById('mnav').classList.contains('open');
  D.getElementById('app').innerHTML=LM.chrome()+'<main id="main" tabindex="-1">'+fn()+'</main>'+LM.footer()+(W.LM_BAG?W.LM_BAG.html():'')+LM.lbHtml();
  var m=LM.meta&&LM.meta(page); if(m){D.title=m.title; var d=D.querySelector('meta[name=description]'); if(d&&m.desc)d.setAttribute('content',m.desc);}
  LM.bind(); if(W.LM_BAG)W.LM_BAG.bind(); LM.reveal(); LM.fit();
  if(relang){W.scrollTo(0,y); if(open)LM.menu(true);}
  LM.hooks.forEach(function(f){f()});
  if(W.LM_BAG)W.LM_BAG.count();
  D.fonts&&D.fonts.ready&&D.fonts.ready.then(LM.fit);
};
/* ---- header solid on scroll (home) ---- */
function hdrState(){var h=D.getElementById('hdr'); if(!h)return; if(B.getAttribute('data-page')==='home'){var c=D.querySelector('.cover'); var lim=c?c.offsetHeight-h.offsetHeight-8:80; h.classList.toggle('is-solid',W.scrollY>lim)}}
/* ---- menu ---- */
LM.menu = function(open) {
  var m = D.getElementById('mnav');
  var b = D.getElementById('burger');

  if (!m || !b) return;

  // Restore focus before hiding the menu
  if (!open && m.contains(D.activeElement)) {
    b.focus({preventScroll: true});

    if (m.contains(D.activeElement)) {
      D.getElementById('main').focus({
        preventScroll: true
      });
    }
  }

  m.classList.toggle('open', open);
  m.inert = !open;
  m.setAttribute('aria-hidden', String(!open));

  b.setAttribute('aria-expanded', String(open));
  b.textContent = open
    ? LM.t('close')
    : LM.t('menu');

  D.documentElement.classList.toggle('lock', open);

  var h = D.getElementById('hdr');

  if (open) {
    h.classList.add('is-solid');
  } else {
    hdrState();
  }
};
LM.bind=function(){
  var b=D.getElementById('burger'); b&&b.addEventListener('click',function(){LM.menu(!D.getElementById('mnav').classList.contains('open'))});
  D.querySelectorAll('[data-lang]').forEach(function(x){x.addEventListener('click',function(){LM.setLang(x.getAttribute('data-lang'))})});
  D.querySelectorAll('#mnav a').forEach(function(a){a.addEventListener('click',function(){LM.menu(false)})});
    /* ---- Copy email ---- */
  D.querySelectorAll('[data-copy-email]').forEach(function(a){
    var timer;

    a.addEventListener('click', function(e){
      e.preventDefault();

      var email = (W.LM_SITE || {}).email;
      if (!email) return;

      function success(){
        clearTimeout(timer);

        a.textContent = lang === 'es'
          ? 'Correo copiado'
          : 'Email copied';

        timer = setTimeout(function(){
          a.textContent = email;
        }, 2200);
      }

      function fallback(){
        var field = D.createElement('textarea');
        var ok = false;

        field.value = email;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';

        B.appendChild(field);
        field.select();

        try {
          ok = D.execCommand('copy');
        } catch(err){}

        field.remove();
        a.focus({preventScroll:true});

        if (ok) {
          success();
        } else {
          W.prompt(
            lang === 'es'
              ? 'Copia esta dirección de correo:'
              : 'Copy this email address:',
            email
          );
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          navigator.clipboard.writeText(email)
            .then(success, fallback);
        } catch(err){
          fallback();
        }
      } else {
        fallback();
      }
    });
  });
  hdrState();
};
/* ---- reveal with safety net ---- */
/* ---- Premium scroll reveal ---- */

LM.reveal = function(){

  var els = D.querySelectorAll('.rv, .rvi');

  if (
    reduce ||
    !('IntersectionObserver' in W)
  ) {
    els.forEach(function(el){
      el.classList.add('in');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function(entries){

      entries.forEach(function(entry){

        if(entry.isIntersecting){

          entry.target.classList.add('in');

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px 0px 0px'
    }
  );

  els.forEach(function(el){
    observer.observe(el);
  });

};
/* ---- wordmark fit: sets font-size so the text spans the container ---- */
LM.fit=function(){
  D.querySelectorAll('[data-fit]').forEach(function(el){
        var cs=getComputedStyle(el), avail=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight); if(avail<=0)return;
    var ratio=parseFloat(el.getAttribute('data-fit'))||1, fs=parseFloat(cs.fontSize);
    for(var i=0;i<2;i++){var r=D.createRange(); r.selectNodeContents(el); var w=r.getBoundingClientRect().width; if(!w)return; fs=fs*(avail*ratio)/w; el.style.fontSize=fs+'px';}
    if(el.classList.contains('cover__wm'))D.documentElement.style.setProperty('--wm-h',(W.innerWidth<=700?fs*1.7:fs*.86)+'px');
  });
};
/* ---- lightbox ---- */
LM.lbHtml=function(){return '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="'+LM.t('lb_dialog')+'" aria-hidden="true"><div class="lb__bar"><span id="lbc" class="num" aria-live="polite"></span><button type="button" id="lbx">'+LM.t('lb_close')+'</button></div><button type="button" class="lb__nav lb__prev" id="lbp" aria-label="'+LM.t('lb_prev')+'">←</button><img class="lb__img" id="lbi" alt=""><button type="button" class="lb__nav lb__next" id="lbn" aria-label="'+LM.t('lb_next')+'">→</button><div class="lb__foot" id="lbf"></div></div>'};
var lbList=[],lbI=0,lbFrom=null;
function lbShow(i){var lb=D.getElementById('lb'),it=lbList[i]; if(!it)return; lbI=i; var im=D.getElementById('lbi'); im.src=it.getAttribute('data-full')||it.src; im.alt=it.alt||'';
  D.getElementById('lbc').textContent=(i+1)+' '+LM.t('lb_count')+' '+lbList.length; D.getElementById('lbf').textContent=it.alt||''; var one=lbList.length<2; D.getElementById('lbp').hidden=one; D.getElementById('lbn').hidden=one;}
function lbOpen(img){var g=img.closest('[data-lbg]')||D.getElementById('main'); lbList=[].slice.call(g.querySelectorAll('img[data-lb]')); lbFrom=img; var lb=D.getElementById('lb'); lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); D.documentElement.classList.add('lock'); lbShow(Math.max(0,lbList.indexOf(img))); D.getElementById('lbx').focus();}
function lbClose(){var lb=D.getElementById('lb'); if(!lb||!lb.classList.contains('open'))return; lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); D.documentElement.classList.remove('lock'); lbFrom&&lbFrom.focus&&lbFrom.focus();}
LM.lbClose=lbClose;
D.addEventListener('click',function(e){
  var im=e.target.closest&&e.target.closest('img[data-lb]'); if(im){e.preventDefault();lbOpen(im);return}
  var id=e.target.id; if(id==='lbx'||id==='lb')lbClose(); else if(id==='lbp')lbShow((lbI-1+lbList.length)%lbList.length); else if(id==='lbn')lbShow((lbI+1)%lbList.length);
});
D.addEventListener('keydown',function(e){
  var lb=D.getElementById('lb'); var open=lb&&lb.classList.contains('open');
  if(e.key==='Escape'){ if(open)lbClose(); else if(D.getElementById('mnav')&&D.getElementById('mnav').classList.contains('open')){LM.menu(false);D.getElementById('burger').focus()} }
  if(open){ if(e.key==='ArrowLeft')lbShow((lbI-1+lbList.length)%lbList.length); if(e.key==='ArrowRight')lbShow((lbI+1)%lbList.length);
    if(e.key==='Tab'){var f=[].slice.call(lb.querySelectorAll('button:not([hidden])')); if(!f.length)return; var a=f[0],z=f[f.length-1]; if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}}
});
(function(){var x0=null;D.addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('.lb'))x0=e.touches[0].clientX},{passive:true});
 D.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50&&lbList.length>1)lbShow((lbI+(dx<0?1:-1)+lbList.length)%lbList.length)},{passive:true});})();
/* ---- page transitions (skipped for reduced motion) ---- */
D.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]'); if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
  var h=a.getAttribute('href'); if(!h||h.charAt(0)==='#'||/^(mailto:|tel:)/.test(h)||a.target==='_blank'||a.hasAttribute('download'))return;
  var u=new URL(a.href,location.href); if(u.origin!==location.origin||reduce)return; if(u.pathname===location.pathname&&u.hash)return;
  e.preventDefault(); B.classList.add('is-out'); setTimeout(function(){location.href=a.href},230);
});
W.addEventListener('pageshow',function(e){if(e.persisted){B.classList.remove('is-out');B.classList.add('is-in')}});
W.addEventListener('scroll',hdrState,{passive:true});
var rt;W.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){LM.fit();hdrState()},120)});
/* ---- boot ---- */
LM.boot=function(){LM.render(); B.classList.add('is-in'); setTimeout(function(){B.classList.add('is-in')},400)};
})();
