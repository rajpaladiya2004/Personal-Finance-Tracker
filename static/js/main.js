document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[type="password"]').forEach((input) => {
        const inputLabel = input.labels && input.labels.length
            ? input.labels[0].textContent.replace(/:\s*$/, '').trim().toLowerCase()
            : 'password';
        const wrapper = document.createElement('span');
        const visibilityButton = document.createElement('button');

        wrapper.className = 'password-input-wrap';
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        visibilityButton.type = 'button';
        visibilityButton.className = 'password-visibility-toggle';
        visibilityButton.setAttribute('aria-label', 'Show ' + inputLabel);
        visibilityButton.setAttribute('aria-pressed', 'false');
        visibilityButton.setAttribute('aria-controls', input.id);
        visibilityButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"></path>' +
            '<circle cx="12" cy="12" r="3"></circle>' +
            '<path class="password-toggle-slash" d="m3 3 18 18"></path>' +
            '</svg>';
        wrapper.appendChild(visibilityButton);

        visibilityButton.addEventListener('click', () => {
            const isVisible = input.type === 'password';
            input.type = isVisible ? 'text' : 'password';
            visibilityButton.setAttribute('aria-pressed', isVisible ? 'true' : 'false');
            visibilityButton.setAttribute(
                'aria-label',
                (isVisible ? 'Hide ' : 'Show ') + inputLabel,
            );
        });
    });

    const body = document.body;
    const toggleButton = document.querySelector('.nav-toggle');
    const closeButton = document.querySelector('[data-mobile-nav-close]');
    const backdrop = document.querySelector('[data-mobile-nav-backdrop]');
    const mobileNav = document.getElementById('mobile-nav');

    if (!toggleButton || !closeButton || !backdrop || !mobileNav) {
        return;
    }

    const openNav = () => {
        body.classList.add('mobile-nav-open');
        mobileNav.removeAttribute('inert');
        mobileNav.setAttribute('aria-hidden', 'false');
        toggleButton.setAttribute('aria-expanded', 'true');
        // Start keyboard users at the control that closes the drawer.
        closeButton.focus();
    };

    const closeNav = () => {
        const wasOpen = body.classList.contains('mobile-nav-open');
        body.classList.remove('mobile-nav-open');
        // Keep the off-screen links out of the Tab order while the drawer is closed.
        mobileNav.setAttribute('inert', '');
        mobileNav.setAttribute('aria-hidden', 'true');
        toggleButton.setAttribute('aria-expanded', 'false');

        if (wasOpen) {
            // Return keyboard focus to the button that opened the drawer.
            toggleButton.focus();
        }
    };

    toggleButton.addEventListener('click', () => {
        if (body.classList.contains('mobile-nav-open')) {
            closeNav();
        } else {
            openNav();
        }
    });

    closeButton.addEventListener('click', closeNav);
    backdrop.addEventListener('click', closeNav);

    mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeNav();
        }
    });
});
