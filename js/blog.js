/* ============================================================
   Página Blog — filtrado por categoría, búsqueda y suscripción
   ============================================================ */

const blogFilters = document.querySelector('#blogFilters');
const postGrid = document.querySelector('#postGrid');
const postEmpty = document.querySelector('#postEmpty');
const blogSearch = document.querySelector('#blogSearch');

if (postGrid) {

    const posts = [...postGrid.querySelectorAll('.post-card')];

    let activeCategory = 'todos';
    let activeSearch = '';

    // Quita tildes y pasa a minúsculas para que la búsqueda no dependa
    // de cómo escriba el usuario.
    const normalize = (text) => text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .trim();

    function applyPostFilters() {

        let visibles = 0;

        posts.forEach(post => {
            const matchesCategory = activeCategory === 'todos' || post.dataset.category === activeCategory;
            const matchesSearch = activeSearch === '' || normalize(post.textContent).includes(activeSearch);
            const matches = matchesCategory && matchesSearch;

            post.classList.toggle('is-hidden', !matches);

            if (matches) {
                visibles++;
            }
        });

        if (postEmpty) {
            postEmpty.classList.toggle('show', visibles === 0);
        }
    }

    if (blogFilters) {
        blogFilters.addEventListener('click', (event) => {

            const button = event.target.closest('.filter-btn');

            if (!button) {
                return;
            }

            blogFilters.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.toggle('active', btn === button);
            });

            activeCategory = button.dataset.filter;
            applyPostFilters();
        });
    }

    if (blogSearch) {
        blogSearch.addEventListener('input', () => {
            activeSearch = normalize(blogSearch.value);
            applyPostFilters();
        });
    }
}

/* --- Formulario de suscripción --- */

const newsletterForm = document.querySelector('#newsletterForm');
const newsletterMessage = document.querySelector('#newsletterMessage');

if (newsletterForm && newsletterMessage) {

    newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const email = newsletterForm.querySelector('input[type="email"]');
        const value = email.value.trim();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

        if (!isValid) {
            newsletterMessage.textContent = 'Escribe un correo electrónico válido.';
            return;
        }

        // Pendiente: conectar con el servicio de correo de MilkChes.
        newsletterMessage.textContent = '¡Gracias! Te avisaremos cuando publiquemos contenido nuevo.';
        newsletterForm.reset();
    });
}
