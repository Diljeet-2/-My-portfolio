// ===== TYPING ANIMATION =====
const typingTextElement = document.getElementById("typing-text");
const roles = [
    "Future Data Scientist",
    "Machine Learning Enthusiast",
    "AI Explorer",
    "Data Analytics Learner"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingTextElement) return;

    const currentWord = roles[wordIndex];

    if (isDeleting) {
        typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 70 : 120;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000; // Hold at the end of the word
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % roles.length;
        typeSpeed = 400; // Delay before typing next word
    }

    setTimeout(typeEffect, typeSpeed);
}

// ===== MOBILE NAV MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navLinkElements = document.querySelectorAll(".nav-link");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", (e) => {
        e.stopPropagation();
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    navLinkElements.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
        if (navLinks.classList.contains("active") && !navLinks.contains(e.target) && e.target !== hamburger) {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        }
    });
}

// ===== ACTIVE NAVIGATION LINK HIGHLIGHT ON SCROLL =====
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute("id");
        }
    });

    navLinkElements.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });

    // Navbar style on scroll
    const navbar = document.getElementById("navbar");
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    // Back to top visibility
    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    }
});

// ===== BACK TO TOP CLICK =====
const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Show success visual feedback
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.style.pointerEvents = "none";
        submitBtn.style.opacity = "0.7";

        setTimeout(() => {
            alert("Thank you! Your message has been received (Demo mode). Connect with me on LinkedIn or via Email for direct communications!");
            contactForm.reset();
            submitBtn.innerHTML = originalContent;
            submitBtn.style.pointerEvents = "auto";
            submitBtn.style.opacity = "1";
        }, 1500);
    });
}

// ===== STATS COUNT UP ANIMATION =====
const stats = document.querySelectorAll(".stat-number");
const statsSection = document.querySelector(".hero-stats");
let animated = false;

function countUp() {
    if (!statsSection || animated) return;
    
    const rect = statsSection.getBoundingClientRect();
    const inViewport = rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight);
    
    if (inViewport) {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute("data-target"));
            let count = 0;
            const speed = 2000 / target; // complete in 2 seconds

            const updateCount = () => {
                if (count < target) {
                    count++;
                    stat.textContent = count;
                    setTimeout(updateCount, speed);
                } else {
                    stat.textContent = target;
                }
            };
            updateCount();
        });
        animated = true;
    }
}

window.addEventListener("scroll", countUp);
window.addEventListener("load", countUp);

// ===== PARTICLE CANVAS BACKGROUND =====
const canvas = document.getElementById("particle-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    
    // Set Canvas Dimensions
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener("resize", () => {
        setCanvasSize();
        initParticles();
    });

    // Particle Object
    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        // Draw individual particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        // Update particle position
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // Initialize Particles Array
    function initParticles() {
        particlesArray = [];
        const numberOfParticles = Math.min((canvas.width * canvas.height) / 15000, 60);
        
        for (let i = 0; i < numberOfParticles; i++) {
            const size = Math.random() * 2 + 1;
            const x = Math.random() * (canvas.width - size * 2) + size;
            const y = Math.random() * (canvas.height - size * 2) + size;
            
            // Random direction values
            const directionX = (Math.random() - 0.5) * 0.4;
            const directionY = (Math.random() - 0.5) * 0.4;
            
            // Slate blue / cyan particle tones
            const color = Math.random() > 0.5 ? "rgba(56, 189, 248, 0.25)" : "rgba(37, 99, 235, 0.2)";

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Connect Particles with Lines (Data Science/Network effect)
    function connect() {
        let opacityValue = 1;
        const maxDistance = 140;

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                const distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                    + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                if (distance < maxDistance * maxDistance) {
                    opacityValue = 1 - (distance / (maxDistance * maxDistance));
                    ctx.strokeStyle = `rgba(56, 189, 248, ${opacityValue * 0.12})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
}

// ===== SCROLL REVEAL ANIMATION =====
function scrollReveal() {
    const elements = document.querySelectorAll('.skill-category, .project-card, .cert-card, .edu-card, .experience-card, .contact-card');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        
        if (rect.top <= windowHeight - 80) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for scroll reveal elements
function initScrollReveal() {
    const elements = document.querySelectorAll('.skill-category, .project-card, .cert-card, .edu-card, .experience-card, .contact-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    // Run once immediately to show visible elements
    scrollReveal();
}

window.addEventListener('scroll', scrollReveal);

// ===== CERTIFICATE IMAGE LIGHTBOX =====
function initCertLightbox() {
    // Create lightbox overlay
    const overlay = document.createElement('div');
    overlay.id = 'cert-lightbox';
    overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(10px);
        display: none; justify-content: center; align-items: center;
        z-index: 10000; cursor: pointer; opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = `
        max-width: 90%; max-height: 85vh; border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        transform: scale(0.9); transition: transform 0.3s ease;
    `;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute; top: 20px; right: 30px;
        font-size: 2.5rem; color: #fff; cursor: pointer;
        font-weight: 300; line-height: 1;
        transition: transform 0.2s ease;
    `;
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.transform = 'scale(1.2)');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.transform = 'scale(1)');
    
    overlay.appendChild(lightboxImg);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    
    // Close on click
    overlay.addEventListener('click', () => {
        lightboxImg.style.transform = 'scale(0.9)';
        overlay.style.opacity = '0';
        setTimeout(() => { overlay.style.display = 'none'; }, 300);
    });
    
    // Open on cert image click
    document.querySelectorAll('.cert-img').forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            overlay.style.display = 'flex';
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                lightboxImg.style.transform = 'scale(1)';
            });
        });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.style.display === 'flex') {
            lightboxImg.style.transform = 'scale(0.9)';
            overlay.style.opacity = '0';
            setTimeout(() => { overlay.style.display = 'none'; }, 300);
        }
    });
}

// ===== RUN INITIALIZERS =====
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    initScrollReveal();
    initCertLightbox();
});