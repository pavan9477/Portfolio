/* ----------------- Particle Background ----------------- */
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let w, h, particles;

function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
}
window.addEventListener('resize', resize);
resize();

function rand(min, max){ return Math.random()*(max-min)+min }

function createParticles() {
  particles = [];
  const count = Math.round((w*h)/60000); // scales with screen area
  for(let i=0;i<count;i++){
    particles.push({
      x: rand(0,w),
      y: rand(0,h),
      r: rand(0.6,2.2),
      vx: rand(-0.15,0.15),
      vy: rand(-0.05,0.05),
      hue: rand(200,270),
      alpha: rand(0.05,0.3)
    });
  }
}
createParticles();

function draw() {
  ctx.clearRect(0,0,w,h);
  // subtle radial gradient overlay
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'rgba(10,12,25,0.02)');
  g.addColorStop(1,'rgba(7,10,18,0.06)');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,w,h);

  for(const p of particles){
    p.x += p.vx;
    p.y += p.vy;

    if(p.x < -50) p.x = w + 50;
    if(p.x > w + 50) p.x = -50;
    if(p.y < -50) p.y = h + 50;
    if(p.y > h + 50) p.y = -50;

    ctx.beginPath();
    const c = `hsla(${p.hue},80%,60%,${p.alpha})`;
    ctx.fillStyle = c;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2, false);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

/* ----------------- Typing effect ----------------- */
const typingEl = document.getElementById('typing');
const words = [
  'Java • Core Java • OOP',
  'Frontend: HTML, CSS, JavaScript',
  'Building Responsive & Animated UI',
  'Learning Spring Boot & React'
];
let tIndex=0, charIndex=0, forward=true;

function typeLoop(){
  const word = words[tIndex];
  if(forward){
    charIndex++;
    if(charIndex>word.length){ forward=false; setTimeout(typeLoop,900); return; }
  } else {
    charIndex--;
    if(charIndex<0){ forward=true; tIndex=(tIndex+1)%words.length; setTimeout(typeLoop,250); return; }
  }
  typingEl.textContent = word.slice(0,charIndex);
  setTimeout(typeLoop, forward ? 60 : 30);
}
typeLoop();

/* ----------------- IntersectionObserver for reveal ----------------- */
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('visible');
  });
},{threshold:0.12});

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ----------------- Theme toggle (persist) ----------------- */
const themeToggle = document.getElementById('themeToggle');

function setLightTheme(){
  document.documentElement.style.setProperty('--bg','#ffffff');
  document.documentElement.style.setProperty('--panel','#ffffff');
  document.documentElement.style.setProperty('--muted','#475569');
  document.documentElement.style.setProperty('--text','#0b1220');
  document.documentElement.style.setProperty('--card-shadow','0 10px 30px rgba(2,6,23,0.06)');
  localStorage.setItem('theme','light');
  themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  // adjust body bg
  document.body.style.background = 'linear-gradient(180deg,#f8fafc, #f1f5f9)';
}
function setDarkTheme(){
  document.documentElement.style.setProperty('--bg','#0f1723');
  document.documentElement.style.setProperty('--panel','#0b1220');
  document.documentElement.style.setProperty('--muted','#9aa7bd');
  document.documentElement.style.setProperty('--text','#e6eef8');
  document.documentElement.style.setProperty('--card-shadow','0 10px 30px rgba(0,0,0,0.6)');
  localStorage.setItem('theme','dark');
  themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  document.body.style.background = 'linear-gradient(180deg,#071027 0%, #07111a 60%)';
}

themeToggle.addEventListener('click',()=>{
  if(localStorage.getItem('theme') === 'dark'){ setLightTheme(); }
  else { setDarkTheme(); }
});
if(localStorage.getItem('theme') === 'light'){ setLightTheme(); }
else { setDarkTheme(); }

/* ----------------- Copy Email ----------------- */
document.getElementById('copyEmail').addEventListener('click', async (e)=>{
  const email = 'PavanPawar5857@gmail.com';
  try{
    await navigator.clipboard.writeText(email);
    e.target.innerHTML = 'Copied ✓';
    setTimeout(()=> e.target.innerHTML = `${email} <i class="fa-regular fa-copy"></i>`,1400);
  }catch{
    alert('Copy email: ' + email);
  }
});

/* ----------------- Footer year ----------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ----------------- Make particle count adapt on resize (recreate) ----------------- */
let resizeTimer;
window.addEventListener('resize', ()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(()=> createParticles(), 250);
});
