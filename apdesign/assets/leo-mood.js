(() => {
 const choices={
 minimal:{image:'assets/style-minimal.jpg',title:'Лаконично',alt:'Светлый лаконичный интерьер',caption:'Свобода от лишнего'},
 atmosphere:{image:'assets/b-hero.jpg',title:'Атмосферно',alt:'Тёмное дерево, зелёный бархат и тёплый свет',caption:'Глубина и фактура'},
 bold:{image:'assets/style-bold.jpg',title:'Смело',alt:'Яркий эклектичный интерьер с синим диваном',caption:'Цвет и индивидуальность'}
 };
 const panel=document.querySelector('.mood-experience');
 if(panel){
  const visual=panel.querySelector('.mood-visual'),img=visual.querySelector('img'),controls=[...panel.querySelectorAll('[data-mood]')];
  let active='minimal';
  function choose(btn){
   const choice=choices[btn.dataset.mood];if(!choice)return;active=btn.dataset.mood;
   img.src=choice.image;img.alt=choice.alt;visual.dataset.image=choice.image;visual.dataset.name=choice.title;
   visual.querySelector('strong').textContent=choice.title;visual.querySelector('small').textContent=choice.caption;
   controls.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  }
  controls.forEach((btn,i)=>{btn.addEventListener('click',()=>choose(btn));btn.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const next=controls[(i+(e.key==='ArrowRight'?1:controls.length-1))%controls.length];next.focus();choose(next)})});
  if(!document.querySelector('#lightbox')){
   const d=document.createElement('dialog');d.className='mood-dialog';d.setAttribute('aria-label','Просмотр интерьера');
   d.innerHTML='<button type="button" aria-label="Закрыть" class="mood-close">×</button><img alt=""><p></p>';
   document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
   visual.addEventListener('click',()=>{const c=choices[active];d.querySelector('img').src=c.image;d.querySelector('img').alt=c.alt;d.querySelector('p').textContent=c.title+' · Концептуальная визуализация';d.showModal()})
  }
 }
 document.querySelectorAll('[data-service-intent]').forEach(b=>b.addEventListener('click',()=>{
  const select=document.querySelector('#leo-need,#need'); if(select&&[...select.options].some(o=>o.value===b.dataset.serviceIntent))select.value=b.dataset.serviceIntent;
 }))
})();
