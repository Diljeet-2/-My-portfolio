// Three-Line Typing Effect for Hero Section
const typingText = document.getElementById('typingText');

const line1 = "Hi, I'm Diljeet Sajnani";
const line2 = "Full Stack Web Developer";
const line3 = "MERN Enthusiast";

let currentLine = 1;
let index = 0;
let isDeleting = false;

function type() {
    let fullText = '';
    if (currentLine === 1) {
        fullText = line1;
        typingText.innerHTML = fullText.substring(0, index) + '<br><span class="second-line"></span><br><span class="third-line"></span>';
    } else if (currentLine === 2) {
        fullText = line2;
        typingText.innerHTML = line1 + '<br><span class="second-line">' + fullText.substring(0, index) + '</span><br><span class="third-line"></span>';
    } else if (currentLine === 3) {
        fullText = line3;
        typingText.innerHTML = line1 + '<br><span class="second-line">' + line2 + '</span><br><span class="third-line">' + fullText.substring(0, index) + '</span>';
    }

    if (!isDeleting && index < fullText.length) {
        index++;
        setTimeout(type, 100); // Typing speed
    } else if (isDeleting && index > 0) {
        index--;
        setTimeout(type, 50); // Deleting speed
    } else if (!isDeleting && index === fullText.length) {
        if (currentLine < 3) {
            // Move to next line
            currentLine++;
            index = 0;
            setTimeout(type, 800); // Pause before next line
        } else {
            // Finished all lines → pause then start deleting from last line
            isDeleting = true;
            setTimeout(type, 2000); // Pause at full text
        }
    } else if (isDeleting && index === 0) {
        if (currentLine > 1) {
            // Move back to previous line for deleting
            currentLine--;
            index = (currentLine === 1 ? line1.length : currentLine === 2 ? line2.length : line3.length);
            setTimeout(type, 200); // Small pause
        } else {
            // Finished deleting all → restart
            isDeleting = false;
            setTimeout(type, 500);
        }
    }
}

// Start typing when page loads
window.addEventListener('load', () => {
    typingText.innerHTML = ''; // Clear initial content
    setTimeout(type, 500);
});

// Rest of your previous code (smooth scroll, form, navbar effect)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = contactForm.querySelector('input[name="name"]').value.trim();
    const email = contactForm.querySelector('input[name="email"]').value.trim();
    const message = contactForm.querySelector('textarea[name="message"]').value.trim();

    if (name && email && message) {
        alert(`Thank you, ${name}! 🎉\nYour message has been sent successfully.\nI'll get back to you soon at ${email}.`);
        contactForm.reset();
    } else {
        alert('Please fill in all fields before sending.');
    }
});

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});
const experienceItems = document.querySelectorAll('.experience-item');

function checkVisibility() {
  const triggerBottom = window.innerHeight * 0.85;

  experienceItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerBottom) {
      item.classList.add('fade-in');
    } else {
      item.classList.remove('fade-in');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);
