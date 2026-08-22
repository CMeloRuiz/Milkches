/* ============================================================
   Página Productos — filtrado por presentación (bloque / tajado)
   ============================================================ */

const productFilters = document.querySelector('#productFilters');
const productGrid = document.querySelector('#productGrid');
const productEmpty = document.querySelector('#productEmpty');

if (productFilters && productGrid) {

    const products = [...productGrid.querySelectorAll('.product-item')];

    function applyProductFilter(filter) {

        let visibles = 0;

        products.forEach(product => {
            const matches = filter === 'todos' || product.dataset.category === filter;

            product.classList.toggle('is-hidden', !matches);

            if (matches) {
                visibles++;
            }
        });

        if (productEmpty) {
            productEmpty.classList.toggle('show', visibles === 0);
        }
    }

    productFilters.addEventListener('click', (event) => {

        const button = event.target.closest('.filter-btn');

        if (!button) {
            return;
        }

        productFilters.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn === button);
        });

        applyProductFilter(button.dataset.filter);
    });
}
