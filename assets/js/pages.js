/* PAGE RENDERERS. Each returns the <main> HTML for the current language. Data comes from catalog.js / site.js / translations.js. */
(function(){
'use strict';
var W=window,D=document,LM=W.LM,t=function(k){return LM.t(k)},esc=LM.esc,P=function(){return W.LM_PROJECTS};
var S=W.LM_SITE;
function pj(id){return LM.byId(id)}
function lab(p){return LM.l(p.cat)}
function ttl(p){return esc(p.title)}
function wm(cls,fit){return '<'+(cls==='cover__wm'?'h1':'p')+' class="'+cls+'" data-fit="'+(fit||1)+'" aria-label="Lucía Marchesi"><i>Lucía</i><span>Marchesi</span></'+(cls==='cover__wm'?'h1':'p')+'>'}
function stag(label,l1,l2,l3,side){return '<div class="stag"><span class="label stag__label rv">'+label+'</span><h2 class="stag__h h-stag rv"><span class="i1">'+l1+'</span>'+(l2?'<span class="i2">'+l2+'</span>':'')+(l3?'<span class="i3">'+l3+'</span>':'')+'</h2>'+(side?'<div class="stag__side rv">'+side+'</div>':'')+'</div>'}
function pageTop(h,intro){return '<div class="pad page-top idx-head"><div class="grid"><h1 class="h-stag rv" style="grid-column:1/-1;font-size:clamp(56px,13vw,230px);line-height:.84;letter-spacing:-.05em;margin-bottom:clamp(20px,3vw,40px)">'+h+'</h1><p class="idx-intro lead rv" style="grid-column:4/11">'+intro+'</p></div></div>'}

/* ---- interactive archive (home 07 + /work/) ---- */
function archive(list){
  var rows=list.map(function(p,i){return '<li><a class="arow'+(i?'':' on')+'" href="'+LM.url.project(p)+'" data-i="'+i+'"><span class="label num">'+p.num+'</span><span><span class="t">'+ttl(p)+'</span><span class="m label">'+esc(lab(p))+'</span></span><span class="y label">'+esc(p.year||'')+'</span><span class="arow__thumb">'+LM.pic(p.thumb,{alt:'',sizes:'72px'})+'</span></a></li>'}).join('');
  var layers=list.map(function(p,i){return '<div class="layer'+(i?'':' on')+'" data-i="'+i+'" aria-hidden="true">'+LM.imgOnly(p.cover,{alt:''})+'</div>'}).join('');
  return '<div class="arch rv"><ul class="arch__list" aria-label="'+t('ar_label')+'">'+rows+'</ul><div class="arch__stage" aria-hidden="true">'+layers+'<span class="arch__cap label" id="archcap">'+ttl(list[0])+'</span></div></div>';
}
function bindArchive(){
  D.querySelectorAll('.arch').forEach(function(a){
    var rows=[].slice.call(a.querySelectorAll('.arow')),ls=[].slice.call(a.querySelectorAll('.layer')),cap=a.querySelector('#archcap'),list=P();
    function on(i){rows.forEach(function(r,k){r.classList.toggle('on',k===i)});ls.forEach(function(l,k){l.classList.toggle('on',k===i)}); var p=list[i]; if(cap&&p)cap.textContent=p.title}
    rows.forEach(function(r,i){r.addEventListener('mouseenter',function(){on(i)});r.addEventListener('focus',function(){on(i)})});
  });
}
LM.hooks.push(bindArchive);

/* ---- editorial composition slider ---- */
function slide(items,a,c,on,idx,total){
  var txt=items.map(function(it){var p=it.p; return '<div style="margin-bottom:'+(items.length>1?'26px':'0')+'"><span class="label">'+esc(lab(p))+'</span><h3>'+(it.tt?it.tt:ttl(p))+'</h3><p>'+it.tx+'</p><a class="tlink" href="'+(p.object?LM.url.object(p):LM.url.project(p))+'">'+t(p.object?'comp_view_obj':'comp_view')+' →</a></div>'}).join('');
  return '<div class="comp__row'+(on?' on':'')+'" role="group" aria-roledescription="slide" aria-label="'+idx+' / '+total+'"><div class="comp__a">'+LM.pic(a,{alt:items[0].p.title,sizes:'(max-width:700px) 80vw, 34vw'})+'</div><div class="comp__b">'+txt+'</div><div class="comp__c">'+LM.pic(c,{alt:items[items.length-1].p.title,sizes:'(max-width:700px) 80vw, 42vw'})+'</div></div>';
}
function composition(){
  var g=pj('giro'),d=pj('duet'),c=pj('candela'),a=pj('aurora');
  var s=[
   slide([{p:g,tt:t('comp_giro_t'),tx:t('comp_giro_p')}],'giro/giro-general1','giro/giro-enmano3',true,1,3),
   slide([{p:d,tt:t('comp_duet_t'),tx:t('comp_duet_p')}],'duet/duet-familiaposando2','duet/duet-superior1',false,2,3),
   slide([{p:c,tt:t('comp_candela_t'),tx:t('comp_candela_p')},{p:a,tx:esc(LM.l(a.line)||'')}],'candela/candela-generales1','aurora/foto-familia-de-producto',false,3,3)];
  return '<section class="comp pad" aria-label="'+t('comp_label')+'"><div class="comp__bar"><span class="label" style="margin-right:auto" id="compn" aria-live="polite">01 / 03</span><button type="button" data-comp="-1" aria-label="'+t('prev')+'">← '+t('prev')+'</button><button type="button" data-comp="1" aria-label="'+t('next')+'">'+t('next')+' →</button></div>'+s.join('')+'</section>';
}
function bindComp(){
  var rows=[].slice.call(D.querySelectorAll('.comp__row')); if(!rows.length)return; var i=0,n=D.getElementById('compn');
  function go(k){i=(k+rows.length)%rows.length;rows.forEach(function(r,x){r.classList.toggle('on',x===i)}); if(n)n.textContent='0'+(i+1)+' / 0'+rows.length}
  D.querySelectorAll('[data-comp]').forEach(function(b){b.addEventListener('click',function(){go(i+ +b.getAttribute('data-comp'))})});
}
LM.hooks.push(bindComp);

/* ---- home ---- */
function home(){
  var du=pj('duet'),gi=pj('giro');
  var cover='<section class="cover"><picture><source media="(max-width:700px)" srcset="'+LM.root+'images/duet/hero-mobile.webp" width="1400" height="1865"><img src="'+LM.root+'images/duet/hero-desktop.webp" width="2400" height="1350" alt="DUET — '+esc(LM.l(du.line))+'" fetchpriority="high"></picture>'+wm('cover__wm',1)+
   '<div class="cover__desc"><span>'+t('desc1')+'</span><span>'+t('desc2')+'</span></div><div class="cover__cap"><span class="label">'+t('cap_cover')+'</span><a class="tlink" href="'+LM.url.object(du)+'">'+t('discover')+' →</a></div></section>';
  var mani='<section class="stagsec pad" aria-label="'+t('mf_label')+'">'+stag(t('mf_label'),t('mf1'),t('mf2'),t('mf3'),
   [1,2,3].map(function(n){return '<div class="c"><span class="num label">0'+n+'</span><h3>'+t('c'+n+'t')+'</h3><p>'+t('c'+n+'p')+'</p></div>'}).join('')+'<div class="more"><a class="tlink" href="'+LM.url.info()+'">'+t('more_info')+' →</a></div>')+'</section>';
  var col='<section class="stagsec pad" style="padding-top:0" aria-label="'+t('col_label')+'">'+stag(t('col_label'),t('col1'),t('col2'),'','<div class="c" style="grid-column:1/-1"><p class="lead soft" style="max-width:34ch">'+t('col_p')+'</p><a class="tlink" href="'+LM.url.objects()+'">'+t('col_link')+' →</a></div>')+'</section>';
  var tag='<span class="tag">'+t('tag_dev')+'</span>';
  function ph(p,k,al){return '<div class="cell rvi"><a href="'+LM.url.object(p)+'" aria-label="'+esc(p.title)+' — '+t('tag_dev')+'">'+LM.imgOnly(k,{alt:al||p.title})+tag+'</a></div>'}
  function tx(l,h,p,href,lk){return '<div class="cell cell--text rv"><span class="label">'+l+'</span><h3>'+h+'</h3><p>'+p+'</p>'+(href?'<a class="tlink" href="'+href+'">'+lk+' →</a>':'')+'</div>'}
  var mx='<section class="pad matrix-wrap" style="padding-bottom:var(--section)" aria-label="'+t('col_label')+'"><div class="matrix">'+
   ph(du,'duet/duet-superior4')+tx('01 / '+t('mx_wood'),'DUET',t('mx_wood_p'),LM.url.object(du),t('comp_view_obj'))+ph(gi,'giro/giro-encendido1')+tx('02 / '+t('mx_light'),'GIRO',t('mx_light_p'),LM.url.object(gi),t('comp_view_obj'))+
   tx(t('col_label'),t('mx_all'),t('col_p'),LM.url.objects(),t('col_link'))+ph(du,'duet/duet-perspectivafamiliaiman')+tx(t('tag_dev'),t('obj_avail'),t('obj_status_note'),'','')+ph(gi,'giro/giro-enmano3')+'</div></section>';
  function wk(p,cls,k){return '<a class="'+cls+' wk rv" href="'+LM.url.project(p)+'">'+LM.pic(k||p.cover,{alt:p.title,sizes:'(max-width:700px) 100vw, 40vw'})+'<h3>'+ttl(p)+'</h3><span class="label">'+esc(LM.l(p.client)||lab(p))+(p.year?' · '+esc(p.year):'')+'</span></a>'}
  var c=pj('candela');
  var work='<section class="work pad" aria-label="'+t('wk_label')+'">'+stag(t('wk_label'),t('wk1'),t('wk2'),t('wk3'))+
   '<a class="wk-big wk rv" href="'+LM.url.project(c)+'" style="display:block">'+LM.pic('candela/render-lobby',{alt:c.title,sizes:'100vw'})+'<div class="wk-meta"><span class="n label">'+c.num+' — '+esc(lab(c))+'</span><h3>'+ttl(c)+'</h3><p>'+esc(LM.l(c.line))+'</p></div></a>'+
   '<div class="grid wk-pair">'+wk(pj('aurora'),'wk-a')+wk(pj('vesper'),'wk-b')+'</div>'+
   '<div class="grid wk-row wk-s">'+wk(pj('kyrre-shift'),'wk-s1')+wk(pj('holdup'),'wk-s2')+wk(pj('safestep'),'wk-s3')+wk(pj('v-pin'),'wk-s4')+'</div>'+
   '<div class="wk-foot"><a class="tlink" href="'+LM.url.work()+'">'+t('wk_all')+' →</a></div></section>';
  var arch='<section class="pad" style="padding-bottom:var(--section)" aria-label="'+t('ar_label')+'"><div class="archive-head"><h2 class="archive-head__title">'+t('ar_label')+'</h2><span class="label archive-head__hint">'+t('ar_hint')+'</span></div>'+archive(P())+'</section>';
  function mt(l,h,p){return '<div class="t rv">'+'<span class="label">'+l+'</span><h3>'+h+'</h3><p>'+p+'</p></div>'}
  function mp(k,cls){return LM.pic(k,{cls:cls,alt:'',sizes:'(max-width:700px) 100vw, 25vw'}).replace('class="pic ','class="pic rvi ')}
  var studies='<section class="stagsec pad" style="padding-bottom:0" aria-label="'+t('st_label')+'">'+stag(t('st_label'),t('st1'),t('st2'),t('st3'))+
   '<div class="mos">'+
   mt('01',t('st_wood'),t('st_wood_p')).replace('class="t','class="m1 t')+mp('studies/s-practicas-cortelaser7','m2')+mt('02',t('st_am'),t('st_am_p')).replace('class="t','class="m3 t push')+mp('studies/impresion-3d-frutera','m4 up')+
   mp('studies/materiales-compuestos-m-c-leva','m1')+mt('03',t('st_comp'),t('st_comp_p')).replace('class="t','class="m2 t')+mp('studies/s-orfebreria-anillo','m3 push')+mt('04',t('st_metal'),t('st_metal_p')).replace('class="t','class="m4 t up')+
   '</div><div class="wk-foot" style="padding-bottom:var(--section)"><a class="tlink" href="'+LM.url.studies()+'">'+t('st_all')+' →</a></div></section>';
  var J=W.LM_JOURNAL||[];
  var journal=J.length?'<section class="pad stagsec" aria-label="'+t('jr_label')+'"><span class="label">'+t('jr_label')+'</span><ul>'+J.map(function(j){return '<li><a class="arow" href="'+esc(j.href||'#')+'"><span class="label">'+esc(j.date)+'</span><span class="t">'+esc(LM.l(j.title))+'</span></a></li>'}).join('')+'</ul></section>':'';
  return cover+mani+composition()+col+mx+work+arch+studies+journal;
}

/* ---- work index ---- */
function workIdx(){return pageTop(t('idx_work_t'),t('idx_work_p'))+'<section class="pad" style="padding-bottom:var(--section)">'+archive(P())+'</section>'}

/* ---- project case study ---- */
function currentProject(){var id=D.body.getAttribute('data-project')||new URLSearchParams(location.search).get('p')||'candela'; return LM.byId(id)||LM.byId('candela')}
function gallery(keys,p,off){
  var out='',i=0,pat=['full','pair1','c8','pair2'],n=0;
  function fig(k,cls,j){return '<figure class="'+cls+' rv">'+LM.pic(k,{alt:p.title+' — '+(j+1+(off||0)),lb:true,sizes:cls==='full'?'100vw':'(max-width:700px) 100vw, 55vw'})+'</figure>'}
  while(i<keys.length){var kind=pat[n%4]; n++;
    if((kind==='pair1'||kind==='pair2')&&i+1>=keys.length)kind='c8';
    if(kind==='full')out+=fig(keys[i],'full',i++);
    else if(kind==='c8')out+=fig(keys[i],'c8',i++);
    else if(kind==='pair1'){out+=fig(keys[i],'l7',i)+fig(keys[i+1],'r5',i+1);i+=2}
    else{out+=fig(keys[i],'r7',i)+fig(keys[i+1],'l5',i+1);i+=2}}
  return out}
function credRows(p){
  var rows=[]; if(p.year)rows.push([t('k_year'),p.year]);
  (p.credits||[]).forEach(function(c){var k=c[0],lab=LM.t('k_'+k); if(lab==='k_'+k)lab=k; rows.push([lab,LM.l(c[1])])});
  return rows.map(function(r){return '<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>'}).join('')}
function project(){
  var p=currentProject(),L=P(),i=L.indexOf(p),nx=L[(i+1)%L.length],pv=L[(i-1+L.length)%L.length],c=LM.l(p.concept);
  var gal=p.gallery.slice(1);
  var meta='<span class="label">'+p.num+' / '+(L.length<10?'0':'')+L.length+'</span><span class="label">'+esc(lab(p))+'</span>'+(p.year?'<span class="label">'+esc(p.year)+'</span>':'');
  return '<div class="pj-top pad"><div class="pj-head"><h1 class="rv">'+ttl(p)+'</h1><div class="meta">'+meta+'</div></div></div>'+
   '<div class="pj-hero rv" data-lbg>'+LM.pic(p.hero,{alt:p.title,lb:true,eager:true,sizes:'100vw'})+'</div>'+
   '<section class="pj-concept pad grid"><span class="label">'+t('concept')+'</span><div class="b"><p class="lead rv">'+esc(c[0]||'')+'</p><div class="prose rv">'+c.slice(1).map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+'</div>'+(p.object?'<p class="pj-obj"><a class="tlink" href="'+LM.url.object(p)+'">'+t('view_object')+' →</a></p>':'')+'</div></section>'+
   '<section class="pad grid pj-gal" data-lbg>'+gallery(gal,p,1)+'</section>'+
   (p.process.length?'<section class="pj-proc pad" data-lbg><span class="label">'+t('process')+'</span><div class="grid pj-gal">'+gallery(p.process,p,100)+'</div></section>':'')+
   '<section class="pj-credits pad grid"><span class="label">'+t('credits')+'</span><dl>'+credRows(p)+'</dl></section>'+
   '<nav class="pj-nav" aria-label="'+t('next_project')+'"><a class="prev" href="'+LM.url.project(pv)+'"><span class="label">'+t('prev_project')+'</span><span class="nm" style="font-size:clamp(28px,3vw,48px)">'+ttl(pv)+'</span></a><a class="next" href="'+LM.url.project(nx)+'"><span class="bg" aria-hidden="true">'+LM.imgOnly(nx.cover,{alt:''})+'</span><span class="label">'+t('next_project')+'</span><span class="nm">'+ttl(nx)+'</span></a></nav>'+
   '<div class="pj-back"><a class="tlink" href="'+LM.url.work()+'">← '+t('back_work')+'</a></div>';
}

/* ---- objects index ---- */
function objects(){
  var rows=['duet','giro'].map(function(id,i){var p=pj(id); return '<article class="objrow grid'+(i?' rev':'')+'"><div class="a rv">'+LM.pic(p.cover,{alt:p.title,sizes:'(max-width:700px) 100vw, 40vw'})+'</div><div class="b rv"><span class="label status">'+t('obj_status')+'</span><h2>'+ttl(p)+'</h2><p>'+esc(LM.l(p.line))+'</p><a class="tlink" href="'+LM.url.object(p)+'">'+t('comp_view_obj')+' →</a></div><div class="c rv">'+LM.pic(p.gallery[3]||p.thumb,{alt:p.title,sizes:'(max-width:700px) 100vw, 33vw'})+'</div></article>'}).join('');
  return pageTop(t('idx_obj_t'),t('idx_obj_p'))+'<section class="pad" style="padding-bottom:var(--section)"><div class="objs">'+rows+'</div></section>';
}
/* ---- single object page ---- */
function acc(title,body,open){return '<details'+(open?' open':'')+'><summary>'+title+'</summary><div class="acc__b">'+body+'</div></details>'}

function currentObject(){
  return LM.byId(
    D.body.getAttribute('data-object') || 'duet'
  );
}

function object(){

  var p = currentObject(),
      c = LM.l(p.concept),
      mail = 'mailto:' + S.email
        + '?subject='
        + encodeURIComponent(t('req_subject') + ' — ' + p.title)
        + '&body='
        + encodeURIComponent(t('req_body') + p.title + '.');

  var g = p.gallery;

  /* ---------- Initial product images ---------- */

  var html = '';

  if (g.length) {
    html += LM.pic(g[0], {
      cls: 'wide rv',
      alt: p.title + ' — 1',
      lb: true,
      eager: true,
      sizes: '(max-width:1024px) 100vw, 58vw'
    });
  }

  if (g.length > 1) {

    html += '<div class="two">';

    g.slice(1, 3).forEach(function(key, i){

      html += LM.pic(key, {
        cls: 'rv',
        alt: p.title + ' — ' + (i + 2),
        lb: true,
        sizes: '(max-width:1024px) 50vw, 28vw'
      });

    });

    html += '</div>';
  }

  /* ---------- Remaining product gallery ---------- */

  var remaining = '';

  g.slice(3).forEach(function(key, i){

    remaining += LM.pic(key, {
      cls: 'rv',
      alt: p.title + ' — ' + (i + 4),
      lb: true,
      sizes: '(max-width:700px) 50vw, 33vw'
    });

  });

  /* ---------- Product information ---------- */

  var focus = (
    p.credits.filter(function(x){
      return x[0] === 'focus';
    })[0] || []
  )[1];

  var info =
    '<aside class="obj__info">' +
      '<span class="label status">' +
        t('obj_status') +
      '</span>' +

      '<h1>' + ttl(p) + '</h1>' +

      '<p class="lead">' +
        esc(LM.l(p.line)) +
      '</p>' +

      '<div class="obj__price">' +
        '<b>' + t('obj_soon') + '</b>' +
        '<span class="note">' +
          t('obj_status_note') +
        '</span>' +
      '</div>' +

      '<div class="btns">' +
        '<a class="btn btn--solid" href="' + mail + '">' +
          t('obj_req') +
        '</a>' +
        '<button type="button" class="btn" disabled>' +
          t('obj_avail') +
        '</button>' +
      '</div>' +

      '<div class="acc">' +

        acc(
          t('acc_about'),
          c.map(function(x){
            return '<p>' + esc(x) + '</p>';
          }).join(''),
          true
        ) +

        acc(
          t('acc_mat'),
          '<p>' + t('acc_mat_p') + '</p>'
        ) +

        acc(
          t('acc_design'),
          '<p>' + esc(LM.l(focus) || '') + '</p>' +
          '<p>' + t('tbc') + '</p>'
        ) +

        acc(
          t('acc_care'),
          '<p>' + t('acc_care_p') + '</p>'
        ) +

        acc(
          t('acc_ship'),
          '<p>' + t('acc_ship_p') + '</p>'
        ) +

        acc(
          t('acc_ret'),
          '<p>' + t('acc_ret_p') + '</p>'
        ) +

        acc(
          t('acc_safe'),
          '<p>' + t('acc_safe_p') + '</p>'
        ) +

      '</div>' +

      '<p style="margin-top:24px">' +
        '<a class="tlink" href="' +
          LM.url.project(p) + '">' +
          t('case_study') + ' →' +
        '</a>' +
      '</p>' +

    '</aside>';

  /* ---------- Editorial section ---------- */

  var ed =
    '<section class="obj__ed">' +
      '<div class="comp__row on" data-lbg>' +

        '<div class="comp__a">' +
          LM.pic(p.process[0] || p.gallery[1], {
            alt: p.title,
            lb: true,
            sizes: '(max-width:700px) 80vw, 34vw'
          }) +
        '</div>' +

        '<div class="comp__b">' +
          '<span class="label">' +
            t('obj_ed_t') +
          '</span>' +
          '<h3>' + ttl(p) + '</h3>' +
          '<p>' + esc(c[1] || c[0]) + '</p>' +
          '<a class="tlink" href="' +
            LM.url.project(p) + '">' +
            t('case_study') + ' →' +
          '</a>' +
        '</div>' +

        '<div class="comp__c">' +
          LM.pic(p.process[1] || p.gallery[2], {
            alt: p.title,
            lb: true,
            sizes: '(max-width:700px) 80vw, 42vw'
          }) +
        '</div>' +

      '</div>' +
    '</section>';

    /* ---------- Final page structure ---------- */

  return '<div class="obj">' +
    '<div class="obj__gal" data-lbg>' +
      html +
    '</div>' +
    info +
  '</div>' +
  (remaining
    ? '<section class="obj__more-gallery" data-lbg>' +
        remaining +
      '</section>'
    : ''
  ) +
  ed;
}


/* ---- studies ---- */
function studies(){
  var A=[['st_wood','st_wood_p',['studies/s-practicas-cortelaser7','studies/s-practicas-cortelaser4']],['st_am','st_am_p',['studies/impresion-3d-frutera','studies/s-pinitos','studies/s-contenedor','studies/s-practicas-impresora']],
   ['st_comp','st_comp_p',['studies/materiales-compuestos-m-c-leva','studies/s-m-c-auto','studies/s-m-c-textura-barco','studies/s-m-c-proceso-vacio-5']],['st_metal','st_metal_p',['studies/orfebreria-orfebreria','studies/s-orfebreria-anillo','studies/s-orfebreria-espejo']]];
  var n=0,sec=A.map(function(a){return '<section class="st pad grid"><div class="st__t rv"><span class="label">0'+(++n)+'</span><h2>'+t(a[0])+'</h2><p>'+t(a[1])+'</p></div><div class="st__g" data-lbg>'+a[2].map(function(k,i){return '<figure class="pic-wrap" style="display:contents">'+LM.pic(k,{alt:t(a[0])+' — '+(i+1),lb:true,cls:i===0&&a[2].length%2?'w3':'',sizes:'(max-width:700px) 50vw, 24vw'})+'</figure>'}).join('')+'</div></section>'}).join('');
  return pageTop(t('st_title'),t('st_intro'))+sec+'<p class="pad label" style="padding-block:24px 0;color:var(--color-ink-soft)">'+t('st_pending')+'</p><div style="height:var(--section)"></div>';
}
/* ---- info ---- */
function info(){
  var I=W.LM_INFO;
  var cv=function(a){return '<ul class="cv-list">'+a.map(function(x){return '<li><b>'+esc(LM.l(x.t))+'</b><div><span class="label">'+esc(LM.l(x.m))+'</span>'+(x.p?'<p>'+esc(LM.l(x.p))+'</p>':'')+'</div></li>'}).join('')+'</ul>'};
  function blk(l,b){return '<section class="in-b pad grid"><span class="label">'+l+'</span><div class="b rv">'+b+'</div></section>'}
  return '<div class="pad page-top in-hero grid"><div class="pic rv" style="grid-row:1">'+LM.imgOnly('about-me/portrait',{alt:'Lucía Marchesi'}).replace('loading="lazy"','fetchpriority="high"')+'</div><div class="txt rv"><h1 class="label" style="margin-bottom:18px">'+t('in_title')+'</h1><p class="lead">'+t('in_intro')+'</p><div class="in-dl"><a class="tlink" href="'+LM.root+S.cv+'" download>'+t('in_cv')+'</a><a class="tlink" href="'+LM.root+S.portfolio+'" download>'+t('in_pf')+'</a></div></div></div>'+
   blk(t('in_about'),'<div class="prose"><p>'+t('in_about_p')+'</p></div>')+
   blk(t('in_approach'),'<div class="prose"><p>'+t('in_a1')+'</p><p>'+t('in_a2')+'</p></div>')+
   blk(t('in_exp'),cv(I.exp))+blk(t('in_edu'),cv(I.edu))+
   blk(LM.l(I.skills.t),'<div class="prose"><p>'+esc(LM.l(I.skills.p))+'</p></div>')+blk(LM.l(I.lang.t),'<div class="prose"><p>'+esc(LM.l(I.lang.p))+'</p></div>')+
   blk(t('in_recog'),cv([{t:t('in_recog_1'),m:t('in_recog_1b')}]).replace(/<b>/,'<b>'))+
   blk(t('in_contact'),'<div class="prose"><p><a class="tlink" href="mailto:'+S.email+'">'+S.email+'</a></p><p><a class="tlink" href="'+S.linkedin+'" target="_blank" rel="noopener">LinkedIn</a></p></div>')+'<div style="height:var(--section)"></div>';
}
LM.renderers={home:home,work:workIdx,project:project,objects:objects,object:object,studies:studies,info:info};
LM.meta=function(page){
  var p;
  if(page==='project'){p=currentProject();return{title:p.title+' — Lucía Marchesi',desc:LM.l(p.line)}}
  if(page==='object'){p=currentObject();return{title:p.title+' — Objects — Lucía Marchesi',desc:LM.l(p.line)}}
  var m={home:['Lucía Marchesi — Industrial & Product Design, Madrid',t('desc2')],work:[t('idx_work_t')+' — Lucía Marchesi',t('idx_work_p')],objects:[t('idx_obj_t')+' — Lucía Marchesi',t('idx_obj_p')],studies:[t('st_title')+' — Lucía Marchesi',t('st_intro')],info:[t('in_title')+' — Lucía Marchesi',t('in_intro')]}[page];
  return m?{title:m[0],desc:m[1]}:null;
};
})();
