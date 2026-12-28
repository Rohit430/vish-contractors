const VISH_SITES = [
  {
    id: 'andheri',
    location: 'Andheri West · 652+ Doors',
    title: 'Tower Doors',
    scriptWord: '& Frames',
    category: 'doors',
    photos: ['./gallery/andheri-doors.jpg', './gallery/andheri-hallway.jpg']
  },
  {
    id: 'bandra',
    location: 'Bandra West · Residence',
    title: 'Walnut',
    scriptWord: 'Interiors',
    category: 'interiors',
    photos: ['./gallery/bandra-wardrobe.jpg', './gallery/bandra-living.jpg']
  },
  {
    id: 'borivali',
    location: 'Borivali · Penthouse',
    title: 'Kitchen',
    scriptWord: '& Joinery',
    category: 'kitchens',
    photos: ['./gallery/borivali-kitchen.jpg', './gallery/borivali-pantry.jpg']
  },
  {
    id: 'parel',
    location: 'Lower Parel · Commercial',
    title: 'Executive',
    scriptWord: 'Spaces',
    category: 'commercial',
    photos: ['./gallery/parel-office.jpg', './gallery/parel-reception.jpg']
  }
];

function escapeHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function injectCarpentryStage() {
  if (document.getElementById('carpentryStage')) return;
  const stage = document.createElement('div');
  stage.id = 'carpentryStage';
  stage.className = 'carpentry-stage';
  stage.setAttribute('aria-hidden', 'true');
  stage.innerHTML = `
    <div class="c-asset a-plank-1" data-3d="plank1">
      <div class="c-plank"></div>
    </div>
    <div class="c-asset a-square" data-3d="square">
      <svg class="c-svg" viewBox="0 0 100 100">
        <path d="M 18 16 L 82 16 L 82 28 L 30 28 L 30 84 L 18 84 Z" />
        <line x1="38" y1="16" x2="38" y2="23" />
        <line x1="50" y1="16" x2="50" y2="23" />
        <line x1="62" y1="16" x2="62" y2="23" />
        <line x1="74" y1="16" x2="74" y2="23" />
      </svg>
    </div>
    <div class="c-asset a-saw" data-3d="saw">
      <svg class="c-svg" viewBox="0 0 120 120">
        <path d="M 18 82 L 88 22 L 102 36 L 34 94 Z" />
        <path d="M 18 82 L 10 92 L 24 106 L 34 94" />
        <circle cx="22" cy="94" r="4" />
      </svg>
    </div>
    <div class="c-asset a-door" data-3d="door">
      <svg class="c-svg" viewBox="0 0 100 120">
        <rect x="22" y="10" width="56" height="98" rx="2" />
        <rect x="30" y="18" width="40" height="82" />
        <circle cx="64" cy="60" r="3" />
      </svg>
    </div>
  `;
  document.body.prepend(stage);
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
  injectCarpentryStage();
  observeReveals();

  const bar = document.getElementById('scrollBar');
  const hero25 = document.getElementById('hero25');
  const assets = Array.from(document.querySelectorAll('.c-asset'));
  let t = 0;

  function frame() {
    t += 0.012;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';
    if (hero25) hero25.style.transform = `translate3d(0, ${(window.scrollY * 0.16).toFixed(1)}px, 0)`;

    assets.forEach((a, i) => {
      const rx = Math.sin(t + i) * 14 + p * (i % 2 === 0 ? 40 : -35);
      const ry = Math.cos(t * 0.8 + i) * 18 + p * (i % 2 === 0 ? -55 : 48);
      const rz = (i * 18 - 22) + p * (i % 2 === 0 ? 25 : -25);
      const ty = Math.sin(t * 0.9 + i * 1.4) * 12 + (p - 0.5) * (i % 2 === 0 ? -70 : 70);
      a.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
    });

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
