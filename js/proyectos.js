/* ============================================================
   Página Proyectos — filtrado por estado (en curso / finalizado)
   ============================================================ */

const projectFilters = document.querySelector('#projectFilters');
const projectGrid = document.querySelector('#projectGrid');
const projectEmpty = document.querySelector('#projectEmpty');

if (projectFilters && projectGrid) {

    const projects = [...projectGrid.querySelectorAll('.project-card')];

    function applyProjectFilter(filter) {

        let visibles = 0;

        projects.forEach(project => {
            const matches = filter === 'todos' || project.dataset.state === filter;

            project.classList.toggle('is-hidden', !matches);

            if (matches) {
                visibles++;
            }
        });

        if (projectEmpty) {
            projectEmpty.classList.toggle('show', visibles === 0);
        }
    }

    projectFilters.addEventListener('click', (event) => {

        const button = event.target.closest('.filter-btn');

        if (!button) {
            return;
        }

        projectFilters.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn === button);
        });

        applyProjectFilter(button.dataset.filter);
    });
}
