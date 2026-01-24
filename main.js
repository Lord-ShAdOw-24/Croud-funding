const projects = [
  {
    id: 'p1',

    title: {
      fr: 'Agri-Tech Cameroun',
      en: 'Agri-Tech Cameroon'
    },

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
      <ul>
        <li>Capteurs intelligents</li>
        <li>Suivi en temps réel</li>
        <li>Formation des agriculteurs</li>
      </ul>
    `,

    images: [
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
      'https://images.unsplash.com/photo-1598514982845-f02e2d83f3b3',
      'https://images.unsplash.com/photo-1560493676-04071c5f467b'
    ],

    video: 'https://www.w3schools.com/html/mov_bbb.mp4',

    owner: {
      name: 'Marc Ndzié',
      age: 36,
      city: 'Douala',
      role: 'CEO & Fondateur',
      avatar: 'https://i.pravatar.cc/150?u=marc'
    },

    raised: 812500,
    goal: 1250000,

    contributors: 48,
    createdAt: '2025-01-05',
    status: 'active'
  },

  {
    id: 'p2',

    title: {
      fr: 'Énergie Solaire Rurale',
      en: 'Rural Solar Energy'
    },

    desc: {
      fr: 'Installation de kits solaires dans les villages.',
      en: 'Solar kits installation in rural areas.'
    },

    longDesc: `
      <p>
        Fournir une énergie propre et accessible aux zones rurales
        grâce à des kits solaires durables et abordables.
      </p>
    `,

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

    contributors: 31,
    createdAt: '2025-01-12',
    status: 'active'
  }
];const translations = {
  fr: {
    siteName:'CROUD-INVEST', tagline:'Investissez dans le Cameroun de Demain',
    launchProject:'Lancer un Projet', discover:'Découvrir', login:'Connexion',
    heroTitle:'Investissez dans le Cameroun de Demain', heroLead:'Plateforme nouvelle génération.',
    support:'Soutenir un projet', learnMore:'Découvrir',
    raised:'Collectés', investors:'Investisseurs', featured:'Projets à la Une',
    subscribe:'Recevoir les meilleures opportunités', modalTitle:"S'abonner", subscribeNow:"S'abonner",
    loginTitle:'Connexion', loginNow:'Se connecter',
    pay_title:'Confirmer l\'investissement', pay_btn:'Payer Maintenant',
    submit_title:'Décrivez votre Vision', submit_btn:'Soumettre le Projet', required_note:'* Indique les champs obligatoires',
    total_raised:'Total Collecté', my_projects:'Mes Projets en cours', chat_with:'Discussion',
    status_pending:'En attente', status_approved:'Approuvé', wallet:'Mon Portefeuille', fav:'Favoris',
    see_more:'Voir plus de projets', view_project:'Voir le projet', become_investor:'Devenir un investisseur ?'
  },
  en: { siteName:'CROUD-INVEST', tagline:'Invest in Cameroon of Tomorrow', launchProject:'Launch a Project', discover:'Discover', login:'Log in',
        heroTitle:'Invest in Cameroon of Tomorrow', heroLead:'Next-generation platform.', support:'Support a project', learnMore:'Learn more',
        raised:'Raised', investors:'Investors', featured:'Featured Projects', subscribe:'Receive top opportunities', modalTitle:'Subscribe',
        subscribeNow:'Subscribe', loginTitle:'Log in', loginNow:'Log in', pay_title:'Confirm Investment', pay_btn:'Pay Now',
        submit_title:'Describe your Vision', submit_btn:'Submit Project', required_note:'* Required fields', total_raised:'Total Raised',
        my_projects:'Active Projects', chat_with:'Chat', status_pending:'Pending', status_approved:'Approved', wallet:'My Wallet', fav:'Favorites',
        see_more:'See more projects', view_project:'View Project', become_investor:'Become an investor?'}
};

let currentLang = localStorage.getItem('lang') || 'fr';
let currentTheme = localStorage.getItem('theme') || 'dark';

/* ---------- Helpers ---------- */
function addDaysISO(n){ const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString(); }
function daysBetweenISO(iso){ const now=new Date(), d=new Date(iso); const diff=d-now; return Math.ceil(diff/ (1000*60*60*24)); }
function fmt(x){ return Number(x).toLocaleString('fr-FR'); }

/* ---------- DOM / translations ---------- */
function applyAllUpdates(){
  document.documentElement.setAttribute('data-theme', currentTheme);
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[currentLang] && translations[currentLang][key]) el.textContent = translations[currentLang][key];
  });
  const langBtn = document.getElementById('lang-btn') || document.getElementById('langBtn') || document.getElementById('langBtn2');
  if(langBtn) langBtn.innerText = currentLang.toUpperCase();
  renderProjectPreviews();
}
window.toggleLang = () => { currentLang = currentLang === 'fr' ? 'en' : 'fr'; localStorage.setItem('lang', currentLang); applyAllUpdates(); };
window.toggleTheme = () => { currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; localStorage.setItem('theme', currentTheme); applyAllUpdates(); };

/* ---------- Rendering projects on landing (index.html) ---------- */
function renderProjectPreviews(){
  const wrap = document.getElementById('projects');
  if(!wrap) return;
  wrap.innerHTML = '';
  projects.forEach(p=>{
    const pct = Math.min(100, Math.round((p.raised / p.goal) * 100));
    const days = daysBetweenISO(p.deadline);
    const timeText = days < 0 ? 'Terminé' : (days===0 ? 'Dernier jour' : `${days} jour${days>1?'s':''} restants`);
    const card = document.createElement('div'); card.className = 'glass-panel project-card';
    card.innerHTML = `
      <img src="${p.img}" class="card-img" alt="${p.title[currentLang]}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
        <div class="timer-badge">${timeText}</div>
        <div class="contributors-count">${p.contributors} ${translations[currentLang].investors}</div>
      </div>
      <h3>${p.title[currentLang]}</h3>
      <p style="opacity:0.8;">${p.desc[currentLang]}</p>
      <div class="progress-container"><div class="progress-bar" data-width="${pct}" id="${p.id}-bar"></div></div>
      <div class="progress-label"><div id="${p.id}-label">${fmt(p.raised)} FCFA collectés sur ${fmt(p.goal)} FCFA</div><div id="${p.id}-pct">${pct}%</div></div>
      <div style="margin-top:10px; display:flex; gap:8px;">
        <button class="btn-main" onclick="viewProject('${p.id}')">${translations[currentLang].view_project}</button>
        <button class="glass-panel" onclick="quickSupport('${p.id}')">${translations[currentLang].support}</button>
      </div>
    `;
    wrap.appendChild(card);
    setTimeout(()=>{ const b = document.getElementById(p.id+'-bar'); if(b) b.style.width = pct+'%'; }, 300);
  });
}

/* show more -> reveal extra projects */
function showMoreProjects() {
  // if the HTML already has hidden cards, unhide them; else just append (we rely on renderProjectPreviews)
  const btn = document.getElementById('load-more');
  if(btn) btn.style.display = 'none';
  // optionally you can paginate — already all projects rendered
}

/* ---------- click flow ---------- */
function viewProject(id){
  const session = localStorage.getItem('userSession');
  if(!session){ // store intent then redirect to auth
    localStorage.setItem('redirectAfterLogin', `details-projet.html?id=${id}`);
    window.location.href = 'auth.html';
    return;
  }
  window.location.href = `details-projet.html?id=${id}`;
}
function quickSupport(id){
  localStorage.setItem('selectedProject', id);
  const session = localStorage.getItem('userSession');
  if(!session){ localStorage.setItem('redirectAfterLogin', `payment.html?project=${id}`); window.location.href = 'auth.html'; return; }
  window.location.href = `payment.html?project=${id}`;
}

/* ---------- auth helpers ---------- */
function handleLogin(role, userObj){
  // role: 'investor'|'project'|'admin'
  localStorage.setItem('userSession', JSON.stringify({ role, ...userObj }));
  // restore redirect if present
  const redirect = localStorage.getItem('redirectAfterLogin');
  if(redirect){ localStorage.removeItem('redirectAfterLogin'); window.location.href = redirect; return; }
  if(role==='admin') window.location.href = 'admin.html';
  else if(role==='project') window.location.href = 'porteur-dashboard.html';
  else window.location.href = 'investor.html';
}
window.simulateLoading = (btn, callback) => { const t = btn.innerText; btn.innerHTML = '...'; btn.disabled = true; setTimeout(()=>{ btn.disabled=false; btn.innerText = t; callback(); }, 1200); };

/* ---------- Payment flow (payment.html) ---------- */
function processPaymentFlow(amount, phone, method, projectId){
  // this is a simulated flow: mark contribution, open post-payment with prefilled info
  const p = projects.find(x=>x.id===projectId);
  if(!p) { alert('Projet introuvable'); return; }
  p.raised = Number(p.raised) + Number(amount);
  p.contributors = Number(p.contributors) + 1;
  localStorage.setItem(STORAGE.PROJECTS, JSON.stringify(projects));
  // store last donation to show on post-payment
  localStorage.setItem('lastContribution', JSON.stringify({ projectId, amount, phone, method }));
  window.location.href = 'post-payment.html?project='+projectId;
}

/* ---------- Details page renderer (details-projet.html) ---------- */
function renderProjectDetails(){
  const qp = new URLSearchParams(location.search);
  const id = qp.get('id') || localStorage.getItem('selectedProject');
  if(!id) return;
  const p = projects.find(x=>x.id===id);
  if(!p) return;
  // basic DOM nodes expected: #projectTitle, #projectDesc, #projectImg, #projectRaised etc.
  const title = document.getElementById('projectTitle');
  if(title) title.innerText = p.title[currentLang];
  const desc = document.getElementById('projectDesc');
  if(desc) desc.innerText = p.desc[currentLang];
  const img = document.getElementById('projectImg');
  if(img) img.src = p.img;
  // progress
  const pct = Math.min(100, Math.round((p.raised/p.goal)*100));
  const label = document.getElementById('projectRaisedLabel');
  if(label) label.innerText = `${fmt(p.raised)} FCFA collectés sur ${fmt(p.goal)} FCFA`;
  const bar = document.getElementById('projectRaisedBar');
  if(bar) { bar.style.width = pct + '%'; }
  const time = document.getElementById('projectTime');
  const days = daysBetweenISO(p.deadline);
  if(time) time.innerText = days<0 ? 'Terminé' : (days===0 ? 'Dernier jour' : `${days} jour${days>1?'s':''} restants`);
  // stars display
  const starsWrap = document.getElementById('starRow');
  if(starsWrap) starsWrap.innerHTML = ''; 
  if(starsWrap){
    for(let i=1;i<=5;i++){
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('width','20'); svg.setAttribute('height','20');
      svg.classList.add('star'); if(i <= Math.round(p.stars/ (p.stars? (p.stars>0?Math.ceil(p.stars/10):0):0) )) svg.classList.add('filled'); // best-effort
      svg.innerHTML = '<path d=\"M12 .587l3.668 7.431L23.4 9.75l-5.8 5.66L18.8 24 12 20.063 5.2 24l1.2-8.59L.6 9.75l7.732-1.732z\"/>';
      svg.addEventListener('click',()=>giveStar(p.id,i));
      starsWrap.appendChild(svg);
    }
  }
  // reviews list
  renderReviews(p.id);
  // chat render
  renderChat(p.id);
}

/* ---------- Stars / reviews ---------- */
function giveStar(projectId, value){
  // must be logged-in investor
  const session = JSON.parse(localStorage.getItem('userSession')||'null');
  if(!session || session.role !== 'investor'){ if(confirm(translations[currentLang].become_investor)){ localStorage.setItem('redirectAfterLogin', location.href); window.location.href='auth.html'; } return; }
  const p = projects.find(x=>x.id===projectId); if(!p) return;
  // increment simple rating counter (store counts in messages as reviews)
  messages.push({ id:Date.now(), projectId, user: session.name||'Investisseur', role:'investor', type:'star', value, ts:Date.now() });
  localStorage.setItem(STORAGE.MESSAGES, JSON.stringify(messages));
  alert('Merci pour votre note !');
  renderReviews(projectId);
}
function renderReviews(projectId){
  const container = document.getElementById('reviewsList');
  if(!container) return;
  container.innerHTML = '';
  const revs = messages.filter(m=>m.projectId===projectId && m.type==='review' && !m.deleted);
  revs.forEach(r=>{
    const el = document.createElement('div'); el.className='glass-panel';
    el.innerHTML = `<b>${r.displayName || 'Investisseur anonyme'}</b><div style="opacity:0.8">${r.text}</div>`;
    container.appendChild(el);
  });
}

/* ---------- Chat (shared) ---------- */
function sendMessage(projectId, text){
  const session = JSON.parse(localStorage.getItem('userSession')||'null') || { role:'guest', name:'Invité' };
  const msg = { id:Date.now(), projectId, user: session.name||session.role, role: session.role||'guest', text, ts:Date.now(), flagged:false, deleted:false };
  messages.push(msg); localStorage.setItem(STORAGE.MESSAGES, JSON.stringify(messages));
  renderChat(projectId);
  // If admin flagged remains, admin view will see it
}
function renderChat(projectId){
  const box = document.getElementById('chatBox');
  if(!box) return;
  box.innerHTML = '';
  const msgs = messages.filter(m=>m.projectId===projectId && !m.deleted).sort((a,b)=>a.ts-b.ts);
  msgs.forEach(m=>{
    const div = document.createElement('div'); div.className='chat-msg '+(m.role==='investor' || m.role==='guest' ? 'chat-left':'chat-right');
    div.innerHTML = `<div style="font-size:0.8rem; opacity:0.8">${m.user} ${m.flagged? '<span class=\"flagged-badge\">Signalé</span>':''}</div><div style="margin-top:6px">${m.text}</div>
      <div style="position:absolute; right:8px; top:6px; font-size:0.8rem; opacity:0.6; cursor:pointer;" onclick="toggleMessageMenu(${m.id}, event)">⋮</div>`;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}
function toggleMessageMenu(msgId, ev){
  ev.stopPropagation();
  const m = messages.find(x=>x.id===msgId);
  if(!m) return;
  const a = confirm('Options: OK = répondre (simulé), Cancel = signaler');
  if(a){
    const answer = prompt('Réponse (simulée) :');
    if(answer) { messages.push({ id:Date.now(), projectId:m.projectId, user:'Admin', role:'admin', text:answer, ts:Date.now() }); localStorage.setItem(STORAGE.MESSAGES, JSON.stringify(messages)); renderChat(m.projectId); }
  } else {
    m.flagged = true; localStorage.setItem(STORAGE.MESSAGES, JSON.stringify(messages)); alert('Message signalé aux admins'); // admin will see flagged messages
  }
}

/* ---------- Admin: see flagged messages ---------- */
function getFlagged(){
  return messages.filter(m=>m.flagged && !m.deleted);
}
function adminDelete(msgId){
  const idx = messages.findIndex(m=>m.id===msgId); if(idx>=0){ messages[idx].deleted = true; localStorage.setItem(STORAGE.MESSAGES, JSON.stringify(messages)); alert('Message supprimé'); }
}

/* ---------- Post-payment: require review ---------- */
function openPostPaymentFlow(){
  const c = JSON.parse(localStorage.getItem('lastContribution')||'null');
  if(!c) return;
  // show mini form automatically (post-payment.html handles this)
}

/* ---------- UTIL init ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  applyAllUpdates();
  // animate local progress bars on generic pages
  setTimeout(()=>{ document.querySelectorAll('.progress-bar').forEach(b=>{ const w = b.getAttribute('data-width') || b.style.width; b.style.width = w + '%';}); }, 300);
});