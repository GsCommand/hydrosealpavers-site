document.querySelectorAll('[data-scroll-target]').forEach(a=>a.onclick=ev=>{ev.preventDefault();document.getElementById(a.dataset.scrollTarget)?.scrollIntoView({behavior:'smooth',block:'start'})});
document.querySelectorAll('[data-top]').forEach(a=>a.onclick=ev=>{ev.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});
const dialog=document.getElementById('lightbox'),full=dialog.querySelector('img');
function updateStage(btn,stage){
 if(!btn.classList.contains('paired'))return;
 btn.dataset.stage=stage;btn.classList.toggle('is-after',stage==='after');btn.setAttribute('aria-pressed',String(stage==='after'));
 const next=stage==='after'?'Before':'After';btn.setAttribute('aria-label','Show '+next.toLowerCase()+': '+btn.dataset.label);
 btn.querySelector('.flip-hint').innerHTML='Tap for '+next.toLowerCase()+' <span aria-hidden="true">↻</span>';
 btn.querySelectorAll('.flip-face').forEach(face=>face.setAttribute('aria-hidden',String(!face.classList.contains('face--'+stage))));
}
function enlarge(btn){let im=btn.querySelector('.face--'+btn.dataset.stage+' img');if(!im)return;full.src=im.src;full.alt=im.alt;dialog.querySelector('.dialog-title').textContent=im.alt;dialog.showModal()}
function syncGallery(g){let paired=[...g.querySelectorAll('.paired')];let stages=new Set(paired.map(btn=>btn.dataset.stage));g.querySelectorAll('.stage-toggle').forEach(control=>{let selected=stages.size===1&&stages.has(control.dataset.show);control.classList.toggle('selected',selected);control.setAttribute('aria-pressed',String(selected))})}

function setMainTile(grid,tile){
 const current=grid.querySelector('.flip-tile.featured');
 if(!current||current===tile||tile.parentElement!==grid)return;
 // Swap both complete photo pairs without resetting their individual stages.
 const slot=document.createComment('photo swap');
 grid.replaceChild(slot,tile);
 grid.replaceChild(tile,current);
 grid.replaceChild(current,slot);
 current.classList.remove('featured');
 tile.classList.add('featured');
 current.querySelector('.main-select').hidden=false;
 tile.querySelector('.main-select').hidden=true;
 const button=tile.querySelector('.flip-button');
 button.focus({preventScroll:true});
 tile.scrollIntoView({block:'nearest',inline:'nearest'});
}
function addMainControls(gallery){
 const grid=gallery.querySelector('.flip-grid');
 if(!grid)return;
 const tiles=grid.querySelectorAll('.flip-tile');
 if(tiles.length<2)return;
 tiles.forEach(tile=>{
  const caption=tile.querySelector('figcaption'),label=caption.textContent;
  const span=document.createElement('span');
  span.className='caption-label';span.textContent=label;
  const select=document.createElement('button');
  select.type='button';select.className='main-select';select.textContent='Make main';
  select.setAttribute('aria-label','Make '+label+' the main image');
  select.hidden=tile.classList.contains('featured');
  select.onclick=()=>setMainTile(grid,tile);
  caption.replaceChildren(span,select);
 });
}
document.querySelectorAll('.gallery').forEach(g=>{
 addMainControls(g);
 g.querySelectorAll('.flip-button').forEach(btn=>btn.onclick=()=>{if(btn.classList.contains('paired')){updateStage(btn,btn.dataset.stage==='before'?'after':'before');syncGallery(g)}else enlarge(btn)});
 g.querySelectorAll('.enlarge').forEach(btn=>btn.onclick=()=>enlarge(btn.parentElement.querySelector('.flip-button')));
 g.querySelectorAll('.stage-toggle').forEach(btn=>btn.onclick=()=>{g.querySelectorAll('.paired').forEach(tile=>updateStage(tile,btn.dataset.show));syncGallery(g)});
 syncGallery(g);
});
dialog.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('click',ev=>{if(ev.target===dialog)dialog.close()});dialog.addEventListener('close',()=>full.removeAttribute('src'));
