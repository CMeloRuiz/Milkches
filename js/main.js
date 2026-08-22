/* ============================================================
   MilkChes — Comportamiento compartido por todas las páginas
   (menú móvil y animaciones de aparición al hacer scroll).
   ============================================================ */

/* --- Menú de navegación en móvil --- */

const navToggle = document.querySelector('#navToggle');
const mainNav = document.querySelector('#mainNav');

if (navToggle && mainNav) {

    const closeNav = () => {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');

        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeNav);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            closeNav();
        }
    });
}

/* --- Aparición progresiva de los bloques al hacer scroll --- */

const revealItems = document.querySelectorAll('.reveal');

if (revealItems.length) {

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        }
    );

    revealItems.forEach(item => revealObserver.observe(item));
}
