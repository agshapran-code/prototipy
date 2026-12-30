(() => {
 const get=id=>document.getElementById(id);
 const area=get('leo-area')||get('area'),need=get('leo-need')||get('need'),type=get('leo-type')||get('type'),geo=get('leo-location')||get('location');
 const mood=get('ap-mood'),pack=get('ap-package'),estimate=get('ap-estimate'),amount=get('ap-estimate-amount'),note=get('ap-estimate-note');
 if(!area||!need||!type||!mood||!pack||!estimate||!amount||!note)return;
 const form=area.closest('form'),result=get('result'),pkg=pack.closest('.ap-package-field'),nf=new Intl.NumberFormat('ru-RU');
 const rate={small:{basic:1850,optimal:3700,full:5500},mid:{basic:1750,optimal:3500,full:5000},large:{basic:1650,optimal:3300,full:4000}};
 let currentQuote='';
 function update(){
  const design=need.value==='Дизайн-проект',n=Number(area.value);
  pkg.hidden=!design;currentQuote='';estimate.hidden=true;
  if(!design){
   if(need.value==='Авторское сопровождение'){
    estimate.hidden=false;
    if(geo?.value==='Онлайн, любой регион России'){amount.textContent='По согласованию';note.textContent='Авторское сопровождение с выездами — Москва; Московская область по согласованию.';}
    else{amount.textContent='75 000 ₽/месяц';note.textContent='Стоимость по прайсу. Условия и объём согласуем отдельно.';currentQuote=amount.textContent;}
   }
   return;
  }
  if(type.value==='Дом'){estimate.hidden=false;amount.textContent='По согласованию';note.textContent='Загородные дома рассчитываются индивидуально.';return;}
  if(!area.value||n<1||n>2000||!Number.isFinite(n)||!area.validity.valid)return;
  const band=n<50?'small':n<=120?'mid':'large',r=rate[band][pack.value];if(!r)return;
  currentQuote=nf.format(Math.round(n*r))+' ₽';
  amount.textContent='≈ '+currentQuote;
  note.textContent=nf.format(r)+' ₽/м² × '+nf.format(n)+' м². '+((n===50||n===120)?'Граница тарифа уточняется. ':'')+'Минимальная стоимость и итоговая смета согласуются отдельно.';
  estimate.hidden=false;
 }
 [area,need,type,geo,mood,pack].filter(Boolean).forEach(e=>{e.addEventListener('change',update);e.addEventListener('input',update)});
 document.querySelectorAll('[data-mood-brief]').forEach(btn=>btn.addEventListener('click',()=>{
  const selected=document.querySelector('.mood-controls button[aria-pressed=true] span');
  if(selected&&[...mood.options].some(o=>o.value===selected.textContent.trim()))mood.value=selected.textContent.trim();
  need.value='Дизайн-проект';update();
 }));
 document.querySelectorAll('[data-service-intent]').forEach(btn=>btn.addEventListener('click',update));
 document.querySelectorAll('[data-contact],.open-contact,[data-package-cta]').forEach(btn=>btn.addEventListener('click',update));
 form.addEventListener('submit',e=>{
  if(!result||result.hidden)return;update();
  if(need.value==='Авторское сопровождение'&&geo?.value==='Онлайн, любой регион России')return;
  const parts=[type.value,nf.format(Number(area.value))+' м²',need.value,geo?.value];
  if(mood.value)parts.push('настроение: '+mood.value);
  if(need.value==='Дизайн-проект')parts.push('пакет: '+pack.selectedOptions[0].textContent);
  if(currentQuote)parts.push('ориентир: '+currentQuote);
  result.textContent='Демо-запрос: '+parts.filter(Boolean).join(' · ')+'. Ничего не отправлено.';
 });
 update();
})();
