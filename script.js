/* ============================================================
   TIME
   ============================================================ */
const ptMonths = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const ptDays   = ['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];

function fmtTime(d){ return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'); }
function fmtDate(d){ return `${ptDays[d.getDay()]}, ${d.getDate()} de ${ptMonths[d.getMonth()]}`; }

function tickTime(){
  const now = new Date();
  const t = fmtTime(now);
  document.querySelectorAll('[id^="appTime"],[id^="lockStatusTime"],[id^="homeStatusTime"]').forEach(el=>el.textContent=t);
  document.getElementById('lockTime').textContent = t;
  document.getElementById('lockDate').textContent = fmtDate(now);
  document.getElementById('homeTimeBig').textContent = t;

  // Counter
  const start  = new Date('2025-11-18T00:00:00');
  const diff   = now - start;
  const days   = Math.floor(diff/86400000);
  const hours  = Math.floor((diff%86400000)/3600000);
  const mins   = Math.floor((diff%3600000)/60000);
  const secs   = Math.floor((diff%60000)/1000);
  const str    = `${days}d ${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  document.getElementById('homeCounterMini').textContent = str;
  document.getElementById('tmCount').textContent = str;

  const el = id => document.getElementById(id);
  if(el('lDays'))  el('lDays').textContent  = days;
  if(el('lHours')) el('lHours').textContent = String(hours).padStart(2,'0');
  if(el('lMins'))  el('lMins').textContent  = String(mins).padStart(2,'0');
  if(el('lSecs'))  el('lSecs').textContent  = String(secs).padStart(2,'0');

  // Calendar badge = day of month
  document.getElementById('calBadge').textContent = now.getDate();
}
tickTime();
setInterval(tickTime, 1000);

/* ============================================================
   CALENDAR RENDER
   ============================================================ */
function renderCalendar(){
  const now = new Date();
  document.getElementById('calMonthName').textContent = ptMonths[now.getMonth()];
  document.getElementById('calYearNum').textContent   = now.getFullYear();
  const y = now.getFullYear(), m = now.getMonth();
  const firstDay = new Date(y,m,1).getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();
  const grid = document.getElementById('calDays');
  grid.innerHTML = '';
  // Special days
  const specials = new Set([18]);
  for(let i=0;i<firstDay;i++){
    const d=document.createElement('div'); d.className='cal-day other';
    const prev = new Date(y,m,0).getDate()-firstDay+1+i;
    d.textContent=prev; grid.appendChild(d);
  }
  for(let d=1;d<=daysInMonth;d++){
    const el=document.createElement('div');
    let cls='cal-day';
    if(d===now.getDate()) cls+=' today';
    else if(specials.has(d)) cls+=' special';
    el.className=cls; el.textContent=d;
    el.onclick=()=>{
      if(d===18) showAlert('💕','18 de Novembro','O dia mais especial de todos — quando começou nossa história de amor. 🌹');
      else showAlert('📅','Dia '+d,'Mais um dia lindo para amar você. 💕');
    };
    grid.appendChild(el);
  }
  const rem = 42 - firstDay - daysInMonth;
  for(let d=1;d<=rem;d++){
    const el=document.createElement('div'); el.className='cal-day other'; el.textContent=d; grid.appendChild(el);
  }
}
renderCalendar();

/* ============================================================
   HEARTS BACKGROUND
   ============================================================ */
const emojis = ['💕','❤️','💖','🌹','✨','💗','🌸','💫','🫧','💞'];
function spawnHeart(){
  const el = document.createElement('span');
  el.className='h-float';
  el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
  el.style.left  = Math.random()*100+'vw';
  el.style.setProperty('--d', (7+Math.random()*8)+'s');
  el.style.setProperty('--delay', (Math.random()*4)+'s');
  el.style.fontSize = (.7+Math.random()*.7)+'rem';
  document.getElementById('heartBg').appendChild(el);
  setTimeout(()=>el.remove(), 15000);
}
setInterval(spawnHeart, 1200);

/* ============================================================
   SCREENS
   ============================================================ */
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function unlockPhone(){ showPage('homeScreen'); }
function goLock(){ showPage('lockScreen'); }

/* ============================================================
   APPS
   ============================================================ */
const openApps = [];

function openApp(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.add('open');
  openApps.push(id);
}

function closeApp(id){
  const el = document.getElementById(id);
  if(el) el.classList.remove('open');
  const i = openApps.lastIndexOf(id);
  if(i>-1) openApps.splice(i,1);
}

/* ============================================================
   CHAT
   ============================================================ */
function openChat(name, emoji, bg){
  if(name){
    document.getElementById('chatNameEl').textContent = name||'Dembinski ❤️';
    document.getElementById('chatAvatarEl').textContent = emoji||'💕';
    document.getElementById('chatAvatarEl').style.background = bg||'linear-gradient(135deg,#ff375f,#c2185b)';
  }
  document.getElementById('chatView').classList.add('open');
  const msgs = document.getElementById('chatMsgs');
  setTimeout(()=>msgs.scrollTop=msgs.scrollHeight, 100);
}
function closeChat(){ document.getElementById('chatView').classList.remove('open'); }
function openWA(){
  const msg = encodeURIComponent('Se você viu isso, você me ama e não tem mais como voltar atrás ❤️❤️');
  window.open('https://wa.me/5593991743705?text='+msg,'_blank');
}

/* ============================================================
   ALERT
   ============================================================ */
function showAlert(icon, title, msg){
  document.getElementById('alertIcon').textContent  = icon;
  document.getElementById('alertTitle').textContent = title;
  document.getElementById('alertMsg').textContent   = msg;
  document.getElementById('globalAlert').classList.add('show');
}
function closeAlert(){ document.getElementById('globalAlert').classList.remove('show'); }

/* ============================================================
   DIALER
   ============================================================ */
let dialNum = '';
function dialPress(n){
  dialNum += n;
  const d = document.getElementById('dialDisplay');
  d.innerHTML = dialNum + '<span class="dialer-cursor">|</span>';
}
function dialBackspace(){
  dialNum = dialNum.slice(0,-1);
  const d = document.getElementById('dialDisplay');
  d.innerHTML = dialNum + '<span class="dialer-cursor">|</span>';
}
function callHim(){
  showAlert('📞','Ligando...','Chamando: Dembinski ❤️\n+55 93 99174-3705\n\nSeu coração acelera ao ouvir a voz dele? 💕');
}

/* ============================================================
   MUSIC PLAYER
   ============================================================ */
const tracks = [
  { name:'Você É Minha',        artist:'Dembinski ft. Carmen',  dur:'3:42', icon:'💕' },
  { name:'Desde 18 de Novembro',artist:'Amor Infinito',          dur:'4:15', icon:'🌹' },
  { name:'Só Você',             artist:'Dembinski',              dur:'3:58', icon:'✨' },
  { name:'Aquela Madrugada',    artist:'Carmen & Dembinski',     dur:'5:02', icon:'🌙' },
  { name:'Brilho dos Seus Olhos',artist:'Apaixonado',            dur:'3:31', icon:'👁️' },
  { name:'Saudade de Você',     artist:'Dembinski',              dur:'4:44', icon:'💫' },
  { name:'Quando Você Sorri',   artist:'Carmen ft. Amor',        dur:'3:20', icon:'😊' },
];

let currentTrack = 0, isPlaying = false, progress = 35;
let musicInterval = null;

function renderQueue(){
  const list = document.getElementById('queueList');
  list.innerHTML = tracks.map((t,i)=>`
    <div class="queue-item ${i===currentTrack?'active':''}" onclick="selectTrack(${i})">
      <div class="queue-num">${i===currentTrack?'♪':(i+1)}</div>
      <div class="queue-thumb">${t.icon}</div>
      <div class="queue-info">
        <div class="queue-track">${t.name}</div>
        <div class="queue-artist">${t.artist}</div>
      </div>
      <div class="queue-dur">${t.dur}</div>
    </div>
  `).join('');
}

function updateTrackDisplay(){
  const t = tracks[currentTrack];
  document.getElementById('trackName').textContent      = t.name;
  document.getElementById('trackArtist').textContent    = t.artist;
  document.getElementById('trackAlbumName').textContent = 'Playlist do Nosso Amor 💕';
  document.getElementById('albumCover').textContent     = t.icon;
  document.getElementById('timeTot').textContent = t.dur;
  renderQueue();
}

function togglePlay(){
  isPlaying = !isPlaying;
  const btn = document.getElementById('playBtn');
  btn.textContent = isPlaying ? '⏸' : '▶';
  btn.classList.toggle('playing', isPlaying);
  if(isPlaying){
    musicInterval = setInterval(()=>{
      progress = (progress+0.3)%100;
      document.getElementById('progressFill').style.width = progress+'%';
      document.getElementById('progressDot').style.right  = (100-progress)+'%';
      // time display
      const parts = tracks[currentTrack].dur.split(':');
      const total = parseInt(parts[0])*60+parseInt(parts[1]);
      const cur   = Math.floor(total*progress/100);
      const m=Math.floor(cur/60), s=cur%60;
      document.getElementById('timeNow').textContent = m+':'+String(s).padStart(2,'0');
      if(progress>=99){ progress=0; nextTrack(); }
    }, 200);
  } else {
    clearInterval(musicInterval);
  }
}

function nextTrack(){
  currentTrack=(currentTrack+1)%tracks.length;
  progress=0;
  document.getElementById('progressFill').style.width='0%';
  updateTrackDisplay();
}
function prevTrack(){
  currentTrack=(currentTrack-1+tracks.length)%tracks.length;
  progress=0;
  document.getElementById('progressFill').style.width='0%';
  updateTrackDisplay();
}
function selectTrack(i){ currentTrack=i; progress=0; updateTrackDisplay(); if(isPlaying){clearInterval(musicInterval);isPlaying=false;togglePlay();} }
function toggleShuffle(){ document.getElementById('shuffleBtn').style.opacity = document.getElementById('shuffleBtn').style.opacity==='1'?'.4':'1'; }
function toggleRepeat(){ document.getElementById('repeatBtn').style.opacity = document.getElementById('repeatBtn').style.opacity==='1'?'.4':'1'; }
function seekMusic(e){
  const bar = document.getElementById('progressBar');
  const rect = bar.getBoundingClientRect();
  progress = ((e.clientX-rect.left)/rect.width)*100;
  document.getElementById('progressFill').style.width=progress+'%';
}

renderQueue();
updateTrackDisplay();

/* ============================================================
   SETTINGS TOGGLES
   ============================================================ */
function toggleSetting(row){
  const toggle = row.querySelector('.toggle-wrap');
  if(!toggle) return;
  toggle.classList.toggle('on');
  toggle.classList.toggle('off');
}

/* ============================================================
   DYNAMIC ISLAND
   ============================================================ */
function diIsland(){
  showAlert('🎵', 'Tocando agora', tracks[currentTrack].icon+' "'+tracks[currentTrack].name+'" — '+tracks[currentTrack].artist+'\n💕 Playlist do Nosso Amor');
}

/* ============================================================
   HOME INDICATOR SWIPE (touch)
   ============================================================ */
document.querySelectorAll('.home-indicator').forEach(el=>{
  el.addEventListener('touchstart',e=>{
    const start = e.touches[0].clientY;
    const onMove = ev=>{
      if(ev.touches[0].clientY - start < -30){
        el.click();
        document.removeEventListener('touchmove',onMove);
      }
    };
    document.addEventListener('touchmove',onMove,{passive:true});
    setTimeout(()=>document.removeEventListener('touchmove',onMove),1000);
  });
});

/* Swipe to unlock */
document.getElementById('lockScreen').addEventListener('touchstart',e=>{
  const sy = e.touches[0].clientY;
  const onM = ev=>{
    if(sy - ev.touches[0].clientY > 60){ unlockPhone(); document.removeEventListener('touchmove',onM); }
  };
  document.addEventListener('touchmove',onM,{passive:true});
  setTimeout(()=>document.removeEventListener('touchmove',onM),1000);
});
document.getElementById('lockScreen').addEventListener('click', unlockPhone);

/* Alert outside click */
document.getElementById('globalAlert').addEventListener('click',function(e){
  if(e.target===this) closeAlert();
});