function updateDateTime() {
    const now = new Date();
    document.getElementById('time').textContent = now.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('date').textContent = now.toLocaleDateString('fr-FR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
    });
}

updateDateTime();
setInterval(updateDateTime, 1000);

const burger = document.querySelector('.menu-burger');
const sidebar = document.getElementById('sidebar');

burger.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    document.body.classList.toggle('nav-open', isOpen);
});

const codeInput = document.getElementById('codeInput');
const joinBtn = document.getElementById('joinBtn');

codeInput.addEventListener('input', () => {
    const hasText = codeInput.value.trim().length > 0;
    joinBtn.classList.toggle('enabled', hasText);
    joinBtn.disabled = !hasText;
});

const track = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const slides = document.querySelectorAll('.slide');
const slider = document.querySelector('.slider');
const dotsContainer = document.getElementById('sliderDots');
let currentIndex = 0;
let autoPlayInterval;

const dots = [];
for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.setAttribute('aria-label', `Aller à l'image ${i + 1}`);
    dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
        stopAutoPlay();
        startAutoPlay();
    });
    dotsContainer.appendChild(dot);
    dots.push(dot);
}

function updateSlider() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.scrollTo({
        left: slideWidth * currentIndex,
        behavior: 'smooth'
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
}

function nextSlide() {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    updateSlider();
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = slides.length - 1;
    }
    updateSlider();
}

prevBtn.addEventListener('click', () => {
    prevSlide();
    stopAutoPlay();
    startAutoPlay();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    stopAutoPlay();
    startAutoPlay();
});

slider.addEventListener('mouseenter', stopAutoPlay);
slider.addEventListener('mouseleave', startAutoPlay);

window.addEventListener('resize', updateSlider);
updateSlider();
startAutoPlay();
