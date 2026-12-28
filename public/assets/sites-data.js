/* Shared verified data & UI utilities for Vish Contractors */
window.VISH_DATA = {
  brand: 'Vish Contractors',
  founder: 'Sanjay Vishwakarma',
  since: '2001',
  tagline: 'Full Home Furnishing, Painting, Electric Work',
  phoneDisplay: '+91 92242 63821',
  phoneHref: 'tel:+919224263821',
  waBase: 'https://wa.me/919224263821',
  cities: [
    'Mumbai', 'Andheri', 'Bandra', 'Borivali', 'Dadar',
    'Malad', 'Lower Parel', 'Vasai', 'Surat', 'Mangalore', 'Bangalore'
  ],
  stats: [
    { value: '25+ Yrs', label: 'Founded 2001' },
    { value: '650+', label: 'Doors & Frames' },
    { value: '11 Cities', label: 'Sites Delivered' },
    { value: 'Turnkey', label: 'Furnishing to Paint' }
  ],
  services: [
    {
      num: '01',
      tag: 'FURNISHING & CARPENTRY',
      title: 'Full Home Furnishing',
      short: 'Wardrobes, beds, fluted wall paneling, TV consoles, study units, main & bedroom doors crafted end-to-end.'
    },
    {
      num: '02',
      tag: 'KITCHENS & STORAGE',
      title: 'Modular Kitchens',
      short: 'BWP marine-ply and HDHMR modular kitchens, tall pantries, crockery displays & soft-close hardware.'
    },
    {
      num: '03',
      tag: 'SURFACE FINISH',
      title: 'Painting & Polishing',
      short: 'Smooth acrylic putty, luxury interior emulsions, textured walls, melamine & PU timber polish.'
    },
    {
      num: '04',
      tag: 'SITE WIRING & LIGHTS',
      title: 'Electric & Lighting Work',
      short: 'Concealed copper wiring, modular switchboards, false-ceiling cove & profile strip integration.'
    }
  ],
  journey: [
    {
      year: '2001',
      title: 'Started at the Bench',
      body: 'Sanjay Vishwakarma began crafting solid teak frames, custom furniture, and door hardware by hand.'
    },
    {
      year: '2012',
      title: 'Full-Home Multi-Trade Teams',
      body: 'Brought carpentry, polishing, painting, and concealed electrical work under one coordinated contractor.'
    },
    {
      year: 'Today',
      title: 'Mumbai & Outstation Sites',
      body: 'Delivered residences, high-rise 650+ door packages, and commercial offices across Mumbai, Vasai, Surat, Mangalore & Bangalore.'
    }
  ],
  process: [
    {
      step: '01',
      title: 'Clear Scope & Rates',
      body: 'Room-by-room and per-door estimates agreed upfront before material or site work starts.'
    },
    {
      step: '02',
      title: 'Single Point Execution',
      body: 'Coordinated karigar teams across carpentry, painting, polishing, and electrical so timelines stay tight.'
    },
    {
      step: '03',
      title: "Sanjay's Final Check",
      body: 'Personal inspection of every hinge, shutter alignment, paint finish, and switch point prior to handover.'
    }
  ],
  sites: [
    {
      id: 'andheri',
      num: '01',
      category: 'doors',
      pill: 'Andheri West',
      catLabel: 'High-Rise Doors & Frames',
      location: 'Andheri West · 652+ Doors',
      title: 'Andheri West Residential Tower',
      scope: 'Main, bedroom & bathroom door hanging, solid teak frames, hinges, mortise locks & tower handover.',
      metrics: '652+ Doors Installed',
      photos: [
        { src: '/gallery/andheri-doors.jpg', caption: 'Teak Frame & Flush Door Installation', pill: 'Andheri West' },
        { src: '/gallery/andheri-hallway.jpg', caption: 'Aligned Corridor & Bedroom Door Frames', pill: 'Andheri Tower' }
      ]
    },
    {
      id: 'bandra',
      num: '02',
      category: 'furnishing',
      pill: 'Bandra',
      catLabel: 'Full Home Furnishing',
      location: 'Bandra West · Turnkey Home',
      title: 'Bandra West Walnut Residence',
      scope: 'Floor-to-ceiling fluted wardrobes, living room TV console, concealed paneling & warm lighting integration.',
      metrics: 'Turnkey Furnishing + Lighting',
      photos: [
        { src: '/gallery/bandra-wardrobe.jpg', caption: 'Full-Height Fluted Walnut Wardrobe', pill: 'Bandra' },
        { src: '/gallery/bandra-living.jpg', caption: 'Living Console, Wall Panel & Paint', pill: 'Bandra Living' }
      ]
    },
    {
      id: 'borivali',
      num: '03',
      category: 'kitchens',
      pill: 'Borivali',
      catLabel: 'Kitchen & Crockery',
      location: 'Borivali · Penthouse',
      title: 'Borivali Penthouse Kitchen',
      scope: 'Moisture-resistant BWP marine-ply & HDHMR kitchen, tall pantry, illuminated glass crockery & soft-close fit-out.',
      metrics: 'Marine-Ply + Profile Lighting',
      photos: [
        { src: '/gallery/borivali-kitchen.jpg', caption: 'Parallel Modular Kitchen & Island', pill: 'Borivali' },
        { src: '/gallery/borivali-pantry.jpg', caption: 'Tall Pantry & Illuminated Crockery Unit', pill: 'Borivali Pantry' }
      ]
    },
    {
      id: 'parel',
      num: '04',
      category: 'commercial',
      pill: 'Lower Parel',
      catLabel: 'Commercial Fit-Out',
      location: 'Lower Parel · Office Suite',
      title: 'Lower Parel Executive Suite',
      scope: 'Curved walnut reception counter, vertical acoustic timber slats, concealed electricals & executive cabins.',
      metrics: 'Commercial Turnkey Fit-Out',
      photos: [
        { src: '/gallery/parel-reception.jpg', caption: 'Curved Reception Desk & Slats', pill: 'Lower Parel' },
        { src: '/gallery/parel-office.jpg', caption: 'Executive Cabin & Acoustic Woodwork', pill: 'Lower Parel Office' }
      ]
    }
  ]
};

window.VishUI = (function () {
  let lbSite = null;
  let lbIdx = 0;
  let touchStartX = null;

  function ensureLightbox() {
    if (document.getElementById('vishLightbox')) return;
    const style = document.createElement('style');
    style.textContent = `
      .vlb-backdrop { position: fixed; inset: 0; z-index: 900; background: rgba(24, 28, 44, 0.92); backdrop-filter: blur(10px); display: none; align-items: center; justify-content: center; padding: 18px; }
      .vlb-backdrop.open { display: flex; }
      .vlb-box { width: min(94vw, 860px); color: #FBF6E6; }
      .vlb-frame { position: relative; border-radius: 22px; overflow: hidden; background: #141826; aspect-ratio: 16 / 10; display: flex; align-items: center; justify-content: center; }
      .vlb-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .vlb-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; border-radius: 999px; border: 1px solid rgba(251,246,230,0.32); background: rgba(32,37,58,0.72); color: #FBF6E6; font-size: 22px; cursor: pointer; display: grid; place-items: center; }
      .vlb-prev { left: 12px; }
      .vlb-next { right: 12px; }
      .vlb-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; }
      .vlb-title { font-family: 'League Spartan', sans-serif; font-size: 1.2rem; font-weight: 700; }
      .vlb-sub { font-size: 0.82rem; color: rgba(251,246,230,0.76); margin-top: 2px; }
      .vlb-close { padding: 9px 20px; border-radius: 999px; border: 1px solid rgba(251,246,230,0.4); background: transparent; color: #FBF6E6; font-weight: 700; font-size: 0.8rem; cursor: pointer; }
      .vlb-dots { display: flex; gap: 6px; }
      .vlb-dot { width: 8px; height: 8px; border-radius: 999px; background: rgba(251,246,230,0.32); cursor: pointer; }
      .vlb-dot.on { width: 22px; background: #FBF6E6; }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.id = 'vishLightbox';
    wrap.className = 'vlb-backdrop';
    wrap.innerHTML = `
      <div class="vlb-box" id="vlbBox">
        <div class="vlb-frame" id="vlbFrame">
          <img id="vlbImg" src="" alt="" />
          <button type="button" class="vlb-arrow vlb-prev" aria-label="Previous photo">&lsaquo;</button>
          <button type="button" class="vlb-arrow vlb-next" aria-label="Next photo">&rsaquo;</button>
        </div>
        <div class="vlb-bar">
          <div>
            <div class="vlb-title" id="vlbTitle"></div>
            <div class="vlb-sub" id="vlbSub"></div>
          </div>
          <div class="vlb-dots" id="vlbDots"></div>
          <button type="button" class="vlb-close" id="vlbClose">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeLightbox(); });
    wrap.querySelector('.vlb-prev').addEventListener('click', () => stepLightbox(-1));
    wrap.querySelector('.vlb-next').addEventListener('click', () => stepLightbox(1));
    wrap.querySelector('#vlbClose').addEventListener('click', closeLightbox);

    const frame = wrap.querySelector('#vlbFrame');
    frame.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) stepLightbox(dx < 0 ? 1 : -1);
      touchStartX = null;
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!wrap.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }

  function renderLightbox() {
    if (!lbSite) return;
    const photo = lbSite.photos[lbIdx];
    document.getElementById('vlbImg').src = photo.src;
    document.getElementById('vlbImg').alt = photo.caption;
    document.getElementById('vlbTitle').textContent = lbSite.title;
    document.getElementById('vlbSub').textContent = `${lbSite.location} · ${photo.caption}`;
    const dots = document.getElementById('vlbDots');
    dots.innerHTML = lbSite.photos.map((_, idx) =>
      `<span class="vlb-dot ${idx === lbIdx ? 'on' : ''}" data-idx="${idx}"></span>`
    ).join('');
    dots.querySelectorAll('.vlb-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        lbIdx = Number(dot.dataset.idx);
        renderLightbox();
      });
    });
  }

  function openLightbox(siteId, idx = 0) {
    ensureLightbox();
    const s = window.VISH_DATA.sites.find(x => x.id === siteId);
    if (!s) return;
    lbSite = s;
    lbIdx = Math.max(0, Math.min(s.photos.length - 1, idx));
    renderLightbox();
    document.getElementById('vishLightbox').classList.add('open');
  }

  function stepLightbox(delta) {
    if (!lbSite) return;
    lbIdx = (lbIdx + delta + lbSite.photos.length) % lbSite.photos.length;
    renderLightbox();
  }

  function closeLightbox() {
    const el = document.getElementById('vishLightbox');
    if (el) el.classList.remove('open');
  }

  async function sharePage(btnEl, title, url) {
    const targetUrl = url || 'https://vishcontractors.web.app/portfolio';
    const payload = {
      title: title || 'Vish Contractors — Project Portfolio',
      text: 'Full Home Furnishing, Painting, Electric Work & Woodwork by Vish Contractors (Sanjay Vishwakarma)',
      url: targetUrl
    };
    if (navigator.share) {
      try { await navigator.share(payload); return; } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(targetUrl);
      if (btnEl) {
        const prev = btnEl.textContent;
        btnEl.textContent = 'Link Copied';
        setTimeout(() => { btnEl.textContent = prev; }, 2200);
      }
    } catch (_) {}
  }

  function openWhatsAppInquiry(form) {
    const fd = new FormData(form);
    const name = (fd.get('name') || '').toString().trim() || 'Client';
    const area = (fd.get('area') || '').toString().trim() || 'Mumbai / MMR';
    const scope = (fd.get('scope') || '').toString().trim() || 'Full Home Furnishing';
    const details = (fd.get('details') || '').toString().trim();
    const lines = [
      'Hello Sanjay ji,',
      `Name: ${name}`,
      `Site City / Locality: ${area}`,
      `Work Scope: ${scope}`
    ];
    if (details) lines.push(`Details: ${details}`);
    const url = `${window.VISH_DATA.waBase}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    return false;
  }

  return { openLightbox, stepLightbox, closeLightbox, sharePage, openWhatsAppInquiry };
})();
