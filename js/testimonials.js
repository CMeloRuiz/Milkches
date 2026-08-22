const people = document.querySelectorAll('.testimonial-person');
const reviews = document.querySelectorAll('.review-content');

const total = people.length;

/*
   Rueda de testimonios: cada persona entra por arriba, pasa por el
   centro (donde queda activa) y sale por abajo. El recorrido siempre
   va hacia abajo; el salto de abajo hacia arriba se hace con el
   elemento invisible para que no se vea el reposicionamiento.
*/

const SLOTS = {
    arriba: { top: '5px', escala: 0.75, opacidad: '0.45', z: '2' },
    centro: { top: '105px', escala: 1, opacidad: '1', z: '5' },
    abajo: { top: '250px', escala: 0.75, opacidad: '0.45', z: '2' }
};

const DESVANECIDO = 450;

let currentIndex = 0;

function colocar(person, slot, animar) {
    person.style.transition = animar ? '' : 'none';
    person.style.top = slot.top;
    person.style.opacity = slot.opacidad;
    person.style.transform = 'scale(' + slot.escala + ')';
    person.style.zIndex = slot.z;
}

// Al llegar abajo, la persona se desvanece, vuelve arriba sin animación
// y reaparece: nunca se ve cruzar la tarjeta de vuelta.
function reciclar(person) {

    person.style.transition = 'opacity ' + (DESVANECIDO / 1000) + 's ease';
    person.style.opacity = '0';

    setTimeout(() => {
        colocar(person, SLOTS.arriba, false);
        person.style.opacity = '0';

        // Fuerza el repintado para que el salto no se anime.
        void person.offsetHeight;

        person.style.transition = 'opacity .5s ease';
        person.style.opacity = SLOTS.arriba.opacidad;
    }, DESVANECIDO);
}

function updateTestimonials(inicial) {

    people.forEach((person, index) => {

        const posicion = (index - currentIndex + total) % total;
        const slot = posicion === 0 ? 'centro' : (posicion === 1 ? 'arriba' : 'abajo');
        const anterior = person.dataset.slot;

        person.classList.toggle('active', slot === 'centro');

        if (!inicial && anterior === 'abajo' && slot === 'arriba') {
            reciclar(person);
        } else {
            colocar(person, SLOTS[slot], !inicial);
        }

        person.dataset.slot = slot;
    });

    reviews.forEach((review, index) => {
        review.classList.toggle('active', index === currentIndex);
    });
}

if (total) {

    updateTestimonials(true);

    setInterval(() => {
        currentIndex = (currentIndex + 1) % total;
        updateTestimonials(false);
    }, 3000);
}
