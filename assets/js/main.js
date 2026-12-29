document.documentElement.classList.add('js');
(function(){
 const button=document.querySelector('[data-menu]'),nav=document.getElementById('mobile-nav');
 function closeMenu(restoreFocus=false){if(!button||!nav)return;nav.classList.remove('open');button.setAttribute('aria-expanded','false');if(restoreFocus)button.focus();}
 if(button&&nav){
  button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu(true);});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  window.matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
 }
 const copy=document.querySelector('[data-copy]');
 if(copy){copy.addEventListener('click',async()=>{
  const example=document.querySelector('[data-example]'),status=document.querySelector('[data-copy-status]');
  if(!example||!status)return;
  try{await navigator.clipboard.writeText(example.textContent.trim());status.textContent=copy.dataset.success;}
  catch{status.textContent=copy.dataset.failure;}
 });}
})();
