const people = document.querySelectorAll('.testimonial-person');
const reviews = document.querySelectorAll('.review-content');

let currentIndex = 0;

function updateTestimonials() {

    const total = people.length;

    people.forEach((person, index) => {

        person.classList.remove('active');

        let position = (index - currentIndex + total) % total;

        if (position === 0) {
            person.style.top = '105px';
            person.style.opacity = '1';
            person.style.transform = 'scale(1)';
            person.style.zIndex = '5';
            person.classList.add('active');

        } else if (position === 1) {
            person.style.top = '250px';
            person.style.opacity = '1';
            person.style.transform = 'scale(0.75)';
            person.style.zIndex = '2';

        } else {
            person.style.top = '5px';
            person.style.opacity = '1';
            person.style.transform = 'scale(0.75)';
            person.style.zIndex = '2';
        }
    });


    reviews.forEach((review, index) => {
        review.classList.remove('active');

        if (index === currentIndex) {
            review.classList.add('active');
        }
    });

    currentIndex++;

    if (currentIndex >= total) {
        currentIndex = 0;
    }
}

updateTestimonials();

setInterval(() => {
    updateTestimonials();
}, 3000);