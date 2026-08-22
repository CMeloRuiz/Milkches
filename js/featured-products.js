const track = document.querySelector('.products-track');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

const products = [...track.children];

// El ancho se calcula al vuelo para que el carrusel siga funcionando
// cuando cambia el tamaño de la ventana (vistas tablet y móvil).
const getCardWidth = () => products[0].offsetWidth + 25;


products.forEach(product => {
    track.appendChild(product.cloneNode(true));
});

let currentPosition = 0;

function moveNext() {
    currentPosition++;

    track.scrollTo({
        left: currentPosition * getCardWidth(),
        behavior: 'smooth'
    });

    if (currentPosition === products.length) {
        setTimeout(() => {
            track.style.scrollBehavior = 'auto';
            currentPosition = 0;
            track.scrollLeft = 0;

            setTimeout(() => {
                track.style.scrollBehavior = 'smooth';
            }, 50);
        }, 400);
    }
}

function movePrevious() {
    if (currentPosition === 0) {
        track.style.scrollBehavior = 'auto';
        currentPosition = products.length;
        track.scrollLeft = currentPosition * getCardWidth();

        setTimeout(() => {
            track.style.scrollBehavior = 'smooth';
            currentPosition--;
            
            track.scrollBy({
                left: -getCardWidth(),
                behavior: 'smooth'
            });
        }, 50);

        return;
    }

    currentPosition--;

    track.scrollBy({
        left: -getCardWidth(),
        behavior: 'smooth'
    });
}

window.addEventListener('resize', () => {
    track.style.scrollBehavior = 'auto';
    currentPosition = 0;
    track.scrollLeft = 0;
    track.style.scrollBehavior = 'smooth';
});

nextBtn.addEventListener('click', moveNext);

prevBtn.addEventListener('click', movePrevious);

setInterval(() => {
    moveNext();
}, 4000);