// =============================================================
// EVALUATIONS POP-OVER (teaching page)
// Each "Evaluations ▾" button opens a small floating menu of
// years. It overlays the page, so card heights never change.
// Closes on: choosing a year, clicking elsewhere, or Escape.
// =============================================================
(function () {
    const menus = document.querySelectorAll('.eval-menu');

    function close(menu) {
        const btn = menu.querySelector('.eval-toggle');
        menu.querySelector('.eval-dropdown').hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
        menu.classList.remove('open');
    }

    function closeAll(except) {
        menus.forEach(m => { if (m !== except) close(m); });
    }

    menus.forEach(menu => {
        const btn = menu.querySelector('.eval-toggle');
        const dropdown = menu.querySelector('.eval-dropdown');

        btn.addEventListener('click', e => {
            e.stopPropagation();
            const opening = dropdown.hidden;
            closeAll(menu);
            if (!opening) { close(menu); return; }
            dropdown.hidden = false;
            btn.setAttribute('aria-expanded', 'true');
            btn.classList.add('active');
            menu.classList.add('open');
        });

        dropdown.addEventListener('click', e => {
            if (e.target.closest('a')) close(menu);
        });
    });

    document.addEventListener('click', e => {
        if (!e.target.closest('.eval-menu')) closeAll();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeAll();
    });
})();
