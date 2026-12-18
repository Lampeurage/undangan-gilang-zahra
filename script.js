// ===== SETTING MUSIK & SPARKLE =====
const BPM_LAGU = 90;
const DURASI_SPARKLE = 2700; // sparkle habis di 2,7 detik, baru musik masuk

let musikSudahMain = false;
let audioMusik = null;

function suaraSparkle(){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain();
    master.gain.value = 0.18;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 3200;
    master.connect(filter);
    filter.connect(ctx.destination);
    const beat = 60 / BPM_LAGU;
    const nada = [587.33, 739.99, 880, 1174.66];
    nada.forEach((freq, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const mulai = ctx.currentTime + (i * beat);
      gain.gain.setValueAtTime(0, mulai);
      gain.gain.linearRampToValueAtTime(0.05, mulai + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, mulai + beat * 0.9);
      osc.connect(gain); gain.connect(master);
      osc.start(mulai); osc.stop(mulai + beat);
    });
  }catch(e){}
}

function mainMusikFade(){
  if(musikSudahMain) return;
  musikSudahMain = true;
  try{
    audioMusik = document.getElementById('musik');
    if(!audioMusik) return;
    audioMusik.volume = 0;
    audioMusik.play().catch(()=>{});
    let v = 0;
    const fade = setInterval(()=>{
      v += 0.05;
      if(v >= 0.6){ v = 0.6; clearInterval(fade); }
      audioMusik.volume = v;
    }, 150);
  }catch(e){}
}

function toggleMusik(){
  const btn = document.getElementById('musikBtn');
  if(!audioMusik) return;
  if(audioMusik.paused){ audioMusik.play(); btn.classList.remove('berhenti'); }
  else{ audioMusik.pause(); btn.classList.add('berhenti'); }
}

// ===== BUKA UNDANGAN - SPARKLE DULU, MUSIK NYUSUL =====
function bukaUndangan(){
  const cover = document.getElementById('cover');
  if(cover) cover.classList.add('buka');
  document.body.classList.add('terbuka');
  const btnMusik = document.getElementById('musikBtn');
  if(btnMusik) btnMusik.style.display = 'block';
  const menu = document.getElementById('menuBawah');
  if(menu) menu.style.display = 'flex';
  // 1. Sparkle bunyi dulu sendirian
  suaraSparkle();
  // 2. Musik baru masuk pas sparkle habis, biar nyambung, nggak tabrakan
  setTimeout(()=>{ mainMusikFade(); }, DURASI_SPARKLE);
  confettiEmas();
  setTimeout(()=>{ if(cover) cover.remove(); }, 1500);
  if(location.hash){
    setTimeout(()=>{
      const tujuan = document.querySelector(location.hash);
      if(tujuan) tujuan.scrollIntoView({behavior:'smooth'});
    }, 1600);
  } else {
    setTimeout(mulaiAuto, 2200);
  }
}

// ===== CONFETTI EMAS =====
function confettiEmas(){
  const wadah = document.getElementById('confetti');
  if(!wadah) return;
  for(let i=0;i<40;i++){
    const el = document.createElement('span');
    el.style.cssText = `position:absolute;left:${Math.random()*100}%;top:-10px;width:${6+Math.random()*6}px;height:${8+Math.random()*8}px;background:${['#e6c87a','#f3d98b','#c9a24b','#fff8e7'][Math.floor(Math.random()*4)]};border-radius:50%;opacity:.9;transition:transform 2.5s ease,opacity 2.5s ease;`;
    wadah.appendChild(el);
    requestAnimationFrame(()=>{
      el.style.transform = `translateY(${window.innerHeight+100}px) rotate(${Math.random()*360}deg)`;
      el.style.opacity = '0';
    });
    setTimeout(()=>el.remove(), 2600);
  }
}

// ===== LOADING =====
window.addEventListener('load', ()=>{
  setTimeout(()=>{
    const loading = document.getElementById('loading');
    if(loading) loading.classList.add('hilang');
  }, 1800);
});

// ===== COUNTDOWN =====
function mulaiAuto(){
  const target = new Date('2026-12-20T08:00:00').getTime();
  setInterval(()=>{
    const selisih = target - Date.now();
    if(selisih < 0) return;
    const hari = Math.floor(selisih / 86400000);
    const jam = Math.floor((selisih % 86400000) / 3600000);
    const menit = Math.floor((selisih % 3600000) / 60000);
    const detik = Math.floor((selisih % 60000) / 1000);
    const set = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };
    set('hari', hari); set('jam', jam); set('menit', menit); set('detik', detik);
  }, 1000);
}

// ===== SCROLL ANIMASI =====
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('muncul'); });
}, {threshold: 0.15});
document.querySelectorAll('.section').forEach(s=>observer.observe(s));

// ===== LIGHTBOX GALERI =====
function bukaFoto(src){
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('fotoLightbox');
  if(lb && img){ img.src = src; lb.style.display = 'flex'; }
}
function tutupFoto(){
  const lb = document.getElementById('lightbox');
  if(lb) lb.style.display = 'none';
}
