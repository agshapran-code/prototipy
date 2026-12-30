(()=>{
 const root=document.querySelector('.journey');
 if(!root)return;
 const stages=[
 {key:'brief',title:'Знакомство и бриф',text:'Объект и пожелания. Бюджет, который мы обсуждаем заранее.',image:'assets/selection/anna-mirror.jpg',alt:'Анна среди предметов дизайна',caption:'Анна · рабочие моменты',position:'50% 34%'},
 {key:'concept',title:'Планировка и концепция',text:'Каждому решению — своё место в плане. Три варианта планировки.',image:'assets/selection/kutuzovsky-5.jpg',alt:'Авторская визуализация гостиной на Кутузовском проспекте',caption:'Кутузовский проспект · визуализация Анны',position:'50% 62%'},
 {key:'detail',title:'Проработка решений',text:'Материалы и мебель — не наугад. Свет, чертежи и спецификации в выбранном пакете.',image:'assets/selection/anna-work-materials.jpg',alt:'Рабочая подборка материалов и фактур',caption:'Выбор материалов и фактур',position:'50% 50%'},
 {key:'realize',title:'Реализация и сопровождение',text:'Замысел не остаётся только на картинке. Сопровождение — по желанию.',image:'assets/selection/eniteo-bath-progress.jpg',alt:'Работы на объекте ЖК Eniteo',caption:'ЖК Eniteo · процесс реализации',position:'50% 52%'}
 ];
 const tabs=[...root.querySelectorAll('[data-stage]')],img=root.querySelector('.journey-visual img'),caption=root.querySelector('.journey-visual figcaption'),heading=root.querySelector('.journey-copy h3'),body=root.querySelector('.journey-copy p'),count=root.querySelector('.journey-count'),prev=root.querySelector('[data-stage-prev]'),next=root.querySelector('[data-stage-next]');let active=0;
 function set(n){active=Math.max(0,Math.min(stages.length-1,n));const d=stages[active];img.src=d.image;img.alt=d.alt;img.style.objectPosition=d.position;caption.textContent=d.caption;heading.textContent=d.title;body.textContent=d.text;count.textContent=String(active+1).padStart(2,'0')+' / 04';tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));prev.disabled=active===0;next.disabled=active===stages.length-1}
 tabs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));prev.addEventListener('click',()=>set(active-1));next.addEventListener('click',()=>set(active+1));set(0);
})();
