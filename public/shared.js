/* Vish Contractors — Shared 3D Carpentry Stage, Navigation & Scroll Choreography */
const VISH_SITES = [
  {
    id: 'andheri',
    type: 'Doors & Frames',
    location: 'Andheri West · 652+ Doors',
    title: 'Tower Doors',
    scriptWord: '& Frames',
    note: 'Floor-by-floor teak frame alignment, door hanging, mortise locks, and personal handover checks across an entire residential tower.',
    photos: ['./gallery/andheri-doors.jpg', './gallery/andheri-hallway.jpg']
  },
  {
    id: 'bandra',
    type: 'Interiors',
    location: 'Bandra West · Residence',
    title: 'Walnut',
    scriptWord: 'Interiors',
    note: 'Full-height wardrobes, fluted wall paneling, TV consoles, and warm recessed carpentry crafted to architectural drawings.',
    photos: ['./gallery/bandra-wardrobe.jpg', './gallery/bandra-living.jpg']
  },
  {
    id: 'borivali',
    type: 'Kitchens',
    location: 'Borivali · Penthouse',
    title: 'Kitchen',
    scriptWord: '& Joinery',
    note: 'Marine-ply kitchen carcasses, tall pantry towers, crockery vitrines, and precision soft-close hardware fitting.',
    photos: ['./gallery/borivali-kitchen.jpg', './gallery/borivali-pantry.jpg']
  },
  {
    id: 'parel',
    type: 'Commercial',
    location: 'Lower Parel · Commercial',
    title: 'Executive',
    scriptWord: 'Spaces',
    note: 'Curved walnut reception counters, acoustic timber slat walls, ceiling baffles, and executive suites.',
    photos: ['./gallery/parel-office.jpg', './gallery/parel-reception.jpg']
  }
];

function escapeHTML(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function mountChrome(activeKey) {
  const bar = document.createElement('div');
  bar.className = 'scroll-bar';
  bar.id = 'scrollBar';
  document.body.prepend(bar);

  // Meaningful 3D Carpentry Tools Background
  const bg = document.createElement('div');
  bg.className = 'carpentry-bg';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `
    <!-- 3D Architectural Hinged Door & Jamb Elevation -->
    <div class="tool-3d t-door" data-rx="14" data-ry="-24" data-rz="6" data-speed="0.14">
      <svg viewBox="0 0 180 260" fill="none" stroke="url(#gStroke)" stroke-width="1.6">
        <defs>
          <linearGradient id="gStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F6E3AB"/><stop offset="100%" stop-color="#9A722A"/>
          </linearGradient>
        </defs>
        <rect x="20" y="14" width="140" height="232" stroke-width="2"/>
        <rect x="34" y="28" width="112" height="218" stroke-width="1.2"/>
        <path d="M 34 28 L 116 42 L 116 232 L 34 246 Z" fill="rgba(213,176,99,0.06)"/>
        <line x1="102" y1="126" x2="102" y2="154" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="102" cy="120" r="2.2" fill="#F6E3AB"/>
      </svg>
    </div>

    <!-- 3D Carpenter's L-Square Framing Ruler -->
    <div class="tool-3d t-square" data-rx="-18" data-ry="22" data-rz="-12" data-speed="-0.12">
      <svg viewBox="0 0 200 200" fill="none" stroke="#D5B063" stroke-width="1.6">
        <path d="M 24 18 L 56 18 L 56 144 L 182 144 L 182 176 L 24 176 Z" fill="rgba(213,176,99,0.05)"/>
        <line x1="24" y1="44" x2="36" y2="44"/><line x1="24" y1="70" x2="42" y2="70"/>
        <line x1="24" y1="96" x2="36" y2="96"/><line x1="24" y1="122" x2="42" y2="122"/>
        <line x1="82" y1="176" x2="82" y2="162"/><line x1="112" y1="176" x2="112" y2="158"/>
        <line x1="142" y1="176" x2="142" y2="162"/>
      </svg>
    </div>

    <!-- 3D Crossed Hand-Saw & Hammer (Official Vish Emblem Craft) -->
    <div class="tool-3d t-saw" data-rx="20" data-ry="-18" data-rz="14" data-speed="0.1">
      <svg viewBox="0 0 200 180" fill="none" stroke="#D5B063" stroke-width="1.6" stroke-linejoin="round">
        <path d="M 26 128 L 136 32 L 166 58 L 54 152 L 42 142 L 34 148 Z" fill="rgba(213,176,99,0.05)"/>
        <path d="M 70 138 L 78 144 L 84 132 L 92 138 L 98 124 L 106 130 L 114 116"/>
        <line x1="56" y1="36" x2="142" y2="136" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M 38 50 L 72 22 L 82 32 L 48 60 Z" fill="rgba(213,176,99,0.08)"/>
      </svg>
    </div>

    <!-- 3D Interlocking Miter / Mortise Joinery Block -->
    <div class="tool-3d t-joint" data-rx="26" data-ry="28" data-rz="-8" data-speed="-0.15">
      <svg viewBox="0 0 160 160" fill="none" stroke="#F6E3AB" stroke-width="1.4">
        <polygon points="80,18 136,48 80,78 24,48" fill="rgba(213,176,99,0.07)"/>
        <polygon points="24,48 80,78 80,136 24,106" fill="rgba(213,176,99,0.04)"/>
        <polygon points="136,48 80,78 80,136 136,106"/>
        <path d="M 60 38 L 100 58 M 80 28 L 80 68" stroke-dasharray="3 3"/>
      </svg>
    </div>
  `;
  document.body.prepend(bg);

  // Top Glass Nav
  const navHtml = `
    <header class="top-nav">
      <a href="/" class="brand">
        <img src="./icons/logo.png" alt="Vish Contractors" />
        <span>VISH CONTRACTORS</span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="/" class="${activeKey === 'home' ? 'active' : ''}">Story</a>
        <a href="/projects" class="${activeKey === 'projects' ? 'active' : ''}">Sites</a>
        <a href="/craft" class="${activeKey === 'craft' ? 'active' : ''}">Craft</a>
        <a href="/contact" class="${activeKey === 'contact' ? 'active' : ''}">Contact</a>
      </nav>
      <a href="tel:+919224263821" class="nav-cta">Call</a>
    </header>
    <nav class="mob-dock" aria-label="Mobile navigation">
      <a href="/" class="${activeKey === 'home' ? 'active' : ''}">Story</a>
      <a href="/projects" class="${activeKey === 'projects' ? 'active' : ''}">Sites</a>
      <a href="/craft" class="${activeKey === 'craft' ? 'active' : ''}">Craft</a>
      <a href="/contact" class="${activeKey === 'contact' ? 'active' : ''}">Contact</a>
    </nav>
  `;
  document.body.insertAdjacentHTML('afterbegin', navHtml);
}

function initScrollMotion() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in-view'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal-stage').forEach(el => io.observe(el));

  const bar = document.getElementById('scrollBar');
  let tickT = 0;
  function frame() {
    tickT += 0.012;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, window.scrollY / maxS));
    if (bar) bar.style.width = (p * 100).toFixed(1) + '%';

    // Animate meaningful 3D carpentry tools in background
    document.querySelectorAll('.tool-3d').forEach(el => {
      const rx0 = parseFloat(el.dataset.rx) || 0;
      const ry0 = parseFloat(el.dataset.ry) || 0;
      const rz0 = parseFloat(el.dataset.rz) || 0;
      const sp = parseFloat(el.dataset.speed) || 0.1;
      const dy = (window.scrollY * -sp) + Math.sin(tickT + rx0) * 8;
      const rx = rx0 + p * 24 + Math.cos(tickT) * 4;
      const ry = ry0 + p * 36 + Math.sin(tickT * 0.8) * 6;
      const rz = rz0 + p * 14;
      el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;
    });

    // 3D depth parallax on scattered gallery photos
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

/* Shared Multi-Photo 3D Lightbox */
let _lbSite = null, _lbIdx = 0, _lbX = null;
function mountLightboxModal() {
  if (document.getElementById('projModal')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div id="projModal" class="modal-backdrop" onclick="if(event.target===this) closeLightbox()">
      <div class="modal-view" ontouchstart="_lbX=event.touches[0].clientX" ontouchend="if(_lbX!==null){const dx=event.changedTouches[0].clientX-_lbX;if(Math.abs(dx)>40)stepLightbox(dx<0?1:-1);}_lbX=null;">
        <div class="modal-frame">
          <img id="pmImg" src="" alt="" />
          <button type="button" class="lb-nav lb-prev" aria-label="Previous photo" onclick="stepLightbox(-1)">‹</button>
          <button type="button" class="lb-nav lb-next" aria-label="Next photo" onclick="stepLightbox(1)">›</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;padding:12px 16px;border-radius:16px;background:var(--glass-strong);backdrop-filter:blur(16px);border:1px solid var(--glass-border);">
          <div>
            <div id="pmLoc" style="font-size:0.64rem;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold-2);"></div>
            <div id="pmTitle" style="font-family:var(--disp);font-size:1.1rem;font-weight:700;color:#fff;margin-top:2px;"></div>
          </div>
          <div class="lb-dots" id="lbDots"></div>
          <button type="button" class="btn gold" style="padding:8px 16px;" onclick="closeLightbox()">Close</button>
        </div>
      </div>
    </div>
  `);
}
function openLightbox(siteId, idx = 0) {
  mountLightboxModal();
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
function closeLightbox() {
  const m = document.getElementById('projModal');
  if (m) m.classList.remove('open');
}
