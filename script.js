// ========== MENU TOGGLE ==========
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById("menu-toggle");
    const menuOverlay = document.getElementById("menu-overlay");
    const menuClose = document.getElementById("menu-close");

    menuToggle?.addEventListener("click", () => {
        menuOverlay?.classList.add("show");
    });

    menuClose?.addEventListener("click", () => {
        menuOverlay?.classList.remove("show");
    });

    // ========== THEME INITIALIZATION ==========
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // ========== SCROLL TO TOP VISIBILITY ==========
    const scrollTopContainer = document.getElementById('scrollTopContainer');
    window.addEventListener('scroll', () => {
        scrollTopContainer.style.display = window.scrollY > 100 ? 'flex' : 'none';
    });

    scrollTopContainer?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== HIDE GOOGLE TRANSLATE BANNER ==========
    const hideGoogleBanner = () => {
        const gtFrame = document.querySelector('iframe.goog-te-banner-frame');
        if (gtFrame) gtFrame.style.display = 'none';
    };

    hideGoogleBanner(); // Initial check

    const observer = new MutationObserver(hideGoogleBanner);
    observer.observe(document.body, { childList: true, subtree: true });
});

// ========== THEME TOGGLE ==========
function setTheme(mode) {
    const body = document.body;

    const lightBtn = document.getElementById('lightBtn');
    const darkBtn = document.getElementById('darkBtn');
    const lightBtnMobile = document.getElementById('lightBtnMobile');
    const darkBtnMobile = document.getElementById('darkBtnMobile');

    const isDark = mode === 'dark';
    body.classList.toggle('dark-mode', isDark);

    // Toggle active class on theme buttons
    lightBtn?.classList.toggle('active', !isDark);
    darkBtn?.classList.toggle('active', isDark);
    lightBtnMobile?.classList.toggle('active', !isDark);
    darkBtnMobile?.classList.toggle('active', isDark);

    localStorage.setItem('theme', mode);
}

// ========== GOOGLE TRANSLATE INIT ==========
function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,am,om',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    }, 'google_translate_element');
}
