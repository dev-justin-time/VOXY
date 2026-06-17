
// FILE: src/training_presentation.js
document.addEventListener('DOMContentLoaded', () => {
    let currentSlide = 1;
    const totalSlides = 4;
    let autoPlayInterval = null;

    function showSlide(n) {
        document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
        document.getElementById(`slide-${n}`).classList.add('active');
        document.getElementById('slide-counter').textContent = `${n} / ${totalSlides}`;
        
        // Reset animations by cloning node (simple hack to re-trigger CSS animations)
        const activeSlide = document.getElementById(`slide-${n}`);
        const clone = activeSlide.cloneNode(true);
        activeSlide.parentNode.replaceChild(clone, activeSlide);
    }

    document.getElementById('btn-next-slide')?.addEventListener('click', () => {
        currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
        showSlide(currentSlide);
    });

    document.getElementById('btn-prev-slide')?.addEventListener('click', () => {
        currentSlide = currentSlide > 1 ? currentSlide - 1 : totalSlides;
        showSlide(currentSlide);
    });

    document.getElementById('btn-auto-play')?.addEventListener('click', () => {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
            document.getElementById('btn-auto-play').textContent = "Auto Play";
        } else {
            document.getElementById('btn-auto-play').textContent = "Stop";
            autoPlayInterval = setInterval(() => {
                currentSlide = currentSlide < totalSlides ? currentSlide + 1 : 1;
                showSlide(currentSlide);
            }, 4000);
        }
    });

    showSlide(1);
});
