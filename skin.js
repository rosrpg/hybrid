const root=document.documentElement;
const themeToggle=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('hybrid-theme');
if(savedTheme==='light'||savedTheme==='dark')root.dataset.theme=savedTheme;
function updateThemeIcon(){const dark=root.dataset.theme==='dark';themeToggle.textContent=dark?'☾':'☼';themeToggle.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro')}
updateThemeIcon();
themeToggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('hybrid-theme',root.dataset.theme);updateThemeIcon()});

/* Ocultar/mostrar paneles secundarios */
const collapseToggle = document.getElementById('collapseToggle');

collapseToggle.addEventListener('click', () => {
    const closed = document.body.classList.toggle('dashboard-collapsed');

    collapseToggle.setAttribute('aria-expanded', String(!closed));

    collapseToggle.querySelector('span').textContent = closed
        ? 'SHOW PANELS'
        : 'HIDE PANELS';
});

/* Selector de cuentas */
const switcherToggle=document.getElementById('switcherToggle'),switcherList=document.getElementById('switcherList');
const featuredAvatar=document.getElementById('featuredAvatar'),featuredName=document.getElementById('featuredName');
const switcherRows=[...document.querySelectorAll('.switcher-row')];
function closeSwitcher(){switcherList.hidden=true;switcherToggle.setAttribute('aria-expanded','false')}
switcherToggle.addEventListener('click',()=>{const opening=switcherList.hidden;switcherList.hidden=!opening;switcherToggle.setAttribute('aria-expanded',String(opening))});
switcherRows.forEach(row=>row.addEventListener('click',()=>{featuredAvatar.src=row.dataset.image;featuredName.innerHTML=`${row.dataset.first} <em>${row.dataset.last}</em>`;switcherRows.forEach(item=>{item.classList.remove('active');item.querySelector('i').textContent=''});row.classList.add('active');row.querySelector('i').textContent='✓';closeSwitcher()}));
document.getElementById('connectAccount').addEventListener('click',()=>alert('Este botón es una maqueta. La conexión real de multicuenta se configurará al adaptar el diseño a ForoActivo.'));

/* Buscador único */
const searchPanel=document.getElementById('searchPanel');
document.getElementById('searchToggle').addEventListener('click',()=>{searchPanel.hidden=!searchPanel.hidden;if(!searchPanel.hidden)document.getElementById('searchInput').focus()});
document.getElementById('closeSearch').addEventListener('click',()=>searchPanel.hidden=true);
document.getElementById('searchForm').addEventListener('submit',event=>{event.preventDefault();const query=document.getElementById('searchInput').value.trim();if(query)alert(`Búsqueda de demostración: "${query}". Luego conectaremos este campo con el buscador de ForoActivo.`)});

/* ==== WEATHER POPUP ==== */

const weatherToggle = document.getElementById('weatherToggle');
const weatherPopup = document.getElementById('weatherPopup');
const closeWeather = document.getElementById('closeWeather');

function openWeather() {
weatherPopup.hidden = false;
weatherToggle.setAttribute('aria-expanded', 'true');
}

function hideWeather() {
weatherPopup.hidden = true;
weatherToggle.setAttribute('aria-expanded', 'false');
}

weatherToggle.addEventListener('click', () => {

if (weatherPopup.hidden) {
    openWeather();
} else {
    hideWeather();
}

});

closeWeather.addEventListener('click', hideWeather);

/* Cerrar al hacer clic fuera */

document.addEventListener('click', (event) => {

if (
    !weatherPopup.hidden &&
    !document.querySelector('.nav-shell').contains(event.target)
) {
    hideWeather();
}

});

/* Cerrar con Escape */

document.addEventListener('keydown', (event) => {

if (event.key === 'Escape' && !weatherPopup.hidden) {
    hideWeather();
}

});

/* Notice Board: cuatro noticias */
const notices=[
{type:'ANNOUNCEMENT',title:'The community guide has been <em>updated.</em>',text:'Take a look at the latest changes before creating your character.',author:'STAFF TEAM',date:'18.12.20XX'},
{type:'COMMUNITY NEWS',title:'A new chapter is <em>beginning.</em>',text:'We have added new information to the setting and expanded the possibilities for character connections.',author:'STAFF TEAM',date:'12.12.20XX'},
{type:'IMPORTANT',title:'Keep your profiles <em>up to date.</em>',text:'Remember to review your character information and update any details that have changed.',author:'MODERATION',date:'05.12.20XX'},
{type:'COMMUNITY',title:'The city is waiting for <em>your story.</em>',text:'Visit the open calls section to find connections and start writing with other members.',author:'STAFF TEAM',date:'01.12.20XX'}
];
let noticePosition=0;
function renderNotice(){const n=notices[noticePosition],slide=document.getElementById('noticeSlide');slide.style.animation='none';void slide.offsetWidth;slide.style.animation='';document.getElementById('noticeType').textContent=n.type;document.getElementById('noticeTitle').innerHTML=n.title;document.getElementById('noticeText').textContent=n.text;document.getElementById('noticeAuthor').textContent=n.author;document.getElementById('noticeDate').textContent=n.date;document.getElementById('noticeIndex').textContent=String(noticePosition+1).padStart(2,'0')}
document.getElementById('nextNotice').addEventListener('click',()=>{noticePosition=(noticePosition+1)%notices.length;renderNotice()});
document.getElementById('previousNotice').addEventListener('click',()=>{noticePosition=(noticePosition-1+notices.length)%notices.length;renderNotice()});

/* Evento desplegable */
const eventTrigger=document.getElementById('eventTrigger'),eventDetails=document.getElementById('eventDetails');
eventTrigger.addEventListener('click',()=>{const opening=eventDetails.hidden;eventDetails.hidden=!opening;eventTrigger.setAttribute('aria-expanded',String(opening))});

/* Did you know */
const facts=[
'Some therian lineages become more sensitive to sound during the quiet hours of the night.',
'A hybrid may inherit physical traits from both lineages, even when only one form is visible.',
'In Seoul, old neighbourhoods keep stories that never made it into the city records.',
'A scent can carry memories. For some species, it is as vivid as a photograph.'
];let factPosition=0;
document.getElementById('nextFact').addEventListener('click',()=>{factPosition=(factPosition+1)%facts.length;const el=document.getElementById('factText');el.style.opacity='0';setTimeout(()=>{el.textContent=facts[factPosition];document.getElementById('factIndex').textContent=String(factPosition+1).padStart(2,'0');el.style.opacity='1'},180)});

/* SEOUL CLOCK */

const seoulClock = document.getElementById('seoulClock');

function updateSeoulClock() {

    const now = new Date();

    const time = new Intl.DateTimeFormat('en-GB', {

        timeZone: 'Asia/Seoul',

        hour: '2-digit',

        minute: '2-digit',

        hour12: false

    }).format(now);

    seoulClock.textContent = time;

}

updateSeoulClock();

setInterval(updateSeoulClock, 1000);

/* NAVEGACIÓN SEOUL */

document.querySelectorAll('.seoul-nav').forEach(nav => {

    const mainButton = nav.querySelector('.seoul-trigger');

    mainButton.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    nav.querySelectorAll('.zone-trigger').forEach(button => {

        button.addEventListener('click', () => {

            const zone = button.closest('.seoul-zone');
            const wasActive = zone.classList.contains('active');

            nav.querySelectorAll('.seoul-zone').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.zone-trigger').classList.remove('active');
            });

            if (!wasActive) {
                zone.classList.add('active');
                button.classList.add('active');
            }

        });

    });

});
