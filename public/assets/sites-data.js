/* Shared verified data & UI utilities for Vish Contractors multi-style websites */
window.VISH_DATA = {
  brand: 'Vish Contractors',
  founder: 'Sanjay Vishwakarma',
  since: '2001',
  phoneDisplay: '+91 92242 63821',
  phoneHref: 'tel:+919224263821',
  waBase: 'https://wa.me/919224263821',
  region: 'Mumbai & MMR',
  stats: [
    { value: '25+ Yrs', label: 'Founded 2001' },
    { value: '650+', label: 'Doors & Frames' },
    { value: 'Mumbai', label: '& MMR Sites' }
  ],
  capabilities: [
    {
      num: '01',
      tag: 'HIGH-RISE TOWERS',
      title: 'Doors & Frames',
      short: 'Main, bedroom & bathroom doors, teak frames, hinges, mortise locks & tower handover.',
      deliverables: ['Teak & flush shutter fitting', 'Tower-wide frame alignment', 'Mortise locks, hinges & stoppers', 'Floor-by-floor builder handover'],
      preview: '/gallery/andheri-hallway.jpg'
    },
    {
      num: '02',
      tag: 'RESIDENCES',
      title: 'Turnkey Interiors',
      short: 'Full apartment woodwork — floor-to-ceiling wardrobes, fluted wall paneling, TV consoles & veneer.',
      deliverables: ['Floor-to-ceiling wardrobes', 'Fluted walnut & veneer walls', 'Custom beds & study units', 'Floating TV consoles'],
      preview: '/gallery/bandra-wardrobe.jpg'
    },
    {
      num: '03',
      tag: 'KITCHENS',
      title: 'Modular Kitchens',
      short: 'Moisture-resistant marine-ply & HDHMR kitchens, tall pantries, glass crockery & soft-close hardware.',
      deliverables: ['BWP marine-ply & HDHMR carcass', 'Tall pantry pull-outs', 'Illuminated glass crockery', 'Soft-close channel systems'],
      preview: '/gallery/borivali-kitchen.jpg'
    },
    {
      num: '04',
      tag: 'COMMERCIAL',
      title: 'Commercial Fit-Outs',
      short: 'Curved reception desks, acoustic timber slats, conference rooms & executive cabins on schedule.',
      deliverables: ['Curved reception counters', 'Vertical acoustic timber slats', 'Conference & boardroom tables', 'Executive cabin paneling'],
      preview: '/gallery/parel-reception.jpg'
    }
  ],
  journey: [
    {
      year: '2001',
      title: 'At the Bench',
      body: 'Sanjay Vishwakarma began at the workshop bench — planing solid teak by hand, cutting mortises, and learning tolerances that hold for decades.'
    },
    {
      year: '2012',
      title: 'Built Karigar Teams',
      body: 'Expanded from hands-on craftsmanship to leading specialized teams delivering complete apartment woodwork across Bandra, Borivali, and suburban Mumbai.'
    },
    {
      year: 'Today · 650+',
      title: 'Tower & Turnkey Scale',
      body: 'Executing 650+ door packages in residential high-rises alongside bespoke residences and commercial offices — personally inspected before handover.'
    }
  ],
  process: [
    {
      step: '01',
      title: 'Clear Scope & Rates',
      body: 'Itemized room-by-room or per-door estimates agreed upfront before material or site mobilization.'
    },
    {
      step: '02',
      title: 'Daily Floor Tracking',
      body: 'Dedicated teams for frames, shutters, hardware, and laminate finishing tracked floor-wise on site.'
    },
    {
      step: '03',
      title: "Sanjay's Final Check",
      body: 'Principal contractor walk-through checking every hinge, gap, polish edge, and lock prior to client handover.'
    }
  ],
  areas: ['Andheri West & East', 'Bandra & Juhu', 'Borivali & Kandivali', 'Lower Parel & Worli', 'Malad & Goregaon', 'Thane & MMR'],
  sites: [
    {
      id: 'andheri',
      num: '01',
      category: 'doors',
      catLabel: 'High-Rise Doors',
      location: 'Andheri West · 652+ Doors',
      title: 'Andheri West Residential Tower',
      scope: 'Main, Bedroom & Bathroom Doors · Teak Frames, Hinges & Mortise Hardware',
      metrics: '652+ Doors Installed',
      photos: [
        { src: '/gallery/andheri-doors.jpg', caption: 'Teak Frame & Flush Door Installation' },
        { src: '/gallery/andheri-hallway.jpg', caption: 'Aligned Corridor & Bedroom Door Frames' }
      ]
    },
    {
      id: 'bandra',
      num: '02',
      category: 'interiors',
      catLabel: 'Turnkey Residence',
      location: 'Bandra West · Residence',
      title: 'Bandra West Walnut Residence',
      scope: 'Floor-to-Ceiling Fluted Wardrobes, Living Room TV Console & Concealed Paneling',
      metrics: 'Full Home Turnkey Woodwork',
      photos: [
        { src: '/gallery/bandra-wardrobe.jpg', caption: 'Full-Height Fluted Walnut Wardrobe' },
        { src: '/gallery/bandra-living.jpg', caption: 'Living Room Console & Veneer Wall' }
      ]
    },
    {
      id: 'borivali',
      num: '03',
      category: 'kitchens',
      catLabel: 'Kitchen & Pantry',
      location: 'Borivali · Penthouse',
      title: 'Borivali Penthouse Kitchen',
      scope: 'Marine-Ply & HDHMR Kitchen, Tall Pantry & Illuminated Glass Crockery Joinery',
      metrics: 'BWP Marine-Ply + Soft-Close',
      photos: [
        { src: '/gallery/borivali-kitchen.jpg', caption: 'Parallel Modular Kitchen & Island Joinery' },
        { src: '/gallery/borivali-pantry.jpg', caption: 'Custom Pantry & Glass Crockery Unit' }
      ]
    },
    {
      id: 'parel',
      num: '04',
      category: 'commercial',
      catLabel: 'Commercial Fit-Out',
      location: 'Lower Parel · Commercial',
      title: 'Lower Parel Executive Suite',
      scope: 'Curved Reception Desk, Vertical Acoustic Timber Slats & Executive Cabins',
      metrics: 'Executive Office Turnkey',
      photos: [
        { src: '/gallery/parel-reception.jpg', caption: 'Curved Reception Desk & Timber Slats' },
        { src: '/gallery/parel-office.jpg', caption: 'Executive Cabin & Acoustic Woodwork' }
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
      .vlb-backdrop { position: fixed; inset: 0; z-index: 900; background: rgba(10, 10, 10, 0.92); backdrop-filter: blur(10px); display: none; align-items: center; justify-content: center; padding: 18px; }
      .vlb-backdrop.open { display: flex; }
      .vlb-box { width: min(94vw, 860px); color: #fff; }
      .vlb-frame { position: relative; border-radius: 12px; overflow: hidden; background: #141414; aspect-ratio: 16 / 10; display: flex; align-items: center; justify-content: center; }
      .vlb-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .vlb-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 42px; height: 42px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.28); background: rgba(0,0,0,0.58); color: #fff; font-size: 22px; cursor: pointer; display: grid; place-items: center; }
      .vlb-prev { left: 12px; }
      .vlb-next { right: 12px; }
      .vlb-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; }
      .vlb-title { font-size: 1.05rem; font-weight: 700; }
      .vlb-sub { font-size: 0.78rem; color: rgba(255,255,255,0.7); margin-top: 2px; }
      .vlb-close { padding: 8px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.35); background: transparent; color: #fff; font-weight: 600; font-size: 0.78rem; cursor: pointer; }
      .vlb-dots { display: flex; gap: 6px; }
      .vlb-dot { width: 8px; height: 8px; border-radius: 999px; background: rgba(255,255,255,0.3); cursor: pointer; }
      .vlb-dot.on { width: 22px; background: #fff; }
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
    const targetUrl = url || window.location.href;
    const payload = {
      title: title || 'Vish Contractors — Project Portfolio',
      text: 'Executed Woodwork, High-Rise Doors & Interiors by Vish Contractors (Sanjay Vishwakarma)',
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
    const scope = (fd.get('scope') || '').toString().trim() || 'Carpentry / Interior Work';
    const details = (fd.get('details') || '').toString().trim();
    const lines = [
      'Hello Sanjay ji,',
      `Name: ${name}`,
      `Site Location: ${area}`,
      `Work Scope: ${scope}`
    ];
    if (details) lines.push(`Notes: ${details}`);
    const url = `${window.VISH_DATA.waBase}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
    return false;
  }

  return { openLightbox, stepLightbox, closeLightbox, sharePage, openWhatsAppInquiry };
})();
