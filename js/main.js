/**
 * AfriConnect Summit 2026 - Script principal (Commit 7)
 * Auteur : Awa Diatta
 * Classe : L1 IAGE
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. DARK MODE / LIGHT MODE (AVEC LOCALSTORAGE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Vérifier si un thème est déjà sauvegardé dans le localStorage
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Thème par défaut
        htmlElement.setAttribute('data-theme', 'light');
    }

    // Gestionnaire de clic sur le bouton de bascule
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            // Mettre à jour l'attribut sur la balise <html>
            htmlElement.setAttribute('data-theme', newTheme);
            
            // Sauvegarder dans le localStorage
            localStorage.setItem('theme', newTheme);

            // Changer l'icône (Lune / Soleil)
            updateThemeIcon(newTheme);
        });
    }

    // Fonction pour mettre à jour l'icône du bouton
    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'bi bi-sun-fill';
        } else {
            icon.className = 'bi bi-moon-fill';
        }
    }

    /* ==========================================================================
       2. NAVBAR DYNAMIQUE AU SCROLL & MENU HAMBURGER MOBILE
       ========================================================================== */
    const header = document.querySelector('.header');
    const hamburgerBtn = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Effet de fond / ombre sur la navbar après 80px de défilement
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.padding = '0.2rem 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });

    // Toggle du menu Hamburger sur mobile
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Changer l'icône du menu (liste vs croix)
            const icon = hamburgerBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'bi bi-x-lg';
            } else {
                icon.className = 'bi bi-list';
            }
        });

        // Fermer le menu mobile lors d'un clic sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = hamburgerBtn.querySelector('i');
                if (icon) icon.className = 'bi bi-list';
            });
        });
    }

    /* ==========================================================================
       3. ANNÉE DYNAMIQUE DANS LE FOOTER
       ========================================================================== */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

});