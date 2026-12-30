(()=>{const params=new URLSearchParams(location.search),print=document.documentElement.dataset.leoPrint||'fur';
document.querySelectorAll('[data-portfolio-link]').forEach(a=>{a.href='leo-portfolio.html?print='+encodeURIComponent(print)+(a.dataset.portfolioProject?'#project-'+encodeURIComponent(a.dataset.portfolioProject):'')});
document.querySelectorAll('[data-landing-link]').forEach(a=>{a.href=(print==='harmony'?'harmony.html?source=portfolio':'leo.html?print='+encodeURIComponent(print))+(a.dataset.landingLink==='contact'?'#contact':'#top')});
const dock=document.getElementById('leo-dock');
if(dock){const update=()=>{dock.classList.toggle('shown',window.scrollY>350)};window.addEventListener('scroll',update,{passive:true});update();}
if(params.get('contact')==='1'){document.querySelector('.leo-actions button[data-contact]')?.click()}
})();
