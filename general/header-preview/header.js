const root=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const accountTrigger=document.getElementById('accountTrigger');
const accountMenu=document.getElementById('accountMenu');
const searchPanel=document.getElementById('searchPanel');
const saved=localStorage.getItem('hybrid-theme');
if(saved==='light'||saved==='dark')root.dataset.theme=saved;
function updateThemeIcon(){themeToggle.textContent=root.dataset.theme==='dark'?'☾':'☼'}
updateThemeIcon();
themeToggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('hybrid-theme',root.dataset.theme);updateThemeIcon()});
accountTrigger.addEventListener('click',()=>{accountMenu.hidden=!accountMenu.hidden;accountTrigger.setAttribute('aria-expanded',String(!accountMenu.hidden))});
document.getElementById('closeAccount').addEventListener('click',()=>{accountMenu.hidden=true;accountTrigger.setAttribute('aria-expanded','false')});
document.querySelectorAll('.account-option').forEach(option=>option.addEventListener('click',()=>{
 document.querySelectorAll('.account-option').forEach(x=>{x.classList.remove('selected');x.querySelector('i').textContent=''});
 option.classList.add('selected');option.querySelector('i').textContent='✓';
 accountTrigger.querySelector('img').src=option.dataset.image;
 accountTrigger.querySelector('b').textContent=option.dataset.name;
 accountMenu.hidden=true;accountTrigger.setAttribute('aria-expanded','false');
}));
document.getElementById('searchToggle').addEventListener('click',()=>{searchPanel.hidden=!searchPanel.hidden;if(!searchPanel.hidden)document.getElementById('searchInput').focus()});
document.getElementById('searchSubmit').addEventListener('click',()=>alert('Buscador de demostración: luego lo conectaremos con ForoActivo.'));
document.querySelector('.add-account').addEventListener('click',()=>alert('El cambio real de cuenta se conectará con ForoActivo.'));
