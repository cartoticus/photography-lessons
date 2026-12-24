// The camera on the home page. Panning it teaches where a subject sits in the frame.
const Viewfinder = {
  W: 900, H: 560, CAR: 760, MAX: 610,

  svg() {
    const posts = Array.from({ length: 11 }, (_, i) => {
      const t = i / 10, k = 1 - (1 - t) ** 1.9, x = 60 + k * 545, base = 676 - k * 196, h = 128 - k * 104;
      return { x, base, h, w: 13 - k * 10 };
    });
    const rail = f => `M${posts.map(p => `${p.x.toFixed(1)} ${(p.base - p.h * f).toFixed(1)}`).join('L')}`;
    const wheel = x => `<g transform="translate(${x} 466)"><circle r="21" fill="#1c1420"/><circle r="12" fill="#d8d2cf"/><circle r="4" fill="#6b5f68"/></g>`;
    return `<svg id="scene" viewBox="0 0 ${this.W} ${this.H}" role="img" aria-label="A camera screen showing a red car on a country road at sunset, with rule of thirds grid lines">
<defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0785a"/><stop offset="1" stop-color="#ffd79a"/></linearGradient>
<linearGradient id="vfield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a45"/><stop offset="1" stop-color="#6d4a35"/></linearGradient></defs>
<g id="world">
<rect width="1510" height="700" fill="url(#vsky)"/>
<circle cx="1080" cy="318" r="120" fill="#ffe7b0" opacity=".45"/><circle cx="1080" cy="318" r="66" fill="#fff4d2"/>
<path d="M0 330C140 250 250 290 360 240S600 300 720 262 960 330 1090 280 1360 230 1510 300V460H0Z" fill="#d9705f"/>
<path d="M0 380C180 310 300 372 470 340S780 380 930 350 1240 330 1510 372V480H0Z" fill="#a34e58"/>
<path d="M0 420C220 384 420 416 640 402S1120 420 1510 398V500H0Z" fill="#70394c"/>
<rect y="438" width="1510" height="262" fill="url(#vfield)"/>
<path d="M0 458H1510V500H0Z" fill="#4c3b48"/><path d="M0 458H1510V462H0Z" fill="#8d6a63"/>
<path d="M0 480H1510" stroke="#ffe7b0" stroke-width="3" stroke-dasharray="34 26" opacity=".75"/>
<path d="M900 700C980 620 1160 560 1510 540V700Z" fill="#573a30"/>
<g transform="translate(1290 0)"><path d="M0 460C6 400 2 380 0 330" stroke="#3b2433" stroke-width="13" fill="none"/><path d="M-78 352C-88 300-46 262-14 268 4 226 70 232 74 276 112 286 108 344 66 352Z" fill="#3b2433"/><path d="M-78 352C-88 300-46 262-14 268-40 300-20 340 10 352Z" fill="#8a4a45"/></g>
<g><path d="M650 488H880L850 497H670Z" fill="#241824" opacity=".6"/>
<path d="M654 460C650 436 660 424 690 420L716 394C724 387 732 384 744 384H790C802 384 810 388 818 395L842 418 862 424C872 428 875 440 873 460Z" fill="#c93a22"/>
<path d="M654 460C650 442 654 434 664 428L870 434C874 442 874 450 873 460Z" fill="#a02a1b"/>
<path d="M703 419 722 399C727 394 734 392 742 392H758V419Z" fill="#ffd9a6"/><path d="M766 419V392H788C798 392 804 395 810 400L829 419Z" fill="#fff0cf"/>
<path d="M690 420 842 418 862 424 660 427Z" fill="#ec6a4b"/><rect x="863" y="430" width="10" height="11" rx="3" fill="#fff4d2"/><rect x="653" y="432" width="8" height="10" rx="2" fill="#ffb09a"/>
<rect x="770" y="428" width="15" height="4" rx="2" fill="#ffd9a6"/>${wheel(698)}${wheel(830)}</g>
<g fill="#33202c">${posts.map(p => `<path d="M${(p.x - p.w / 2).toFixed(1)} ${p.base.toFixed(1)}v${(-p.h).toFixed(1)}h${p.w.toFixed(1)}v${p.h.toFixed(1)}z"/>`).join('')}</g>
<path d="${rail(.82)}" stroke="#33202c" stroke-width="5" fill="none"/><path d="${rail(.45)}" stroke="#33202c" stroke-width="5" fill="none"/>
</g>
<g stroke="#fff" stroke-width="2" opacity=".7"><path d="M300 0V560M600 0V560M0 187H900M0 373H900"/></g>
<g id="points" fill="none" stroke="#fff" stroke-width="4"><circle cx="300" cy="373" r="13"/><circle cx="600" cy="373" r="13"/></g>
</svg>`;
  },

  html() {
    return `<div class="camera"><div class="lcd">${this.svg()}</div>
<div class="aim"><label for="pan">Aim the camera</label><input id="pan" type="range" min="0" max="${this.MAX}" value="310" step="2"><p id="read" aria-live="polite"></p></div></div>`;
  },

  verdict(pan) {
    const x = (this.CAR - pan) / this.W;
    if (Math.abs(x - 1 / 3) < 0.035) return ['On a power point, with road ahead to drive into. That is the shot.', 'left'];
    if (Math.abs(x - 2 / 3) < 0.035) return ['On a power point, but the car is about to drive out of the photo. Try the other side.', 'right'];
    if (Math.abs(x - 0.5) < 0.05) return ['Dead center. Clear, but a little still. Slide the car toward a circle.', ''];
    return [x < 0.5 ? 'The car has space in front of it now. Line it up with a circle.' : 'The car is heading for the edge. Watch what that does to the feeling.', ''];
  },

  start(root) {
    const pan = root.querySelector('#pan'), world = root.querySelector('#world'), lcd = root.querySelector('.lcd');
    const read = root.querySelector('#read'), dots = root.querySelectorAll('#points circle');
    const draw = () => {
      const v = +pan.value, [text, hit] = this.verdict(v);
      world.setAttribute('transform', `translate(${-v} -60)`);
      if (read.textContent !== text) read.textContent = text;
      dots[0].setAttribute('fill', hit === 'left' ? '#fff' : 'none');
      dots[1].setAttribute('fill', hit === 'right' ? '#fff' : 'none');
    };
    pan.addEventListener('input', draw);
    let from = null;
    lcd.addEventListener('pointerdown', e => { from = { x: e.clientX, v: +pan.value }; lcd.setPointerCapture(e.pointerId); });
    lcd.addEventListener('pointermove', e => { if (from) { pan.value = from.v - (e.clientX - from.x) * (this.W / lcd.clientWidth); draw(); } });
    for (const t of ['pointerup', 'pointercancel']) lcd.addEventListener(t, () => { from = null; });
    draw();
  },
};
