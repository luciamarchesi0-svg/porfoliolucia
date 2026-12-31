/* SHOPPING BAG — DEMO ONLY. In-memory state, no persistence, no payments. */
(function(){
'use strict';
var W=window,D=document,LM=W.LM; var items=[],err=false,from=null;
var DEMO={id:'demo-item',title:'DEMO ITEM',thumb:'duet/duet-superior4',qty:1};
function open(){var b=D.getElementById('bag'),s=D.getElementById('bagscrim'); if(!b)return; from=D.activeElement; draw(); b.classList.add('open');s.classList.add('open');b.setAttribute('aria-hidden','false'); D.documentElement.classList.add('lock'); setTimeout(function(){var c=D.getElementById('bagx'); c&&c.focus()},30)}
function close(){var b=D.getElementById('bag'),s=D.getElementById('bagscrim'); if(!b||!b.classList.contains('open'))return; b.classList.remove('open');s.classList.remove('open');b.setAttribute('aria-hidden','true'); D.documentElement.classList.remove('lock'); from&&from.focus&&from.focus()}
function count(){var n=items.reduce(function(a,i){return a+i.qty},0); D.querySelectorAll('[data-bag-n]').forEach(function(e){e.textContent=n})}
function body(){
  var t=LM.t, h='';
  if(err)h+='<div class="bag__err" role="alert">'+t('bag_err')+'</div>';
  if(!items.length)h+='<p class="bag__empty"><b>'+t('bag_empty')+'</b><br><br>'+t('bag_empty_p')+'</p><p style="margin-top:20px"><a class="tlink" href="'+LM.url.objects()+'">'+t('bag_continue')+' →</a></p>';
  else h+=items.map(function(i,k){return '<div class="bi">'+LM.pic(i.thumb,{alt:'',sizes:'84px'})+'<div><h3>'+LM.esc(i.title)+'</h3><p>'+t('tbc')+'</p><div class="qty" role="group" aria-label="'+t('bag_qty')+'"><button type="button" data-q="-1" data-k="'+k+'" aria-label="−">−</button><span aria-live="polite">'+i.qty+'</span><button type="button" data-q="1" data-k="'+k+'" aria-label="+">+</button></div><br><button type="button" class="rm" data-rm="'+k+'">'+t('bag_remove')+'</button></div><span class="num">—</span></div>'}).join('');
  return h}
function foot(){var t=LM.t; return '<div class="bag__sub"><span>'+t('bag_sub')+'</span><span>—</span></div><button type="button" class="btn btn--solid" id="bagco" '+(items.length?'':'disabled')+'>'+t('bag_checkout')+'</button><p class="note">'+t('bag_checkout_off')+'.</p>'}
function draw(){var b=D.getElementById('bagbody'),f=D.getElementById('bagfoot'); if(!b)return; b.innerHTML=body(); f.innerHTML=foot(); count();}
W.LM_BAG={
  html:function(){var t=LM.t; return '<div class="bag__scrim" id="bagscrim"></div><aside class="bag" id="bag" role="dialog" aria-modal="true" aria-label="'+t('bag_title')+'" aria-hidden="true"><div class="bag__head"><b class="label" style="color:var(--color-ink)">'+t('bag_title')+'</b><button type="button" id="bagx">'+t('close')+'</button></div><div class="bag__demo" role="status">'+t('bag_demo')+'</div><div class="bag__body" id="bagbody"></div><div class="bag__foot" id="bagfoot"></div><div class="bag__dev"><button type="button" data-dev="add">'+t('bag_dev_add')+'</button><button type="button" data-dev="err">'+t('bag_dev_err')+'</button><button type="button" data-dev="clear">'+t('bag_dev_clear')+'</button></div></aside>'},
  bind:function(){
    D.querySelectorAll('[data-bag-open]').forEach(function(b){b.addEventListener('click',function(){var m=D.getElementById('mnav'); if(m&&m.classList.contains('open'))LM.menu(false); open()})});
    D.getElementById('bagx').addEventListener('click',close); D.getElementById('bagscrim').addEventListener('click',close);
    D.getElementById('bag').addEventListener('click',function(e){var x=e.target;
      if(x.dataset.dev==='add'){err=false;var f=items[0]; if(f)f.qty++; else items.push(Object.assign({},DEMO)); draw()}
      else if(x.dataset.dev==='err'){err=true;draw()} else if(x.dataset.dev==='clear'){items=[];err=false;draw()}
      else if(x.dataset.q){var i=items[+x.dataset.k]; i.qty+=+x.dataset.q; if(i.qty<1)items.splice(+x.dataset.k,1); draw()}
      else if(x.dataset.rm){items.splice(+x.dataset.rm,1);draw()}
      else if(x.id==='bagco'){var p=(W.LM_COMMERCE&&W.LM_COMMERCE.enabled)?W.LM_CHECKOUT[W.LM_COMMERCE.provider]:W.LM_CHECKOUT.none; p.start(items).catch(function(){err=true;draw()})}});
    draw()},
  count:count
};
D.addEventListener('keydown',function(e){var b=D.getElementById('bag'); if(!b||!b.classList.contains('open'))return;
  if(e.key==='Escape')close();
  if(e.key==='Tab'){var f=[].slice.call(b.querySelectorAll('button:not([disabled]),a[href]')); if(!f.length)return; var a=f[0],z=f[f.length-1]; if(e.shiftKey&&D.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&D.activeElement===z){e.preventDefault();a.focus()}}});
})();
