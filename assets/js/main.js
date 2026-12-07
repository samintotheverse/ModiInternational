// ── Stone Data — with real royalty-free photography ─────────────────────────
// Sources: Unsplash (unsplash.com/license) · Pexels (pexels.com/license)
// All images are free for commercial use; no attribution legally required.
const stones = [
  // ── INDIAN MARBLE ──────────────────────────────────────────────────────────
  {
    id: 1, category: 'indian',
    name: 'Makrana Super White', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Honed'],
    desc: 'The legendary marble of the Taj Mahal. Pure crystalline white with subtle pearlescent sparkle — the pinnacle of Indian marble.',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#f0ece3 0%,#e5e0d5 50%,#d8d2c5 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 2, category: 'indian',
    name: 'Kishangarh Pink', origin: 'Rajasthan, India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Warm blush tones with elegant grey veining — India\'s most sought-after pink marble for luxury interiors.',
    img: 'https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#e8d5cc 0%,#dcc5b8 50%,#c8a898 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 3, category: 'indian',
    name: 'Ambaji White', origin: 'Gujarat, India',
    finishes: ['Polished', 'Honed', 'Leathered'],
    desc: 'Premium commercial-grade white marble with clean background and minimal veining. Versatile, elegant, durable.',
    img: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#ece8e0 0%,#e0dbd0 50%,#d4cfc2 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── IMPORTED & ITALIAN MARBLE ──────────────────────────────────────────────
  {
    id: 4, category: 'imported',
    name: 'Calacatta Gold', origin: 'Carrara, Italy',
    finishes: ['Polished'],
    desc: 'The world\'s most coveted Italian marble — pristine white with dramatic gold and grey veining. The apex of luxury stone.',
    img: 'https://images.unsplash.com/photo-1573656160636-b4e4f3e1f54d?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#f2ede4 0%,#e8e0d0 50%,#ddd4c0 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 5, category: 'imported',
    name: 'Statuario Venato', origin: 'Italy',
    finishes: ['Polished', 'Honed'],
    desc: 'Bold grey veins cut dramatically across pristine white — an architect\'s signature material for feature walls and countertops.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#eeece8 0%,#e4e0da 50%,#d8d2ca 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 6, category: 'imported',
    name: 'Portoro Black Gold', origin: 'Italy',
    finishes: ['Polished'],
    desc: 'Luxurious jet-black background with gold and white veining. The ultimate statement marble for feature surfaces.',
    img: 'https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#1a1a18 0%,#242320 50%,#1e1e1a 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── GRANITE ───────────────────────────────────────────────────────────────
  {
    id: 7, category: 'granite',
    name: 'Black Galaxy', origin: 'Andhra Pradesh, India',
    finishes: ['Polished', 'Leathered'],
    desc: 'Deep black background with golden bronzite and plagioclase star-like patterns — dramatic, durable, and deeply luxurious.',
    img: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#0d0d10 0%,#15151a 50%,#101015 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 8, category: 'granite',
    name: 'Kashmir White', origin: 'Tamil Nadu, India',
    finishes: ['Polished', 'Flamed', 'Leathered'],
    desc: 'White to cream background with grey, burgundy and green mineral specks. India\'s most popular export granite.',
    img: 'https://images.pexels.com/photos/6468454/pexels-photo-6468454.jpeg?w=700&q=85&fit=crop',
    fallback: 'linear-gradient(135deg,#ddd8cc 0%,#ccc5b5 50%,#c0b8a5 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 9, category: 'granite',
    name: 'Tan Brown', origin: 'Andhra Pradesh, India',
    finishes: ['Polished', 'Leathered', 'Flamed'],
    desc: 'Rich dark brown with tan and black phenocrysts. Structurally superior, timeless, and globally exported.',
    img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#4a3528 0%,#5a4030 50%,#3a2820 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── ONYX & BACKLIT ────────────────────────────────────────────────────────
  {
    id: 10, category: 'onyx',
    name: 'Iranian Green Onyx', origin: 'Iran',
    finishes: ['Polished', 'Backlit'],
    desc: 'Translucent emerald and jade green with layered white banding — spectacular backlit feature stone for bars, reception walls, and luxury bathrooms.',
    img: 'https://images.unsplash.com/photo-1558618047-f4e70e3e76e3?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#1a4030 0%,#1e5035 50%,#0d3528 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 11, category: 'onyx',
    name: 'Honey Gold Onyx', origin: 'Turkey',
    finishes: ['Polished', 'Backlit'],
    desc: 'Warm amber to honey tones with flowing white banding. Breathtaking when backlit — transforms ordinary spaces into extraordinary ones.',
    img: 'https://images.unsplash.com/photo-1543161949-1f9193812ce8?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#8a6020 0%,#c09040 50%,#d0a850 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── QUARTZITE & EXOTIC ────────────────────────────────────────────────────
  {
    id: 12, category: 'quartzite',
    name: 'Super White Quartzite', origin: 'Brazil',
    finishes: ['Polished', 'Leathered', 'Honed'],
    desc: 'Ultra-white quartzite with delicate grey movement — the marble aesthetic with granite\'s structural strength. Ideal for high-use surfaces.',
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#ece8e0 0%,#e2dcd0 50%,#d4ccc0 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 13, category: 'quartzite',
    name: 'Blue Sodalite', origin: 'Brazil',
    finishes: ['Polished', 'Leathered'],
    desc: 'Dramatic cobalt blue and grey with striking white crystal veins. One of the most exotic and rare stones available anywhere in the world.',
    img: 'https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#2a3a5a 0%,#1e304a 50%,#1a2a4a 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── SANDSTONE & SLATE ─────────────────────────────────────────────────────
  {
    id: 14, category: 'sandstone',
    name: 'Dholpur Beige Sandstone', origin: 'Rajasthan, India',
    finishes: ['Honed', 'Sandblasted', 'Natural'],
    desc: 'Warm beige Rajasthani sandstone — the material of Mughal palaces. Prized for exteriors, garden features, and heritage restoration.',
    img: 'https://images.pexels.com/photos/12956025/pexels-photo-12956025.jpeg?w=700&q=85&fit=crop',
    fallback: 'linear-gradient(135deg,#c4a870 0%,#b89060 50%,#a88050 100%)',
    credit: 'Photo: Pexels'
  },
  {
    id: 15, category: 'sandstone',
    name: 'Kotah Blue Slate', origin: 'Rajasthan, India',
    finishes: ['Natural Split', 'Honed', 'Flamed'],
    desc: 'Blue-grey Rajasthani slate prized for exteriors, flooring, landscaping, and wall cladding. Durable, slip-resistant, and naturally beautiful.',
    img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#3a4a5a 0%,#2a3a4a 50%,#253040 100%)',
    credit: 'Photo: Unsplash'
  },

  // ── CNC & TEXTURE ─────────────────────────────────────────────────────────
  {
    id: 16, category: 'cnc',
    name: 'Jali Screen Design', origin: 'CNC Carved — Udaipur',
    finishes: ['Sandblasted', 'Polished'],
    desc: 'Intricate geometric jali patterns CNC-routed in marble or sandstone for screens, partition panels, and decorative cladding.',
    img: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#1a1a1a 0%,#2a2520 50%,#252520 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 17, category: 'cnc',
    name: 'Wave Texture Panel', origin: 'CNC Textured — Udaipur',
    finishes: ['Natural', 'Leathered'],
    desc: 'Flowing wave reliefs CNC-carved into marble slabs — perfect for stunning feature wall applications in luxury hotels and residences.',
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#c8baa8 0%,#b8a898 50%,#a89880 100%)',
    credit: 'Photo: Unsplash'
  },
  {
    id: 18, category: 'cnc',
    name: 'Fluted Column Finish', origin: 'CNC Carved — Udaipur',
    finishes: ['Polished', 'Honed'],
    desc: 'Classical and contemporary fluted profiles in marble for columns, pillars, feature walls, and architectural trim work.',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700&q=85&fit=crop&auto=format',
    fallback: 'linear-gradient(135deg,#e8e0d8 0%,#ddd5ca 50%,#c0b8a5 100%)',
    credit: 'Photo: Unsplash'
  }
];

const stoneCategories = [
  { id: 'indian', label: 'Indian Marble' },
  { id: 'imported', label: 'Imported & Italian Marble' },
  { id: 'granite', label: 'Granite' },
  { id: 'onyx', label: 'Onyx & Backlit' },
  { id: 'quartzite', label: 'Quartzite & Exotic' },
  { id: 'sandstone', label: 'Sandstone & Slate' },
  { id: 'cnc', label: 'CNC & Texture' }
];

let currentModalStone = null;

function createStoneCardHTML(s, i) {
  return `
    <div class="stone-card reveal" style="animation-delay:${i * 0.07}s;" onclick="openModal('${s.name}')">
      <img
        class="stone-card-photo"
        src="${s.img}"
        alt="${s.name} — ${s.origin} — natural stone texture"
        loading="lazy"
        decoding="async"
        style="background:${s.fallback};"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
      />
      <div style="display:none;position:absolute;inset:0;background:${s.fallback};"></div>

      <div class="stone-card-overlay"></div>

      <div class="stone-card-body">
        <div>${s.finishes.map(f => `<span class="finish-tag">${f}</span>`).join('')}</div>
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:400;color:#fff;margin:0.4rem 0 0.2rem;line-height:1.3;">${s.name}</h3>
        <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:rgba(255,255,255,0.45);margin-bottom:0.75rem;">${s.origin}</div>
        <p style="font-size:0.78rem;color:rgba(255,255,255,0.55);line-height:1.6;margin-bottom:1rem;">${s.desc}</p>

        <div class="stone-card-actions">
          <button onclick="event.stopPropagation();openModal('${s.name}')" class="btn-primary" style="font-size:0.6rem;padding:0.6rem 1.25rem;width:100%;justify-content:center;">
            Inquire About This Stone
          </button>
        </div>
      </div>
    </div>
  `;
}

// ── Render Category Grids on products.html ───────────────────────────
function renderCategoryCatalog() {
  const container = document.getElementById('catalogSections');
  if (!container) return;

  container.innerHTML = stoneCategories.map((cat) => {
    const catStones = stones.filter(s => s.category === cat.id);
    const intro = catStones.slice(0, 2).map(s => s.desc).join(' ');
    return `
      <section id="${cat.id}" class="category-section">
        <div style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:1.5rem;margin-bottom:2.25rem;" class="reveal">
          <div>
            <div class="section-eyebrow" style="color:#2E5E4E;">Category</div>
            <h2 class="section-title section-title-light">${cat.label}</h2>
          </div>
          <p style="font-size:0.85rem;color:rgba(255,255,255,0.5);max-width:460px;line-height:1.7;">
            ${intro}
          </p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.5rem;">
          ${catStones.map((s, i) => createStoneCardHTML(s, i)).join('')}
        </div>
      </section>
    `;
  }).join('');

  initReveal();
  initCategoryScrollSpy();
}

// ── Legacy single-grid renderer (guarded) ───────────────────────────
function renderStones(filter) {
  const grid = document.getElementById('stoneGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? stones : stones.filter(s => s.category === filter);
  grid.innerHTML = filtered.map((s, i) => createStoneCardHTML(s, i)).join('');

  setTimeout(() => {
    document.querySelectorAll('#stoneGrid .reveal').forEach(el => {
      el.classList.add('revealed');
    });
  }, 100);
}

// ── Category Quick-Jump Scrollspy (products.html) ────────────────────
function initCategoryScrollSpy() {
  const sections = document.querySelectorAll('.category-section');
  const navLinks = document.querySelectorAll('#categoryJumpNav .filter-btn');
  if (!sections.length || !navLinks.length) return;

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      }
    });
  }, { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 });

  sections.forEach(sec => spyObserver.observe(sec));
}

// ── Modal Logic (guarded) ───────────────────────────────
function openModal(stoneName) {
  const modal = document.getElementById('inquiryModal');
  const title = document.getElementById('modalTitle');
  if (!modal || !title) return;
  currentModalStone = stoneName;
  title.textContent = stoneName;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function initModal() {
  const modal = document.getElementById('inquiryModal');
  if (!modal) return;
  modal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
}

// ── Process Steps (guarded) ───────────────────────────────
function setProcessStep(idx, el) {
  const steps = document.querySelectorAll('.process-step');
  const vizs = document.querySelectorAll('.process-viz');
  if (!steps.length || !vizs.length || !el) return;

  steps.forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  vizs.forEach((v, i) => {
    v.style.display = i === idx ? 'block' : 'none';
  });
}

// ── Navbar scroll ───────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  if (window.scrollY > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ── Mobile Menu ───────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

// ── Scroll Reveal ───────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  els.forEach(el => revealObserver.observe(el));
}

// ── Form Submit (guarded) ───────────────────────────────
const QUOTE_ENDPOINT_URL = 'https://script.google.com/macros/s/AKfycbyAi8anga8UenBtSrutOtJZShpPTraMDD1pB0P3twB40TZJhX7ULWctp2OFkCyH9dMh/exec';

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('quoteForm');
  const success = document.getElementById('formSuccess');
  if (!form || !success) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
  }

  const getValue = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : '';
  };

  const params = new URLSearchParams({
    name: getValue('fName'),
    company: getValue('fCompany'),
    email: getValue('fEmail'),
    phone: getValue('fPhone'),
    country: getValue('fCountry'),
    stone: getValue('fStone'),
    quantity: getValue('fQty'),
    message: getValue('fMsg')
  });

  try {
    await fetch(QUOTE_ENDPOINT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
      },
      body: params.toString()
    });

    success.style.display = 'block';
    form.reset();
    setTimeout(() => {
      success.style.display = 'none';
    }, 4000);
  } catch (err) {
    console.error('Quote form submission failed:', err);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  }
}

function sendWhatsApp() {
  const fName = document.getElementById('fName');
  const fStone = document.getElementById('fStone');
  const fQty = document.getElementById('fQty');
  const fMsg = document.getElementById('fMsg');
  const fCompany = document.getElementById('fCompany');
  const fCountry = document.getElementById('fCountry');

  const name = (fName && fName.value) || 'Customer';
  const stone = (fStone && fStone.value) || 'Stone product';
  const qty = (fQty && fQty.value) || '';
  const msg = (fMsg && fMsg.value) || '';
  const company = (fCompany && fCompany.value) || '';
  const country = (fCountry && fCountry.value) || '';

  const text = `Hello Modi International,%0A%0AI am interested in enquiring about natural stone.%0A%0A*Name:* ${name}%0A*Company:* ${company}%0A*Country:* ${country}%0A*Stone Interest:* ${stone}%0A*Quantity:* ${qty}%0A*Details:* ${msg}%0A%0AKindly get back to me. Thank you.`;
  window.open(`https://wa.me/919414156624?text=${text}`, '_blank');
}

function submitModalInquiry() {
  const mName = document.getElementById('mName');
  const mPhone = document.getElementById('mPhone');
  const mMsg = document.getElementById('mMsg');

  const name = (mName && mName.value) || '';
  const phone = (mPhone && mPhone.value) || '';
  const stone = currentModalStone || 'Natural Stone';
  const msg = (mMsg && mMsg.value) || '';

  const text = `Hello Modi International,%0A%0AI am enquiring about *${stone}*.%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Details:* ${msg}%0A%0APlease contact me. Thank you.`;
  window.open(`https://wa.me/919414156624?text=${text}`, '_blank');
  closeModal();
}

function sendModalWhatsApp() {
  submitModalInquiry();
}

// ── Custom Cursor (guarded) ───────────────────────────────
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll('a, button, .stone-card, .filter-btn, .process-step, .category-tile');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.width = '4px'; dot.style.height = '4px';
      ring.style.width = '56px'; ring.style.height = '56px';
      ring.style.borderColor = 'rgba(46,94,78,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.width = '8px'; dot.style.height = '8px';
      ring.style.width = '36px'; ring.style.height = '36px';
      ring.style.borderColor = 'rgba(46,94,78,0.6)';
    });
  });
}

// ── Init ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryCatalog();
  renderStones('all');
  initModal();
  initReveal();
  initCursor();
});

window.addEventListener('load', () => {
  initReveal();
});
