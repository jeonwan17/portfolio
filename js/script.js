const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

if (hamburgerBtn && menu) {
    hamburgerBtn.addEventListener('click', () => {
        menu.classList.toggle('active');

        hamburgerBtn.setAttribute(
            'aria-expanded',
            menu.classList.contains('active')
        );
    });
}

const buttons = document.querySelectorAll('[data-tab]');
const panels = document.querySelectorAll('.panel');

buttons.forEach((btn) => {
    btn.addEventListener('click', () => {

        buttons.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');

        const target = document.querySelector('#' + btn.dataset.tab);

        if (target) {
            target.classList.add('active');
        }

        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    });
});

const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');

filters.forEach((btn) => {
    btn.addEventListener('click', () => {

        filters.forEach((b) => b.classList.remove('active'));

        btn.classList.add('active');

        cards.forEach((card) => {
            card.hidden =
                btn.dataset.filter !== 'all' &&
                btn.dataset.filter !== card.dataset.category;
        });

        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    });
});

if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 700,
        once: true,
        offset: 30,
        easing: 'ease-in-out',
        disable: () => window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    });
} else {
    document.querySelectorAll('[data-aos]').forEach((item) => {
        item.removeAttribute('data-aos');
    });
}
