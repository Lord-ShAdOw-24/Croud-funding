/* =======================
   PROJECTS DATA
======================= */
const projects = [
  {
    id: 'p1',
    title: { fr: 'Agri-Tech Cameroun', en: 'Agri-Tech Cameroon' },
    desc: {
      fr: 'Modernisation de l’agriculture locale par la technologie.',
      en: 'Modernizing local agriculture through technology.'
    },
    longDesc: `
      <p>
        Ce projet vise à connecter les petits exploitants agricoles
        aux outils numériques modernes afin d’augmenter les rendements,
        réduire les pertes et améliorer la traçabilité.
      </p>
    `,
    images: [
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
      'https://images.unsplash.com/photo-1598514982845-f02e2d83f3b3',
      'https://images.unsplash.com/photo-1560493676-04071c5f467b'
    ],
    video: null,
    owner: {
      name: 'Marc Ndzié',
      age: 36,
      city: 'Douala',
      role: 'CEO & Fondateur',
      avatar: 'https://i.pravatar.cc/150?u=marc'
    },
    raised: 812500,
    goal: 1250000,
    contributors: 24,
    createdAt: '2025-01-05'
  },

  {
    id: 'p2',
    title: { fr: 'Énergie Solaire Rurale', en: 'Rural Solar Energy' },
    desc: {
      fr: 'Installation de kits solaires dans les villages.',
      en: 'Solar kits installation in rural areas.'
    },
    longDesc: `<p>Accès à l’énergie propre pour les zones rurales.</p>`,
    images: [
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231',
      'https://images.unsplash.com/photo-1584270354949-1bafbfbc1c23'
    ],
    video: null,
    owner: {
      name: 'Aline K.',
      age: 29,
      city: 'Bafoussam',
      role: 'Ingénieure énergie',
      avatar: 'https://i.pravatar.cc/150?u=aline'
    },
    raised: 420000,
    goal: 900000,
    contributors: 12,
    createdAt: '2025-01-12'
  }
];

/* =======================
   GLOBALS
======================= */
let currentLang = localStorage.getItem('lang') || 'fr';
let currentTheme = localStorage.getItem('theme') || 'dark';

/* =======================
   HELPERS
======================= */
function addDaysISO(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}
function daysBetweenISO(iso) {
  const now = new Date();
  const d = new Date(iso);
  return Math.ceil((d - now) / (1000 * 60 * 60 * 24));
}
function fmt(n) {
  return Number(n).toLocaleString('fr-FR');
}

/* =======================
   TRANSLATIONS
======================= */
const translations = {
  fr: {
    investors: 'contributeurs',
    view_project: 'Voir le projet',
    support: 'Soutenir'
  },
  en: {
    investors: 'contributors',
    view_project: 'View project',
    support: 'Support'
  }
};

/* =======================
   APPLY GLOBAL UI
======================= */
function applyAllUpdates() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  renderProjectPreviews();
}

/* =======================
   RENDER PROJECTS (FIXED)
======================= */
function renderProjectPreviews() {
  const wrap = document.getElementById('projects');
  if (!wrap) return;

  wrap.innerHTML = '';

  projects.forEach(p => {
    const deadline = addDaysISO(p.createdAt, 45);
    const days = daysBetweenISO(deadline);
    const pct = Math.min(100, Math.round((p.raised / p.goal) * 100));

    const imgSrc =
      p.images && p.images.length
        ? p.images[0]
        : 'https://via.placeholder.com/600x400?text=Projet';

    const card = document.createElement('div');
    card.className = 'glass-panel project-card';

    card.innerHTML = `
      <img 
        src="${imgSrc}"
        class="card-img"
        loading="lazy"
        alt="${p.title[currentLang]}"
        onerror="this.src='https://via.placeholder.com/600x400?text=Projet'"
      >

      <div class="meta">
        <span>🕒 ${days} jours restants</span>
        <span>${p.contributors} ${translations[currentLang].investors}</span>
      </div>

      <h3>${p.title[currentLang]}</h3>
      <p>${p.desc[currentLang]}</p>

      <div class="progress-container">
        <div class="progress-bar" style="width:${pct}%"></div>
      </div>

      <div class="progress-label">
        <span>${fmt(p.raised)} FCFA / ${fmt(p.goal)} FCFA</span>
        <strong>${pct}%</strong>
      </div>

      <div class="actions">
        <button class="btn-main" onclick="viewProject('${p.id}')">
          ${translations[currentLang].view_project}
        </button>
        <button class="glass-panel" onclick="quickSupport('${p.id}')">
          ${translations[currentLang].support}
        </button>
      </div>
    `;

    wrap.appendChild(card);
  });
}

/* =======================
   NAV / AUTH FLOW
======================= */
function viewProject(id) {
  const session = localStorage.getItem('userSession');
  if (!session) {
    localStorage.setItem('redirectAfterLogin', `details-projet.html?id=${id}`);
    location.href = 'auth.html';
    return;
  }
  location.href = `details-projet.html?id=${id}`;
}

function quickSupport(id) {
  const session = localStorage.getItem('userSession');
  if (!session) {
    localStorage.setItem('redirectAfterLogin', `payment.html?project=${id}`);
    location.href = 'auth.html';
    return;
  }
  location.href = `payment.html?project=${id}`;
}

/* =======================
   PAGE PROTECTION
======================= */
(function protectPages() {
  const publicPages = ['index.html', 'auth.html'];
  const page = location.pathname.split('/').pop() || 'index.html';
  const session = localStorage.getItem('userSession');

  if (!publicPages.includes(page) && !session) {
    localStorage.setItem('redirectAfterLogin', page + location.search);
    location.href = 'auth.html';
  }
})();

/* =======================
   INIT
======================= */
document.addEventListener('DOMContentLoaded', applyAllUpdates);