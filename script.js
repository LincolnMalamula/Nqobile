// ===========================================
// ROMANTIC BIRTHDAY WEBSITE JAVASCRIPT
// For Desire Nqobile Khumalo from Eddy Ndlovu
// ===========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("❤️ Website loaded for Desire Nqobile Khumalo ❤️");
    
    // Initialize all features
    initFloatingElements();
    initMusicControls();
    initLoveCounter();
    initPopup();
    initGalleryHover();
    initLoveButton();
    initFallingRoses();
    
    // Show popup after 3 seconds on homepage only
    if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
        setTimeout(() => {
            showPopup();
        }, 3000);
    }
});

// ===========================================
// 1. FLOATING ELEMENTS (Hearts, Roses, Petals)
// ===========================================
function initFloatingElements() {
    createFloatingHearts();
    createFloatingRoses();
    createFloatingPetals();
}

function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.color = getRandomHeartColor();
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.zIndex = '1';
        heart.style.pointerEvents = 'none';
        
        // Animation
        const duration = Math.random() * 20 + 20;
        const delay = Math.random() * 5;
        
        heart.style.animation = `floatHeart ${duration}s ease-in-out ${delay}s infinite`;
        
        // Create custom animation for this heart
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatHeart {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: ${Math.random() * 0.5 + 0.3};
                }
                25% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(90deg);
                }
                50% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(180deg);
                    opacity: ${Math.random() * 0.5 + 0.5};
                }
                75% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(270deg);
                }
                100% {
                    transform: translate(0, 0) rotate(360deg);
                    opacity: ${Math.random() * 0.5 + 0.3};
                }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(heart);
    }
}

function createFloatingRoses() {
    const container = document.querySelector('.floating-roses');
    if (!container) return;
    
    const roseCount = 10;
    
    for (let i = 0; i < roseCount; i++) {
        const rose = document.createElement('div');
        rose.innerHTML = '🌹';
        rose.style.position = 'absolute';
        rose.style.fontSize = Math.random() * 25 + 20 + 'px';
        rose.style.left = Math.random() * 100 + 'vw';
        rose.style.top = Math.random() * 100 + 'vh';
        rose.style.opacity = Math.random() * 0.4 + 0.2;
        rose.style.zIndex = '1';
        rose.style.pointerEvents = 'none';
        
        // Animation
        const duration = Math.random() * 30 + 25;
        const delay = Math.random() * 10;
        
        rose.style.animation = `floatRose ${duration}s linear ${delay}s infinite`;
        
        // Create custom animation for this rose
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatRose {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                }
                100% {
                    transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(360deg);
                }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(rose);
    }
}

function createFloatingPetals() {
    const container = document.querySelector('.floating-petals');
    if (!container) return;
    
    const petalCount = 30;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.innerHTML = '❀';
        petal.style.position = 'absolute';
        petal.style.fontSize = Math.random() * 15 + 10 + 'px';
        petal.style.color = getRandomPetalColor();
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.top = Math.random() * 100 + 'vh';
        petal.style.opacity = Math.random() * 0.6 + 0.2;
        petal.style.zIndex = '1';
        petal.style.pointerEvents = 'none';
        
        // Animation
        const duration = Math.random() * 25 + 15;
        const delay = Math.random() * 5;
        
        petal.style.animation = `floatPetal ${duration}s ease-in-out ${delay}s infinite`;
        
        // Create custom animation for this petal
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatPetal {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                }
                50% {
                    transform: translate(${Math.random() * 150 - 75}px, ${Math.random() * 150 - 75}px) rotate(180deg);
                }
                100% {
                    transform: translate(0, 0) rotate(360deg);
                }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(petal);
    }
}

// ===========================================
// 2. MUSIC CONTROLS
// ===========================================
function initMusicControls() {
    const playBtn = document.getElementById('play-music');
    const pauseBtn = document.getElementById('pause-music');
    const bgMusic = document.getElementById('bg-music');
    
    if (!playBtn || !pauseBtn || !bgMusic) return;
    
    // Set volume to 30% to be soft and romantic
    bgMusic.volume = 0.3;
    
    playBtn.addEventListener('click', function() {
        bgMusic.play();
        this.classList.add('active');
        pauseBtn.classList.remove('active');
        
        // Add visual feedback
        this.innerHTML = '<i class="fas fa-play"></i> Playing...';
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-play"></i> Play Music';
        }, 1000);
    });
    
    pauseBtn.addEventListener('click', function() {
        bgMusic.pause();
        this.classList.add('active');
        playBtn.classList.remove('active');
        
        // Add visual feedback
        this.innerHTML = '<i class="fas fa-pause"></i> Paused';
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-pause"></i> Pause';
        }, 1000);
    });
}

// ===========================================
// 3. LOVE COUNTER
// ===========================================
function initLoveCounter() {
    const counterElement = document.getElementById('days-counter');
    if (!counterElement) return;
    
    // Animate the counter on page load
    const targetNumber = parseInt(counterElement.textContent);
    let currentNumber = 0;
    const increment = Math.ceil(targetNumber / 100);
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }
        counterElement.textContent = currentNumber;
    }, 30);
}

// ===========================================
// 4. POPUP LOVE NOTE
// ===========================================
function initPopup() {
    const closePopupBtn = document.getElementById('close-popup');
    const popupOverlay = document.getElementById('popup-overlay');
    
    if (!closePopupBtn || !popupOverlay) return;
    
    closePopupBtn.addEventListener('click', hidePopup);
    popupOverlay.addEventListener('click', function(e) {
        if (e.target === popupOverlay) {
            hidePopup();
        }
    });
}

function showPopup() {
    const popupOverlay = document.getElementById('popup-overlay');
    if (popupOverlay) {
        popupOverlay.classList.add('active');
    }
}

function hidePopup() {
    const popupOverlay = document.getElementById('popup-overlay');
    if (popupOverlay) {
        popupOverlay.classList.remove('active');
    }
}

// ===========================================
// 5. GALLERY HOVER EFFECTS
// ===========================================
function initGalleryHover() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            // Add sparkle effect
            const sparkle = document.createElement('div');
            sparkle.className = 'item-sparkle';
            sparkle.style.position = 'absolute';
            sparkle.style.top = '0';
            sparkle.style.left = '0';
            sparkle.style.width = '100%';
            sparkle.style.height = '100%';
            sparkle.style.background = 'radial-gradient(circle at center, transparent 30%, rgba(255, 255, 255, 0.3) 70%, transparent 100%)';
            sparkle.style.borderRadius = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '2';
            sparkle.style.animation = 'sparkle 0.5s ease-out';
            
            this.appendChild(sparkle);
            
            // Remove sparkle after animation
            setTimeout(() => {
                if (this.contains(sparkle)) {
                    this.removeChild(sparkle);
                }
            }, 500);
        });
    });
}

// ===========================================
// 6. LOVE BUTTON ON LOVE LETTER PAGE
// ===========================================
function initLoveButton() {
    const loveButton = document.getElementById('love-button');
    if (!loveButton) return;
    
    loveButton.addEventListener('click', function() {
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
        
        // Create love animation
        createLoveAnimation();
        
        // Show a special message
        alert("I love you more than words can express, my beautiful Desire! 💖\n\nHappy Birthday my love! 🎂🎉");
    });
}

function createLoveAnimation() {
    const container = document.getElementById('love-animation');
    if (!container) return;
    
    // Clear previous animations
    container.innerHTML = '';
    
    // Create multiple hearts
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 30 + 20 + 'px';
        heart.style.color = getRandomHeartColor();
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.opacity = '0.8';
        heart.style.zIndex = '100';
        heart.style.pointerEvents = 'none';
        
        // Animation
        const duration = Math.random() * 2 + 1;
        const horizontalMovement = Math.random() * 200 - 100;
        
        heart.style.animation = `loveExplosion ${duration}s ease-out forwards`;
        
        // Create custom animation for this heart
        const style = document.createElement('style');
        style.textContent = `
            @keyframes loveExplosion {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.8;
                }
                100% {
                    transform: translate(${horizontalMovement}px, -100vh) scale(0);
                    opacity: 0;
                }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (container.contains(heart)) {
                container.removeChild(heart);
            }
        }, duration * 1000);
    }
}

// ===========================================
// 7. FALLING ROSES ON LOVE LETTER PAGE
// ===========================================
function initFallingRoses() {
    const container = document.querySelector('.falling-roses');
    if (!container) return;
    
    // Only create falling roses on love letter page
    if (!window.location.pathname.includes('love.html')) return;
    
    const roseCount = 15;
    
    for (let i = 0; i < roseCount; i++) {
        const rose = document.createElement('div');
        rose.innerHTML = '🌹';
        rose.style.position = 'absolute';
        rose.style.fontSize = Math.random() * 25 + 20 + 'px';
        rose.style.left = Math.random() * 100 + 'vw';
        rose.style.top = '-50px';
        rose.style.opacity = Math.random() * 0.6 + 0.4;
        rose.style.zIndex = '1';
        rose.style.pointerEvents = 'none';
        
        // Animation
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        const horizontalMovement = Math.random() * 100 - 50;
        
        rose.style.animation = `fallingRose ${duration}s linear ${delay}s infinite`;
        
        // Create custom animation for this rose
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fallingRose {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: ${Math.random() * 0.6 + 0.4};
                }
                100% {
                    transform: translate(${horizontalMovement}px, 100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        
        document.head.appendChild(style);
        container.appendChild(rose);
    }
}

// ===========================================
// UTILITY FUNCTIONS
// ===========================================
function getRandomHeartColor() {
    const colors = ['#ff66b2', '#ff3385', '#ff0066', '#ff4d94', '#ff80b3'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomPetalColor() {
    const colors = ['#ffb6e1', '#ff8ec7', '#ff66b2', '#ffb3d9', '#ff99cc'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ===========================================
// SMOOTH PAGE TRANSITIONS
// ===========================================
// Add smooth transition between pages
document.addEventListener('click', function(e) {
    // Check if the click is on a link to another page of the site
    if (e.target.matches('a') && e.target.href && e.target.href.includes(window.location.hostname)) {
        e.preventDefault();
        
        // Add fade out effect
        document.body.style.opacity = '0.7';
        document.body.style.transition = 'opacity 0.3s ease';
        
        // Navigate after a short delay
        setTimeout(() => {
            window.location.href = e.target.href;
        }, 300);
    }
});

// Fade in on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});