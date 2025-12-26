/* Ambient dots */
const dots = document.querySelector('.ambient-dots');
for (let i = 0; i < 18; i++) {
  const d = document.createElement('span');
  d.style.left = Math.random() * 100 + 'vw';
  d.style.animationDuration = 18 + Math.random() * 18 + 's';
  dots.appendChild(d);
}

/* Sakura sprinkles */
const sprinkles = document.querySelector('.sakura-sprinkles');
for (let i = 0; i < 22; i++) {
  const p = document.createElement('span');
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = 12 + Math.random() * 10 + 's';
  p.style.animationDelay = Math.random() * 5 + 's';
  sprinkles.appendChild(p);
}

/* Message reveal */
const finalSection = document.querySelector('.final-message');
const mainText = document.querySelector('.main-text');
const signature = document.querySelector('.signature');
let messageShown = false;

window.addEventListener('scroll', () => {
  if (messageShown) return;
  if (finalSection.getBoundingClientRect().top < window.innerHeight * 0.6) {
    messageShown = true;
    mainText.classList.remove('hidden');
    setTimeout(() => signature.classList.remove('hidden'), 2800);
  }
});

/* Flower interaction */
const flower = document.querySelector('.flower');
const aura = document.querySelector('.aura');
const waButton = document.querySelector('.wa-button');

let clicked = false;

flower.addEventListener('click', () => {

  // Glow + scale
  flower.style.transform = 'scale(1.15)';
  flower.style.filter = `
    drop-shadow(0 0 40px var(--glow-color))
    drop-shadow(0 0 80px var(--glow-color))
  `;

  // Aura on
  aura.classList.add('active');

  // Button appears IMMEDIATELY
  if (!clicked) {
    clicked = true;
    setTimeout(() => waButton.classList.remove('hidden'), 300);

    // Theme switch
    setTimeout(() => document.body.classList.add('blue-theme'), 400);
  }
});

/* Easter egg */
document.addEventListener('dblclick', () => {
  flower.style.filter += ' drop-shadow(0 0 60px rgba(255,255,255,0.5))';
  setTimeout(() => {
    flower.style.filter = flower.style.filter.replace(
      ' drop-shadow(0 0 60px rgba(255,255,255,0.5))',''
    );
  }, 900);
});
