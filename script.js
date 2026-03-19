// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});



// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add fade-in classes
document.querySelectorAll('.feature-card').forEach((el, index) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(el);
});

document.querySelector('.download-container').classList.add('fade-in');
observer.observe(document.querySelector('.download-container'));

// Button interaction
document.getElementById('downloadBtn').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Thank you for choosing Syntax! Download started.');
    // Real implementation would trigger actual download
});
