const projects = {
  enthaithu: {title:'Enthaithu',category:'Short fiction · Incerto Films',youtube:'w_DqKQMA4D0'},
  threeg: {title:'3 Gifts',category:'Short fiction · Incerto Films',youtube:'T28RG1_MXl8'},
  twameva: {title:'Twameva Sharanam Mama',category:'Best Short Fiction · 17th IDSFFK | Cinematography & VFX: Nikhil Ravindra Shetty',youtube:'-4GPUtS0gfk',start:20},
  vfx: {title:'VFX Showcase',category:'Visual effects',file:'media/vfx.mp4',poster:'media/vfx.webp'},
  mukund: {title:'Mukund MGM Realty, Mangaluru - Promotional content',category:'Promotional content',youtube:'-o46ypSRg08',start:25},
  amruth: {title:'Amruth Organic Fertilizers - TVC',category:'Television commercial',youtube:'o7rM8rC4hEQ'},
  cinematography: {title:'Cinematography Reel',category:'Selected camera work',file:'media/cinematography-trimmed.mp4',poster:'media/temple.webp'},
  ajji: {title:'Ajji ill Restaurant - TVC',category:'Restaurant commercial',file:'media/ajji.mp4',poster:'media/ajji.webp'},
  gardening: {title:'Amruth Gardening Kit - Brand film',category:'Brand film',file:'media/gardening.mp4',poster:'media/gardening.webp'},
  athletics: {title:'Spreading Athletics',category:'Documentary trailer',youtube:'a96TbcBDVEs'},
  darussalam: {title:'Darussalam Education Society',category:'Documentary',youtube:'BfEgd58L_II'}
};
const gallery = {
  layout: {title:'Integra Robotics — R-ATV · Exploded view & technical layout',src:'media/robot-exploded.webp',alt:'R-ATV · Exploded view & technical layout'},
  assembly: {title:'Integra Robotics — R-ATV · Component visualisation',src:'media/robot-arm.webp',alt:'R-ATV · Component visualisation'},
  front: {title:'Integra Robotics — R-ATV · Product render',src:'media/robot-atv.webp',alt:'R-ATV · Product render'},
  rear: {title:'Integra Robotics — R-ATV · Alternate view',src:'media/robot-atv-rear.webp',alt:'R-ATV · Alternate view'},
  atv: {title:'Integra Robotics — R-ATV · Rear view',src:'media/robot-atv-side.webp',alt:'R-ATV · Rear view'},
  carbon: {title:'Integra Robotics — Carbon fibre arm · Product render',src:'media/robot-carbon.webp',alt:'Carbon fibre arm · Product render'}
};
const hero = document.getElementById('homepage-video');
const heroToggle = document.getElementById('hero-toggle');
let manuallyPaused = false;
function updateHeroButton(){
  heroToggle.classList.toggle('is-paused',hero.paused);
  heroToggle.setAttribute('aria-label',hero.paused?'Play homepage video':'Pause homepage video');
  heroToggle.querySelector('.toggle-label').textContent=hero.paused?'Play':'Pause';
}
hero.muted=true;
hero.addEventListener('play',updateHeroButton);
hero.addEventListener('pause',updateHeroButton);
heroToggle.addEventListener('click',()=>{
  if(hero.paused){manuallyPaused=false;hero.play().catch(updateHeroButton);}
  else{manuallyPaused=true;hero.pause();}
});
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){manuallyPaused=true;hero.pause();}
else{hero.play().catch(updateHeroButton);}
hero.addEventListener('error',()=>{heroToggle.hidden=true;});
const observer = new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)hero.pause();
    else if(!manuallyPaused&&!dialog.open)hero.play().catch(updateHeroButton);
  }
},{threshold:.1});
const menuButton=document.querySelector('.menu-toggle');
const mobileNav=document.getElementById('mobile-nav');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');mobileNav.hidden=true;}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Open navigation':'Close navigation');mobileNav.hidden=open;});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

const dialog=document.getElementById('media-dialog');
const player=document.getElementById('media-player');
const dialogTitle=document.getElementById('dialog-title');
const dialogCategory=document.getElementById('dialog-category');
const note=document.getElementById('dialog-note');
const sourceLink=document.getElementById('source-link');
const galleryControls=document.getElementById('gallery-controls');
let galleryKey=null;
let lastTrigger=null;
function openDialog(){
  hero.pause();
  document.body.classList.add('modal-open');
  if(!dialog.open){dialog.showModal();dialog.querySelector('.dialog-close').focus();}
}
function clearMedia(){player.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load();});player.replaceChildren();}
function openProject(key,trigger){
  const project=projects[key];if(!project)return;
  lastTrigger=trigger;clearMedia();galleryKey=null;
  dialogTitle.textContent=project.title;dialogCategory.textContent=project.category;galleryControls.hidden=true;sourceLink.hidden=false;
  if(project.youtube){
    const iframe=document.createElement('iframe');
    iframe.src=`https://www.youtube-nocookie.com/embed/${project.youtube}?autoplay=1&rel=0&playsinline=1&start=${project.start || 0}`;
    iframe.title=project.title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
    player.append(iframe);sourceLink.href=`https://www.youtube.com/watch?v=${project.youtube}${project.start ? `&t=${project.start}s` : ''}`;sourceLink.textContent='Watch on YouTube';note.textContent='If the player is unavailable, watch on YouTube.';
  }else{
    const video=document.createElement('video');video.src=project.file;video.poster=project.poster;video.controls=true;video.playsInline=true;video.preload='metadata';
    video.setAttribute('aria-label',project.title);player.append(video);sourceLink.href=project.file;sourceLink.textContent='Open video separately';note.textContent='';
    video.addEventListener('error',()=>{note.textContent='Unable to load the film. Try opening it separately.';});
    video.play().catch(()=>{note.textContent='Press play to watch the film.';});
  }
  openDialog();
}
function openImage(key,trigger){
  const item=gallery[key];if(!item)return;
  if(trigger)lastTrigger=trigger;
  clearMedia();galleryKey=key;dialogTitle.textContent=item.title;dialogCategory.textContent='Technical visuals';
  const img=document.createElement('img');img.src=item.src;img.alt=item.alt;player.append(img);
  sourceLink.hidden=true;galleryControls.hidden=false;note.textContent=`${Object.keys(gallery).indexOf(key)+1} of ${Object.keys(gallery).length}`;openDialog();
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>openImage(button.dataset.image,button)));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{clearMedia();document.body.classList.remove('modal-open');if(lastTrigger)lastTrigger.focus({preventScroll:true});const r=hero.getBoundingClientRect();if(!manuallyPaused&&r.bottom>0&&r.top<innerHeight)hero.play().catch(updateHeroButton);});
function stepGallery(step){if(!galleryKey)return;const keys=Object.keys(gallery);openImage(keys[(keys.indexOf(galleryKey)+step+keys.length)%keys.length]);}
document.getElementById('gallery-prev').addEventListener('click',()=>stepGallery(-1));
document.getElementById('gallery-next').addEventListener('click',()=>stepGallery(1));
dialog.addEventListener('keydown',e=>{if(galleryKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();stepGallery(e.key==='ArrowLeft'?-1:1);}});
observer.observe(hero);
(()=>{const fab=document.querySelector('.floating-contact'),c=document.getElementById('contact');if(!fab||!c||!('IntersectionObserver'in window))return;new IntersectionObserver(([e])=>fab.classList.toggle('is-hidden',e.isIntersecting),{threshold:.2}).observe(c);})();
