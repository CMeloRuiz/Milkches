const benefits = document.querySelector('.benefits');

const benefitsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                benefits.classList.add('show');
                benefitsObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.25
    }
);

benefitsObserver.observe(benefits);