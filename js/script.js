const canvasStars = document.getElementById('stars');
const ctxStars = canvasStars.getContext('2d');
const canvasFireworks = document.getElementById('fireworks');
const ctxFw = canvasFireworks.getContext('2d');

let stars = [];
let fireworks = [];
let bgTransition = 0;

// 🌙 Pantalla de bienvenida con efecto máquina de escribir
const welcome = document.getElementById('welcome-screen');
const welcomeText = document.getElementById('welcome-text');
const sky = document.getElementById('sky');
const message = "Bienvenida, Nikol 💕\nEste es nuestro cielo, hecho solo para ti.";

let index = 0;
function typeWriter() {
  if (index < message.length) {
    welcomeText.textContent += message.charAt(index);
    index++;
    setTimeout(typeWriter, 70);
  } else {
    setTimeout(() => {
      welcome.style.opacity = 0;
      setTimeout(() => {
        welcome.style.display = 'none';
        sky.style.display = 'block';
      }, 1000);
    }, 1500);
  }
}
typeWriter();

function resizeCanvas() {
  canvasStars.width = window.innerWidth;
  canvasStars.height = window.innerHeight;
  canvasFireworks.width = window.innerWidth;
  canvasFireworks.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ✨ Estrellas
for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvasStars.width,
    y: Math.random() * canvasStars.height,
    r: Math.random() * 1.5,
    d: Math.random()
  });
}

// ✨ Constelación K & N
const constellation = [
  {x: 0.25, y: 0.3}, {x: 0.3, y: 0.5}, {x: 0.25, y: 0.7},
  {x: 0.35, y: 0.3}, {x: 0.45, y: 0.7},
  {x: 0.55, y: 0.3}, {x: 0.55, y: 0.7}
];

// 💌 Mensajes de amor
const messages = [
  "Nikol, Keichy te ama demasiado ❤️💖",
"Cada día contigo es un regalo, Nikol 🌹💛",
"Keichy te adora, mi amor 💕🥰",
"Eres mi alegría, Nikol 😘💖",
"Mi corazón es tuyo, Nikol 💓💞",
"Contigo, Nikol, todo es mejor 🌟💛",
"Keichy no deja de pensar en ti 💭❤️",
"Eres mi mundo entero, Nikol 🌍💖",
"Gracias por ser tú, Nikol 💝😊",
"Keichy te quiere tal como eres 💕💗",
"Eres mi sol en los días nublados ☀️❤️",
"Cada instante contigo vale oro, Nikol ✨💛",
"Keichy te ama más de lo que imaginas 💓🥰",
"Eres mi paz y mi felicidad, Nikol 🌸💖",
"Siempre quiero verte sonreír, Nikol 😊💞",
"Keichy sueña contigo cada día 🌙💖",
"Eres mi refugio seguro, Nikol 🏡❤️",
"Contigo aprendí lo que es el amor verdadero 💕💛",
"Keichy te piensa en cada momento 💭💗",
"Eres mi dulce adicción, Nikol 🍭💖",
"Mi vida es mejor contigo, Nikol 🌟💓",
"Keichy no podría imaginar su vida sin ti 💖💛",
"Eres mi melodía favorita, Nikol 🎶❤️",
"Cada día me enamoro más de ti, Nikol 💘💖",
"Keichy siempre estará a tu lado 🤗💛",
"Eres mi mitad perfecta, Nikol 💕💞",
"Contigo, Nikol, soy completo ❤️💗",
"Keichy te adora con todo su corazón 💖🥰",
"Mi lugar feliz eres tú, Nikol 🌸💓",
"Eres mi amor eterno, Nikol 💘💖"

];
const loveMessage = document.getElementById('loveMessage');

// ❤️ Corazón central
const heart = {
  x: window.innerWidth/2,
  y: window.innerHeight/2,
  size: 80,
  growing: true
};

// 🌟 Partículas del corazón central
let heartParticles = [];

function drawHeart() {
  // latido
  if (heart.growing) heart.size += 0.3;
  else heart.size -= 0.3;
  if (heart.size > 90) heart.growing = false;
  if (heart.size < 80) heart.growing = true;

  ctxStars.save();
  ctxStars.translate(heart.x, heart.y);
  ctxStars.fillStyle = "rgba(255,105,180,0.7)";
  ctxStars.beginPath();
  // dibuja corazón simple usando Bezier
  ctxStars.moveTo(0, 0);
  ctxStars.bezierCurveTo(0, -heart.size/2, -heart.size, -heart.size/2, -heart.size, 0);
  ctxStars.bezierCurveTo(-heart.size, heart.size/2, 0, heart.size/1.2, 0, heart.size);
  ctxStars.bezierCurveTo(0, heart.size/1.2, heart.size, heart.size/2, heart.size, 0);
  ctxStars.bezierCurveTo(heart.size, -heart.size/2, 0, -heart.size/2, 0, 0);
  ctxStars.fill();
  ctxStars.restore();

  // partículas
  heartParticles.push({
    x: heart.x + (Math.random()*heart.size*2 - heart.size),
    y: heart.y + (Math.random()*heart.size*2 - heart.size),
    alpha: 1,
    r: Math.random()*2+1
  });
}

// 🌌 Animación de estrellas y fuegos
function drawStars() {
  ctxStars.clearRect(0, 0, canvasStars.width, canvasStars.height);

  // Fondo
  const gradient = ctxStars.createLinearGradient(0, 0, 0, canvasStars.height);
  gradient.addColorStop(0, '#0a1b2f');
  gradient.addColorStop(1, '#000');
  ctxStars.fillStyle = gradient;
  ctxStars.fillRect(0, 0, canvasStars.width, canvasStars.height);

  // Estrellas
  ctxStars.fillStyle = "#fff";
  stars.forEach(s => {
    ctxStars.beginPath();
    ctxStars.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctxStars.fill();
  });

  // Constelación
  ctxStars.strokeStyle = `rgba(255, 255, 255, ${0.3 + 0.3 * Math.sin(Date.now()/1000)})`;
  ctxStars.lineWidth = 1;
  ctxStars.beginPath();
  for (let i = 0; i < constellation.length - 1; i++) {
    const a = constellation[i];
    const b = constellation[i + 1];
    ctxStars.moveTo(a.x * canvasStars.width, a.y * canvasStars.height);
    ctxStars.lineTo(b.x * canvasStars.width, b.y * canvasStars.height);
  }
  ctxStars.stroke();
  constellation.forEach(c => {
    ctxStars.beginPath();
    ctxStars.arc(c.x * canvasStars.width, c.y * canvasStars.height, 2, 0, Math.PI*2);
    ctxStars.fill();
  });

  // ❤️ Corazón central
  drawHeart();

  // 🌟 Partículas
  heartParticles.forEach((p, i) => {
    ctxStars.fillStyle = `rgba(255,182,193,${p.alpha})`;
    ctxStars.beginPath();
    ctxStars.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctxStars.fill();
    p.y -= 0.5;
    p.alpha -= 0.005;
    if (p.alpha <= 0) heartParticles.splice(i,1);
  });
}

// 🎇 Fuegos artificiales
function createFirework(x, y) {
  for (let i=0;i<30;i++) {
    fireworks.push({
      x, y,
      angle: Math.random()*2*Math.PI,
      speed: Math.random()*4+2,
      alpha: 1
    });
  }
}

function drawFireworks() {
  ctxFw.clearRect(0,0,canvasFireworks.width,canvasFireworks.height);
  fireworks.forEach((p,i)=>{
    p.x += Math.cos(p.angle)*p.speed;
    p.y += Math.sin(p.angle)*p.speed;
    p.alpha -= 0.02;
    ctxFw.fillStyle = `rgba(255,${Math.random()*200},${Math.random()*200},${p.alpha})`;
    ctxFw.beginPath();
    ctxFw.arc(p.x,p.y,2,0,Math.PI*2);
    ctxFw.fill();
    if(p.alpha<=0) fireworks.splice(i,1);
  });
}

// 💌 Animación principal
function animate() {
  drawStars();
  drawFireworks();
  requestAnimationFrame(animate);
}
animate();

// 💖 Mensajes al hacer clic
document.body.addEventListener('click', (e)=>{
  const msg = messages[Math.floor(Math.random()*messages.length)];
  loveMessage.textContent = msg;
  loveMessage.style.opacity = 1;
  createFirework(e.clientX, e.clientY);
  setTimeout(()=>loveMessage.style.opacity=0,3000);
});

// mensajes automáticos
setInterval(()=>{
  const msg = messages[Math.floor(Math.random()*messages.length)];
  loveMessage.textContent = msg;
  loveMessage.style.opacity=1;
  setTimeout(()=>loveMessage.style.opacity=0,4000);
},10000);

// corazones flotantes
setInterval(()=>{
  const heartDiv = document.createElement('div');
  heartDiv.textContent = "💗";
  heartDiv.classList.add('heart');
  heartDiv.style.left = Math.random()*100+"vw";
  heartDiv.style.fontSize = Math.random()*20+10+"px";
  document.body.appendChild(heartDiv);
  setTimeout(()=>heartDiv.remove(),8000);
},1000);

// 🎵 Música segura
const audio = document.getElementById("music1");
let musicaIniciada = false;
function iniciarMusica() {
  if(!musicaIniciada){
    audio.play().then(()=>musicaIniciada=true).catch(err=>console.error(err));
  }
}
document.addEventListener("click", iniciarMusica);
document.addEventListener("touchstart", iniciarMusica);
