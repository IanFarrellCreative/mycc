document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.js-navbar-toggle');
    const navbar = document.querySelector('#navbar-collapse');
    const closeButton = navbar?.querySelector('.js-navbar-close');

    if (!toggle || !navbar) return;

    const openMenu = () => {
        navbar.classList.remove('hidden');
        navbar.classList.add('show');

        navbar.removeAttribute('inert');
        navbar.setAttribute('aria-hidden', 'false');

        toggle.classList.remove('collapsed');
        toggle.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = (returnFocus = false) => {
        navbar.classList.add('hidden');
        navbar.classList.remove('show');

        navbar.setAttribute('inert', '');
        navbar.setAttribute('aria-hidden', 'true');

        toggle.classList.add('collapsed');
        toggle.setAttribute('aria-expanded', 'false');

        if (returnFocus) {
            toggle.focus();
        }
    };

    toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    closeButton?.addEventListener('click', () => {
        closeMenu(true);
    });

    // Close menu when Escape is pressed
    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            toggle.getAttribute('aria-expanded') === 'true'
        ) {
            closeMenu(true);
        }
    });

    // Close menu when a navigation link is clicked
    navbar.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
});