// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const envelopeAnimation = document.getElementById('envelopeAnimation');
    const envelopeLoader = envelopeAnimation.querySelector('.envelope-loader');
    const letter = envelopeAnimation.querySelector('.letter');
    
    // Hide preloader after 1 second (original behavior)
    setTimeout(() => {
        preloader.classList.add('hidden');
        
        // Show the envelope animation after preloader hides
        envelopeAnimation.style.display = 'flex';
        
        // Add animation classes after a short delay to ensure the element is visible
        setTimeout(() => {
            envelopeLoader.classList.add('animate');
            letter.classList.add('animate');
            
            // After envelope animation completes, trigger blast effect and show main content
            setTimeout(() => {
                createConfetti();
                
                // Hide the envelope animation and show main content
                setTimeout(() => {
                    envelopeAnimation.style.display = 'none';
                    
                    // Flip the invitation card automatically
                    const invitationCard = document.querySelector('.invitation-card');
                    invitationCard.classList.add('flipped');
                }, 1000);
            }, 3000);
        }, 100);
    }, 1000);
});

// Add envelope animation functionality
window.addEventListener('DOMContentLoaded', function() {
    const openCardBtn = document.getElementById('openCard');
    
    // When the "Open Invitation" button in the card is clicked, just ensure card is flipped
    openCardBtn.addEventListener('click', function() {
        const invitationCard = document.querySelector('.invitation-card');
        invitationCard.classList.add('flipped');
    });
});

// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('May 8, 2026 12:24:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    
    if (distance < 0) {
        clearInterval(countdownInterval);
        document.querySelector('.countdown-section h2').innerText = "The Big Day is Here!";
        document.querySelector('.countdown').innerHTML = "<h3>Happy Wedding Day!</h3>";
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Gallery Slider
let currentSlide = 0;
const galleryItems = document.querySelectorAll('.gallery-item');
const totalSlides = galleryItems.length;

function showSlide(index) {
    galleryItems.forEach(item => item.classList.remove('active'));
    galleryItems[index].classList.add('active');
}

document.getElementById('nextBtn').addEventListener('click', function() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
});

document.getElementById('prevBtn').addEventListener('click', function() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
});

// Auto slide change every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}, 5000);


// Add animation to elements when they come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add animation to header
document.querySelector('header').classList.add('fade-in');

// Heart animation on click
document.addEventListener('click', function(e) {
    if (e.target.closest('.invitation-card') || e.target.closest('.countdown-item')) {
        createHeart(e.clientX, e.clientY);
    }
});

function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '24px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.animation = 'floatUp 1s forwards';
    
    document.body.appendChild(heart);
    
    // Add animation to stylesheet if not already present
    if (!document.getElementById('heartAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartAnimation';
        style.innerHTML = `
            @keyframes floatUp {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) scale(0.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 1000);
}

// Add confetti effect on special clicks
let clickCount = 0;
document.addEventListener('click', function() {
    clickCount++;
    if (clickCount % 10 === 0) {
        createConfetti();
    }
});

function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9998';
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = Math.random() + 0.5;
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        confettiContainer.appendChild(confetti);
    }
    
    document.body.appendChild(confettiContainer);
    
    // Add animation to stylesheet if not already present
    if (!document.getElementById('confettiAnimation')) {
        const style = document.createElement('style');
        style.id = 'confettiAnimation';
        style.innerHTML = `
            @keyframes fall {
                0% {
                    transform: translateY(0) rotate(0deg);
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove confetti after animation completes
    setTimeout(() => {
        confettiContainer.remove();
    }, 5000);
}

function getRandomColor() {
    const colors = ['#e91e63', '#ff9800', '#4caf50', '#2196f3', '#9c27b0', '#f44336'];
    return colors[Math.floor(Math.random() * colors.length)];
}
