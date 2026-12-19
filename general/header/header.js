const root=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('hybrid-theme');
if(savedTheme==='light'||savedTheme==='dark')root.dataset.theme=savedTheme;
function updateThemeIcon(){themeToggle.textContent=root.dataset.theme==='dark'?'☾':'☼';themeToggle.setAttribute('aria-label',root.dataset.theme==='dark'?'Activar modo claro':'Activar modo oscuro')}
updateThemeIcon();
themeToggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('hybrid-theme',root.dataset.theme);updateThemeIcon()});
const switcherToggle=document.getElementById('switcherToggle'),switcherList=document.getElementById('switcherList');
const featuredAvatar=document.getElementById('featuredAvatar'),featuredName=document.getElementById('featuredName'),featuredMeta=document.getElementById('featuredMeta');
const avatarButtons=[...document.querySelectorAll('.switch-avatar')],listRows=[...document.querySelectorAll('.switcher-row')];
function selectAccount(index){const b=avatarButtons[index];if(!b)return;featuredAvatar.src=b.dataset.image;featuredName.innerHTML=`${b.dataset.first} <em>${b.dataset.last}</em>`;featuredMeta.textContent=b.dataset.meta;avatarButtons.forEach((x,i)=>x.classList.toggle('active',i===index));listRows.forEach((x,i)=>{x.classList.toggle('active',i===index);x.querySelector('i').textContent=i===index?'✓':''})}
avRows=listRows;avatarButtons.forEach((b,i)=>b.addEventListener('click',()=>selectAccount(i)));
function closeSwitcher(){switcherList.hidden=true;switcherToggle.setAttribute('aria-expanded','false')}
switcherToggle.addEventListener('click',()=>{switcherList.hidden=!switcherList.hidden;switcherToggle.setAttribute('aria-expanded',String(!switcherList.hidden))});
listRows.forEach((r,i)=>r.addEventListener('click',()=>{selectAccount(i);closeSwitcher()}));
document.getElementById('addAccount').addEventListener('click',()=>{switcherList.hidden=false;switcherToggle.setAttribute('aria-expanded','true')});
document.getElementById('connectAccount').addEventListener('click',()=>alert('Este botón es una maqueta. La conexión real de multicuenta se configurará al adaptar el diseño a ForoActivo.'));
const searchPanel=document.getElementById('searchPanel');
document.getElementById('searchToggle').addEventListener('click',()=>{searchPanel.hidden=!searchPanel.hidden;if(!searchPanel.hidden)document.getElementById('plotSearch').focus()});
document.getElementById('closeSearch').addEventListener('click',()=>searchPanel.hidden=true);
document.getElementById('searchSubmit').addEventListener('click',()=>alert('Buscador de demostración. Más adelante conectaremos las búsquedas con ForoActivo.'));
const facts=['Some therian lineages become more sensitive to sound during the quiet hours of the night.','A hybrid may inherit physical traits from both lineages, even when only one form is visible.','In Seoul, old neighbourhoods keep stories that never made it into the city records.','A scent can carry memories. For some species, it is as vivid as a photograph.'];let factPosition=0;
document.getElementById('nextFact').addEventListener('click',()=>{factPosition=(factPosition+1)%facts.length;const el=document.getElementById('factText');el.style.opacity='0';setTimeout(()=>{el.textContent=facts[factPosition];document.getElementById('factIndex').textContent=String(factPosition+1).padStart(2,'0');el.style.opacity='1'},180)});
