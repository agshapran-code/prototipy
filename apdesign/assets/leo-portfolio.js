(()=>{const roots='assets/selection/',concept='assets/kut-gallery/';
const projects={kut:{title:'Кутузовский проспект',meta:'95 м² · дизайн-проект · 2026',slides:[
[roots+'kutuzovsky-5.jpg','Гостиная · авторская 3D-визуализация'],[roots+'kutuzovsky-9.jpg','Столовая · авторская 3D-визуализация'],...['Деталь столовой','Столовая и гостиная','Гостиная','Кухня и столовая','Медиастена','Обеденная зона','Вечерний свет','Кухня'].map((x,i)=>[concept+(i+1)+'.jpg',x+' · концепция декора по материалам проекта'])]},
eniteo:{title:'ЖК Eniteo',meta:'110 м² · дизайн-проект · 2025',slides:[[roots+'eniteo-2.jpg','Кухня · авторская 3D-визуализация'],[roots+'eniteo-bath-project.jpg','Ванная · авторская 3D-визуализация'],[roots+'eniteo-bath-progress.jpg','Ванная · фотография в процессе реализации']]},
volokolamsky:{title:'Волоколамский проезд',meta:'67 м² · дизайн-проект · 2026',slides:[[roots+'volokolamsky-3184.jpg','Фактура и мебель · фото отделки'],[roots+'volokolamsky-3182.jpg','Санузел · фотография отделки']]},
masterbath:{title:'Мастер-санузел',meta:'Авторские 3D-визуализации',slides:[['master-bath-1.jpg','Общий вид'],['master-bath-7.jpg','Душевая зона'],['master-bath-4.jpg','Детали и фактуры'],['master-bath-3.jpg','Зона умывальника'],['master-bath-5.jpg','Вечернее освещение'],['master-bath-6.jpg','Система хранения'],['master-bath-2.jpg','Ниши и полки'],['master-bath-8.jpg','Входная зона']].map(([n,c])=>[roots+n,c+' · авторская 3D-визуализация'])}};
const demo=new URLSearchParams(location.search).get('demo')==='1';
if(demo){
 const banner=document.getElementById('local-demo-label');banner.hidden=false;
 try{const records=JSON.parse(localStorage.getItem('apdesign-editor-demo-v1')||'[]');
 if(Array.isArray(records))records.filter(r=>r&&r.type==='project'&&r.status==='published'&&/^ap-[a-zA-Z0-9-]+$/.test(r.id)&&typeof r.title==='string').forEach(r=>{
 const key='local-'+r.id,photo=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.photo||'')?r.photo:'assets/editor-placeholder.svg';
 projects[key]={title:r.title.slice(0,100),meta:'Демо · '+String(r.category||'Проект').slice(0,70),description:String(r.description||'').slice(0,1500),slides:[[photo,'Демонстрационная карточка · локальные данные']]};
 const button=document.createElement('button');button.type='button';button.dataset.project=key;button.textContent=r.title.slice(0,100);button.setAttribute('aria-pressed','false');document.querySelector('.project-picker').append(button);
 })}catch(e){}
}
const keys=Object.keys(projects);
let active='kut',idx=0;
const get=id=>document.getElementById(id),full=get('portfolio-full'),cover=get('project-cover'),gallery=get('project-gallery');
function renderCover(){
 const project=projects[active],items=project.slides;
 get('project-title').textContent=project.title;get('project-meta').textContent=project.meta;
 get('project-count').textContent=(keys.indexOf(active)+1)+' / '+keys.length;
 [get('cover-first').src,get('cover-first').alt]=items[0];[get('cover-second').src,get('cover-second').alt]=items[1]||items[0];cover.classList.toggle('single-photo',items.length===1);get('cover-second').closest('.cover-shot').hidden=items.length===1;
 cover.href='#project-'+active;cover.setAttribute('aria-label','Открыть проект '+project.title);get('project-open').href=cover.href;
 document.querySelectorAll('[data-project]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.project===active)));
}
function changeProject(offset){active=keys[(keys.indexOf(active)+offset+keys.length)%keys.length];idx=0;renderCover()}
function renderFull(){const items=projects[active].slides,n=items.length;idx=(idx+n)%n;const item=items[idx];get('portfolio-full-img').src=item[0];get('portfolio-full-img').alt=item[1];get('portfolio-full-caption').textContent=item[1];get('portfolio-full-count').textContent=(idx+1)+' / '+n;get('full-prev').disabled=n<2;get('full-next').disabled=n<2}
function showGallery(key){
 active=key;idx=0;const p=projects[key];
 get('project-overview').hidden=true;get('project-detail').hidden=false;get('detail-title').textContent=p.title;get('detail-meta').textContent=p.meta;get('detail-count').textContent=p.slides.length+' '+(p.slides.length===1?'кадр':p.slides.length<5?'кадра':'кадров');
 const desc=get('detail-description');desc.textContent=p.description||'';desc.hidden=!p.description;gallery.replaceChildren();gallery.dataset.count=String(p.slides.length);
 p.slides.forEach(([src,caption],i)=>{const b=document.createElement('button'),img=new Image(),cap=document.createElement('span');b.type='button';b.className='project-frame';b.setAttribute('aria-label','Увеличить: '+caption);img.src=src;img.alt=caption;img.loading='lazy';img.draggable=false;cap.textContent=caption;b.append(img,cap);b.onclick=()=>{idx=i;renderFull();full.showModal()};gallery.append(b)});
 renderCover();get('detail-title').focus({preventScroll:true});get('project-detail').scrollIntoView({behavior:'smooth',block:'start'})
}
function route(){const match=location.hash.match(/^#project-([a-zA-Z0-9-]+)$/);if(match&&Object.hasOwn(projects,match[1])){showGallery(match[1])}else{get('project-overview').hidden=false;get('project-detail').hidden=true;renderCover()}}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.project;idx=0;if(!get('project-detail').hidden){location.hash='projects'}else renderCover()}));
get('project-prev').onclick=()=>changeProject(-1);get('project-next').onclick=()=>changeProject(1);
let dragged=false;
function swipe(surface,onChange,flag=false){let sx=0,sy=0,p=null;surface.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;if(flag)dragged=false;sx=e.clientX;sy=e.clientY;p=e.pointerId;try{surface.setPointerCapture(p)}catch{}});surface.addEventListener('pointerup',e=>{if(p!==e.pointerId)return;p=null;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){if(flag)dragged=true;onChange(dx<0?1:-1)}});surface.addEventListener('pointercancel',()=>{p=null});surface.addEventListener('dragstart',e=>e.preventDefault())}
swipe(cover,changeProject,true);cover.addEventListener('click',e=>{if(dragged){e.preventDefault();dragged=false}});
cover.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeProject(e.key==='ArrowLeft'?-1:1)}});
get('full-close').onclick=()=>full.close();
get('full-prev').onclick=()=>{idx--;renderFull()};get('full-next').onclick=()=>{idx++;renderFull()};
full.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();idx+=e.key==='ArrowLeft'?-1:1;renderFull()}});
swipe(get('full-stage'),offset=>{idx+=offset;renderFull()});full.addEventListener('click',e=>{if(e.target===full)full.close()});
full.addEventListener('close',()=>gallery.children[idx]?.focus({preventScroll:true}));
window.addEventListener('hashchange',route);route();
})();
