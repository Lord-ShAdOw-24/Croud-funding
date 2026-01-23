
const translations = {
    fr: {
        home: "Accueil", login: "Connexion", hero_title: "Investissez dans le Cameroun de Demain",
        hero_subtitle: "Plateforme de crowdfunding participatif nouvelle génération.",
        cta_project: "Lancer un Projet", cta_discover: "Découvrir",
        popular_projects: "Projets à la Une", raised: "Collectés",
        footer: "© 2026 Croud-Invest Cameroun.", admin_panel: "Validation des Projets",
        status_pending: "En attente", status_approved: "Approuvé",
        wallet: "Mon Portefeuille", favorites: "Projets Favoris",
        submit_title: "Décrivez votre Vision", submit_btn: "Soumettre le Projet",
        pay_title: "Confirmer l'investissement", pay_btn: "Payer Maintenant",
        required_note: "* Indique les champs obligatoires",
        error_fill_all: "Veuillez remplir tous les champs obligatoires avant de continuer.",
        total_raised: "Total Collecté", my_projects: "Mes Projets en cours",
        chat_with: "Discussion", fav: "Favoris"
    },
    en: {
        home: "Home", login: "Login", hero_title: "Invest in Cameroon's Future",
        hero_subtitle: "Next-gen participatory crowdfunding platform.",
        cta_project: "Start a Project", cta_discover: "Discover",
        popular_projects: "Featured Projects", raised: "Raised",
        footer: "© 2026 Croud-Invest Cameroon.", admin_panel: "Project Validation",
        status_pending: "Pending", status_approved: "Approved",
        wallet: "My Wallet", favorites: "Favorite Projects",
        submit_title: "Describe your Vision", submit_btn: "Submit Project",
        pay_title: "Confirm Investment", pay_btn: "Pay Now",
        required_note: "* Indicates mandatory fields",
        error_fill_all: "Please fill in all mandatory fields before proceeding.",
        total_raised: "Total Raised", my_projects: "Current Projects",
        chat_with: "Chat", fav: "Favorites"
    }
};


let currentLang = localStorage.getItem('lang') || 'fr';
let currentTheme = localStorage.getItem('theme') || 'dark';

function applyAllUpdates() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) el.innerText = translations[currentLang][key];
    });

    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.innerText = currentLang.toUpperCase();
}

window.toggleLang = () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    localStorage.setItem('lang', currentLang);
    // On s'assure que le texte du bouton change sur toutes les pages
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
        langBtn.innerText = currentLang.toUpperCase();
    }
    applyAllUpdates();
};

window.toggleTheme = () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', currentTheme);
    applyAllUpdates();
};

window.simulateLoading = (btn, callback) => {
    const originalText = btn.innerText;
    btn.innerText = "...";
    btn.style.pointerEvents = "none";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.pointerEvents = "auto";
        callback();
    }, 1000);
};

document.addEventListener('DOMContentLoaded', () => {
    applyAllUpdates();
    setTimeout(() => {
        document.querySelectorAll('.progress-bar').forEach(bar => {
            const width = bar.getAttribute('data-width');
            if(width) bar.style.width = width + '%';
        });
    }, 300);
});
