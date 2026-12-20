// Troque, reordene ou remova fotos só nesta lista (máximo 6).
const FOTOS = [1, 2, 3, 4, 5, 6].map(n => `assets/images/galeria/cabelo-0${n}.jpg`);

(async () => {
  const caixa = document.querySelector('.carrossel'), trilho = caixa.firstElementChild;
  const ok = (await Promise.all(FOTOS.slice(0, 6).map(src => new Promise(r => {
    const i = new Image(); i.onload = () => r(src); i.onerror = () => r(null); i.src = src;
  })))).filter(Boolean);
  if (!ok.length) { document.querySelector('#galeria').hidden = true; return; }
  const item = (s, i, copia) => `<button type="button" ${copia ? 'tabindex="-1" aria-hidden="true"' : ''} aria-label="Ampliar foto ${i + 1}"><img src="${s}" alt="Trabalho do salão ${i + 1}"></button>`;
  const vezes = Math.ceil(6 / ok.length) + 2;   // evita espaços vazios
  trilho.innerHTML = Array.from({ length: vezes }, (_, v) => ok.map((s, i) => item(s, i, v)).join('')).join('');
  const zoom = document.querySelector('#zoom');
  let anim;
  const iniciar = () => {   // movimento automático e contínuo
    const w = trilho.children[ok.length].offsetLeft - trilho.children[0].offsetLeft;
    if (anim) anim.cancel();
    anim = trilho.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${w}px)` }], { duration: w / 45 * 1000, iterations: Infinity });
  };
  iniciar();
  let largura = innerWidth;   // no celular, rolar a página não reinicia o carrossel
  addEventListener('resize', () => { if (innerWidth !== largura) { largura = innerWidth; iniciar(); } });
  caixa.onpointerenter = e => { if (e.pointerType === 'mouse') anim.pause(); };
  caixa.onpointerleave = () => { if (!zoom.open) anim.play(); };
  trilho.onclick = e => { const b = e.target.closest('button'); if (b) { zoom.querySelector('img').src = b.firstChild.src; anim.pause(); zoom.showModal(); } };
  zoom.onclose = () => anim.play();
  const mover = d => {
    const dur = anim.effect.getTiming().duration;
    anim.currentTime = ((anim.currentTime || 0) % dur + d * dur / ok.length + dur) % dur;
  };
  document.querySelector('#ant').onclick = () => mover(-1);
  document.querySelector('#prox').onclick = () => mover(1);
})();
