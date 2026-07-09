document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('cookie-accept');
    const closeBtn = document.getElementById('cookie-close');

    // Scoped key specifically for this project repository
    const STORAGE_KEY = 'cookie_consent_project_accepted';
    const isCookieAccepted = localStorage.getItem(STORAGE_KEY);

    if (!isCookieAccepted) {
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 600);
    }

    const hideBanner = () => {
        cookieBanner.classList.remove('show');
    };

    acceptBtn.addEventListener('click', () => {
        localStorage.setItem(STORAGE_KEY, 'true');
        hideBanner();
    });

    closeBtn.addEventListener('click', () => {
        hideBanner();
    });
});