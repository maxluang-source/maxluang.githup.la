// ===== Scroll Reveal Animation =====
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 120;

        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// ===== Side Navigation Active State =====
const sections = document.querySelectorAll("section, .timeline-section");
const navDots = document.querySelectorAll(".nav-dot");

function updateNav() {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navDots.forEach(dot => {
        dot.classList.remove("active");
        if (dot.getAttribute("href") === "#" + current) {
            dot.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateNav);

// ===== Cursor Glow Trail =====
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    if (cursorGlow) {
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateGlow);
}
animateGlow();

// ===== Stars Background =====
function createStars() {
    const canvas = document.getElementById('starsCanvas');
    if (!canvas) return;

    for (let i = 0; i < 80; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 2 + 1;
        const duration = Math.random() * 4 + 3;
        const delay = Math.random() * 5;

        Object.assign(star.style, {
            position: 'absolute',
            width: size + 'px',
            height: size + 'px',
            borderRadius: '50%',
            background: 'white',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            opacity: '0',
            animation: `starTwinkle ${duration}s ease-in-out ${delay}s infinite`,
            pointerEvents: 'none'
        });

        canvas.appendChild(star);
    }
}

// Inject star twinkle animation
const starStyle = document.createElement('style');
starStyle.textContent = `
    @keyframes starTwinkle {
        0%, 100% { opacity: 0; transform: scale(0.5); }
        50% { opacity: 0.7; transform: scale(1); }
    }
`;
document.head.appendChild(starStyle);
createStars();

// ===== Floating Hearts Background =====
const particlesContainer = document.getElementById('particles-js');
const heartEmojis = ['🎂', '🎉', '🎊', '🎁', '✨', '💫', '🌟', '🎈', '⭐'];

function createHeart() {
    const heart = document.createElement('div');
    const emoji = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.textContent = emoji;

    const startX = Math.random() * 100;
    const duration = Math.random() * 5 + 7;
    const size = Math.random() * 16 + 12;
    const drift = (Math.random() - 0.5) * 120;
    const wobble = Math.random() * 30 + 10;

    Object.assign(heart.style, {
        position: 'absolute',
        left: startX + 'vw',
        bottom: '-40px',
        fontSize: size + 'px',
        opacity: '0',
        pointerEvents: 'none',
        zIndex: '1',
        animation: `floatParticle ${duration}s ease-out forwards`,
        '--drift': drift + 'px',
        '--wobble': wobble + 'px'
    });

    particlesContainer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
}

// Inject particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(0) translateX(0) rotate(0deg) scale(0);
            opacity: 0;
        }
        8% {
            opacity: 0.5;
            transform: translateY(-8vh) translateX(calc(var(--wobble) * -0.5)) rotate(20deg) scale(1);
        }
        25% {
            transform: translateY(-25vh) translateX(var(--wobble)) rotate(90deg) scale(0.95);
        }
        50% {
            opacity: 0.3;
            transform: translateY(-50vh) translateX(calc(var(--drift) * 0.5)) rotate(180deg) scale(0.8);
        }
        100% {
            transform: translateY(-110vh) translateX(var(--drift)) rotate(360deg) scale(0.4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Create hearts with varying frequency
setInterval(createHeart, 600);

// ===== Love Counter Animation =====
function animateCounter() {
    const counterEl = document.querySelector('.counter-num');
    if (!counterEl) return;

    const target = parseInt(counterEl.getAttribute('data-target')) || 365;
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(eased * target);

        counterEl.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

// Counter observer
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const loveCounter = document.getElementById('loveCounter');
if (loveCounter) {
    counterObserver.observe(loveCounter);
}

// ===== Surprise Button =====
const surpriseBtn = document.getElementById('surpriseBtn');
let isAnimating = false;

surpriseBtn.addEventListener('click', function () {
    if (isAnimating) return;
    isAnimating = true;

    // Ripple effect on button
    const ripple = document.createElement('span');
    Object.assign(ripple.style, {
        position: 'absolute',
        inset: '0',
        borderRadius: '60px',
        background: 'rgba(255,255,255,0.3)',
        transform: 'scale(0)',
        animation: 'rippleOut 0.6s ease-out forwards',
        pointerEvents: 'none'
    });
    surpriseBtn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    // Emit burst of particles from button
    const btnRect = surpriseBtn.getBoundingClientRect();
    const centerX = btnRect.left + btnRect.width / 2;
    const centerY = btnRect.top + btnRect.height / 2;

    const confettiEmojis = ['🎉', '🎂', '✨', '🎁', '🎈', '🌟', '🎊', '🥳', '⭐', '🎀'];

    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];

            const angle = (Math.random() * Math.PI * 2);
            const velocity = Math.random() * 350 + 150;
            const targetX = Math.cos(angle) * velocity;
            const targetY = Math.sin(angle) * velocity - 250;
            const rotation = Math.random() * 720 - 360;
            const size = Math.random() * 20 + 14;
            const duration = Math.random() * 1.5 + 1;

            Object.assign(confetti.style, {
                position: 'fixed',
                left: centerX + 'px',
                top: centerY + 'px',
                fontSize: size + 'px',
                zIndex: '10000',
                pointerEvents: 'none',
                transition: `all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
                opacity: '1',
                filter: 'drop-shadow(0 0 5px rgba(232, 67, 147, 0.3))'
            });

            document.body.appendChild(confetti);

            requestAnimationFrame(() => {
                confetti.style.transform = `translate(${targetX}px, ${targetY}px) rotate(${rotation}deg) scale(0.2)`;
                confetti.style.opacity = '0';
            });

            setTimeout(() => confetti.remove(), (duration + 0.5) * 1000);
        }, i * 25);
    }

    // Show sweet message with custom modal
    setTimeout(() => {
        showLoveModal();
        isAnimating = false;
    }, 800);
});

// Inject ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleOut {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(2); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// ===== Custom Love Modal =====
function showLoveModal() {
    const overlay = document.createElement('div');
    Object.assign(overlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        background: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(12px)',
        zIndex: '10001',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: '0',
        transition: 'opacity 0.5s ease'
    });

    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="font-size: 4.5rem; margin-bottom: 1.2rem; animation: heartbeat 1.5s ease-in-out infinite; filter: drop-shadow(0 0 20px rgba(232, 67, 147, 0.4));">🎂🎉</div>
        <h3 style="font-size: 2rem; margin-bottom: 0.6rem; background: linear-gradient(135deg, #fff, #f8a5c2, #fd79a8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">ສຸກສັນວັນເກີດ!</h3>
        <p style="color: rgba(255,255,255,0.6); margin-bottom: 0.5rem; font-size: 1.15rem; line-height: 1.8;">🎁 ນີ້ຄືຂອງຂວັນຈາກໃຈ ✨</p>
        <p style="color: rgba(255,255,255,0.35); font-size: 0.85rem; margin-bottom: 1.8rem;">ຂໍໃຫ້ມີຄວາມສຸກຫຼາຍໆເດີ້ 🥳</p>
        <button id="closeModal" style="background: linear-gradient(135deg, #e84393, #fd79a8); color: white; border: none; padding: 0.9rem 2.2rem; border-radius: 50px; font-size: 1rem; cursor: pointer; font-family: 'Noto Sans Lao Looped', sans-serif; font-weight: 600; box-shadow: 0 8px 25px rgba(232, 67, 147, 0.35); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); letter-spacing: 0.02em;">🎉 ປິດ</button>
    `;

    Object.assign(modal.style, {
        background: 'linear-gradient(135deg, rgba(30, 10, 45, 0.95), rgba(20, 5, 35, 0.95))',
        backdropFilter: 'blur(24px)',
        borderRadius: '28px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '3.5rem',
        textAlign: 'center',
        maxWidth: '420px',
        width: '90%',
        transform: 'scale(0.7) translateY(30px)',
        transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        boxShadow: '0 25px 80px rgba(232, 67, 147, 0.25), 0 0 100px rgba(108, 92, 231, 0.1)'
    });

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Animate in
    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        modal.style.transform = 'scale(1) translateY(0)';
    });

    // Close modal
    const closeBtn = document.getElementById('closeModal');
    const close = () => {
        overlay.style.opacity = '0';
        modal.style.transform = 'scale(0.8) translateY(20px)';
        setTimeout(() => overlay.remove(), 500);
    };

    closeBtn.addEventListener('click', close);
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.08) translateY(-2px)';
        closeBtn.style.boxShadow = '0 12px 35px rgba(232, 67, 147, 0.5)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
        closeBtn.style.boxShadow = '0 8px 25px rgba(232, 67, 147, 0.35)';
    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
}

// ===== Smooth scroll for nav dots =====
navDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(dot.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== Parallax effect on hero =====
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            const scrolled = window.scrollY;
            const hero = document.querySelector('.hero-content');
            if (hero && scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ===== Card Tilt Effect =====
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;

        card.style.transform = `translateY(-14px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) perspective(800px) rotateX(0) rotateY(0)';
    });
});
