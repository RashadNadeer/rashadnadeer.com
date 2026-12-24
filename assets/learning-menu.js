/* Opens the module sidebar as a menu on small screens, on every *-learning.html page.
   Load it after the page's own script, because it wraps that script's selectWeek(). */
(function () {
    const app = document.getElementById('app');
    const sidebar = document.getElementById('sidebar');
    const panel = document.getElementById('right-panel');
    const smallScreen = window.matchMedia('(max-width: 768px)');

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'module-menu-toggle';
    toggle.setAttribute('aria-controls', 'sidebar');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML =
        '<i class="fas fa-bars" aria-hidden="true"></i>' +
        '<span>Modules</span>' +
        '<span class="module-menu-current"></span>';
    app.before(toggle);

    const icon = toggle.querySelector('i');
    const current = toggle.querySelector('.module-menu-current');

    const start = document.createElement('button');
    start.type = 'button';
    start.id = 'module-menu-start';
    start.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i> Browse modules';
    document.querySelector('#state-welcome p').after(start);

    sidebar.setAttribute('aria-label', 'Modules');
    sidebar.querySelectorAll('.week-item').forEach(item => {
        const name = item.querySelector('.week-name').textContent.trim();
        item.querySelector('.view-btn').setAttribute('aria-label', 'View ' + name);
    });

    function isOpen() {
        return sidebar.classList.contains('mobile-open');
    }

    function setOpen(open) {
        sidebar.classList.toggle('mobile-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        icon.className = open ? 'fas fa-xmark' : 'fas fa-bars';
        panel.inert = open;
    }

    function markCurrent() {
        sidebar.querySelectorAll('.week-item').forEach(item => {
            const button = item.querySelector('.view-btn');
            if (item.classList.contains('active')) {
                button.setAttribute('aria-current', 'true');
                current.textContent = item.querySelector('.week-name').textContent.trim();
            } else {
                button.removeAttribute('aria-current');
            }
        });
    }

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    start.addEventListener('click', () => {
        setOpen(true);
        sidebar.querySelector('.view-btn').focus();
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isOpen()) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Leaving the small layout with the menu open must not leave the notes inert.
    smallScreen.addEventListener('change', () => setOpen(false));

    const selectWeek = window.selectWeek;
    window.selectWeek = function (id) {
        const wasOpen = isOpen();
        selectWeek(id);
        markCurrent();
        if (wasOpen) {
            setOpen(false);
            const heading = document.querySelector('#state-topics h1');
            heading.tabIndex = -1;
            heading.style.outline = 'none';
            heading.focus();
        }
    };

    // pm-learning.html may already have opened a module from the URL hash.
    markCurrent();
})();
