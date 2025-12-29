document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');

    if (slides.length === 0) return;
    let currentSlide = 0;
    const interval = 3000; // 3 seconds

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Show first slide
    showSlide(currentSlide);

    // Auto slide
    setInterval(nextSlide, interval);
});