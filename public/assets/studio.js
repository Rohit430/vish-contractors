const VISH_SITES = [
  {
    id: 'andheri',
    location: 'Andheri West · 652+ Doors',
    title: 'Tower Doors',
    scriptWord: '& Frames',
    category: 'doors',
    scope: 'Main, Bedroom & Bathroom Doors · Frames, Hinges & Mortise Hardware',
    photos: ['./gallery/andheri-doors.jpg', './gallery/andheri-hallway.jpg']
  },
  {
    id: 'bandra',
    location: 'Bandra West · Residence',
    title: 'Walnut',
    scriptWord: 'Interiors',
    category: 'interiors',
    scope: 'Floor-to-Ceiling Fluted Wardrobes, TV Console & Concealed Paneling',
    photos: ['./gallery/bandra-wardrobe.jpg', './gallery/bandra-living.jpg']
  },
  {
    id: 'borivali',
    location: 'Borivali · Penthouse',
    title: 'Kitchen',
    scriptWord: '& Joinery',
    category: 'kitchens',
    scope: 'Marine-Ply & HDHMR Kitchen, Tall Pantry & Glass Crockery Joinery',
    photos: ['./gallery/borivali-kitchen.jpg', './gallery/borivali-pantry.jpg']
  },
  {
    id: 'parel',
    location: 'Lower Parel · Commercial',
    title: 'Executive',
    scriptWord: 'Spaces',
    category: 'commercial',
    scope: 'Curved Reception Desk, Timber Acoustic Slats & Executive Cabins',
    photos: ['./gallery/parel-office.jpg', './gallery/parel-reception.jpg']
  }
];

function escapeHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function injectTimberStage() {
  if (document.getElementById('timberStage')) return;
  const slats = Array.from({ length: 12 }, () => '<div class="slat"></div>').join('');
  const stage = document.createElement('div');
  stage.id = 'timberStage';
  stage.className = 'timber-stage';
  stage.setAttribute('aria-hidden', 'true');
  stage.innerHTML = `
    <div class="flute-wall flute-left" id="fluteLeft">${slats}</div>
    <div class="flute-wall flute-right" id="fluteRight">${slats}</div>
  `;
  document.body.prepend(stage);

  const lLine = document.createElement('div');
  lLine.className = 'brass-inlay inlay-l';
  const rLine = document.createElement('div');
  rLine.className = 'brass-inlay inlay-r';
  document.body.prepend(rLine);
  document.body.prepend(lLine);

  const rail = document.createElement('div');
  rail.id = 'measureRail';
  rail.className = 'measure-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = `
    ${Array.from({ length: 9 }, (_, i) => `<div class="m-tick ${i % 4 === 0 ? 'major' : ''}"></div>`).join('')}
    <div class="m-year" id="mYear">2001</div>
  `;
  document.body.appendChild(rail);
}

let _lbSite = null, _lbIdx = 0, _lbX = null;

function ensureLightbox() {
  if (document.getElementById('projModal')) return;
  const m = document.createElement('div');
  m.id = 'projModal';
  m.className = 'modal-backdrop';
  m.onclick = (e) => { if (e.target === m) closeProjModal(); };
  m.innerHTML = `
    <div class="modal-view" ontouchstart="_lbX=event.touches[0].clientX" ontouchend="if(_lbX!==null){const dx=event.changedTouches[0].clientX-_lbX;if(Math.abs(dx)>40)stepLightbox(dx<0?1:-1);}_lbX=null;">
      <div class="modal-frame">
        <img id="pmImg" src="" alt="" />
        <button type="button" class="lb-nav lb-prev" aria-label="Previous photo" onclick="stepLightbox(-1)">‹</button>
        <button type="button" class="lb-nav lb-next" aria-label="Next photo" onclick="stepLightbox(1)">›</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;">
        <div>
          <div id="pmLoc" style="font-size:0.64rem;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:var(--g2);"></div>
          <div id="pmTitle" style="font-family:var(--disp);font-size:1.15rem;font-weight:700;color:#fff;margin-top:2px;"></div>
        </div>
        <div class="lb-dots" id="lbDots"></div>
        <button type="button" class="btn" style="padding:8px 16px;" onclick="closeProjModal()">Close</button>
      </div>
    </div>
  `;
  document.body.appendChild(m);
}

function openLightbox(siteId, idx = 0) {
  ensureLightbox();
  const s = VISH_SITES.find(x => x.id === siteId);
  if (!s) return;
  _lbSite = s;
  _lbIdx = Math.max(0, Math.min(s.photos.length - 1, idx));
  updateLightbox();
  document.getElementById('projModal').classList.add('open');
}

function stepLightbox(delta) {
  if (!_lbSite) return;
  _lbIdx = (_lbIdx + delta + _lbSite.photos.length) % _lbSite.photos.length;
  updateLightbox();
}

function updateLightbox() {
  if (!_lbSite) return;
  document.getElementById('pmImg').src = _lbSite.photos[_lbIdx];
  document.getElementById('pmImg').alt = _lbSite.title;
  document.getElementById('pmLoc').textContent = `${_lbSite.location} · ${_lbIdx + 1} / ${_lbSite.photos.length}`;
  document.getElementById('pmTitle').textContent = `${_lbSite.title} ${_lbSite.scriptWord}`;
  document.getElementById('lbDots').innerHTML = _lbSite.photos.map((_, i) =>
    `<span class="lb-dot ${i === _lbIdx ? 'active' : ''}" onclick="_lbIdx=${i};updateLightbox();"></span>`
  ).join('');
}

function closeProjModal() {
  const m = document.getElementById('projModal');
  if (m) m.classList.remove('open');
}

function renderSiteStages(containerId, list = VISH_SITES) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.innerHTML = list.map((s, idx) => {
    const right = idx % 2 === 1;
    const headFly = right ? 'fly-right' : 'fly-left';
    const shotAFly = right ? 'fly-right' : 'fly-left';
    const shotBFly = right ? 'fly-left' : 'fly-right';
    return `
      <article class="site-stage ${right ? 'align-right' : ''}" data-site="${escapeHTML(s.id)}">
        <div class="site-head ${headFly}">
          <div class="site-loc">${escapeHTML(s.location)}</div>
          <h2 class="site-name">${escapeHTML(s.title)} <span class="script-acc" style="color:var(--g1);">${escapeHTML(s.scriptWord)}</span></h2>
          ${s.scope ? `<div class="site-scope">${escapeHTML(s.scope)}</div>` : ''}
        </div>
        <div class="photo-duo">
          <div class="shot shot-a ${shotAFly}" data-depth="0.06" onclick="openLightbox('${escapeHTML(s.id)}', 0)">
            <img src="${escapeHTML(s.photos[0])}" alt="${escapeHTML(s.title)} 1" loading="lazy" />
          </div>
          <div class="shot shot-b ${shotBFly}" data-depth="-0.08" onclick="openLightbox('${escapeHTML(s.id)}', 1)">
            <img src="${escapeHTML(s.photos[1])}" alt="${escapeHTML(s.title)} 2" loading="lazy" />
          </div>
        </div>
      </article>
    `;
  }).join('');
  observeReveals();
}

let _revealObserver = null;
function observeReveals() {
  if (!_revealObserver) {
    _revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('in-view');
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll('.site-stage, .reveal-stage').forEach(el => _revealObserver.observe(el));
}

function initStudioMotion() {
  injectTimberStage();
  observeReveals();

  const bar = document.getElementById('scrollBar');
  const hero25 = document.getElementById('hero25');
  const fLeft = document.getElementById('fluteLeft');
  const fRight = document.getElementById('fluteRight');
  const ticks = Array.from(document.querySelectorAll('.m-tick'));
  const mYear = document.getElementById('mYear');

  function frame() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
    if (hero25) hero25.style.transform = `translate3d(0, ${(window.scrollY * 0.15).toFixed(1)}px, 0)`;

    if (fRight) {
      fRight.style.transform = `rotateY(${(-22 + p * 18).toFixed(1)}deg) translate3d(${(p * 28).toFixed(1)}px, ${(p * -45).toFixed(1)}px, -60px)`;
    }
    if (fLeft) {
      fLeft.style.transform = `rotateY(${(24 - p * 18).toFixed(1)}deg) translate3d(${(-p * 24).toFixed(1)}px, ${(p * 38).toFixed(1)}px, -90px)`;
    }

    if (ticks.length) {
      const litIdx = Math.min(ticks.length - 1, Math.floor(p * ticks.length));
      ticks.forEach((tk, i) => tk.classList.toggle('lit', i === litIdx));
      if (mYear) mYear.textContent = String(Math.round(2001 + p * 25));
    }

    document.querySelectorAll('.site-stage.in-view .shot').forEach(el => {
      const d = parseFloat(el.dataset.depth) || 0;
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2) - (window.innerHeight / 2);
      const ty = off * d;
      const rx = Math.max(-7, Math.min(7, off * -0.01));
      const ry = Math.max(-7, Math.min(7, off * (d > 0 ? 0.008 : -0.008)));
      el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

window.addEventListener('DOMContentLoaded', initStudioMotion);
