const root=document.documentElement;
const toggle=document.getElementById('theme-toggle');
const symbol=document.getElementById('theme-symbol');
function updateTheme(){
  const dark=root.dataset.theme!=='light';
  symbol.textContent=dark?'☀':'☾';
  toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]').content=dark?'#090909':'#f5f8f9';
}
toggle.addEventListener('click',()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('mono-theme',root.dataset.theme)}catch(e){}
  updateTheme();
});
updateTheme();
const menu=document.getElementById('menu-toggle');
const nav=document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{
  if(nav.classList.contains('open'))closeMenu();
  else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
if('IntersectionObserver' in window){
  const links=[...nav.querySelectorAll('a')];
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){links.forEach(a=>a.getAttribute('href')==='#'+entry.target.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
    });
  },{rootMargin:'-25% 0px -60% 0px'});
  links.forEach(a=>{const section=document.querySelector(a.getAttribute('href'));if(section)observer.observe(section)});
}
