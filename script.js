/* ============================================
   PORTFOLIO - Vadicharla Vaishnavi
   JavaScript - Premium Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       TYPING ANIMATION
       ========================================== */
    const typingElement = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');
    
    const words = [
        'CSE Student',
        'Python Developer',
        'Problem Solver',
        'Tech Enthusiast',
        'Software Developer'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 1500; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 300; // Pause before next
        }

        setTimeout(typeEffect, typeSpeed);
    }

    if (typingElement) {
        typeEffect();
    }

    /* ==========================================
       NAVBAR SCROLL EFFECT
       ========================================== */
    const navbar = document.getElementById('navbar');
    const progressBar = document.getElementById('progress-bar');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Navbar background
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Progress bar
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollY / docHeight) * 100;
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }

        // Active nav link
        updateActiveNavLink();
    });

    /* ==========================================
       ACTIVE NAV LINK
       ========================================== */
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    /* ==========================================
       HAMBURGER MENU
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================
       SCROLL TO TOP BUTTON
       ========================================== */
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================
       SKILL BAR ANIMATION
       ========================================== */
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(bar => {
            const level = bar.getAttribute('data-level');
            const rect = bar.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 50;

            if (isVisible && bar.style.width === '0px' || bar.style.width === '') {
                setTimeout(() => {
                    bar.style.width = level;
                }, 300);
            }
        });
    }

    // Run on scroll
    window.addEventListener('scroll', animateSkillBars);
    // Run on load
    setTimeout(animateSkillBars, 500);

    /* ==========================================
       SCROLL REVEAL ANIMATIONS (AOS-like)
       ========================================== */
    function revealOnScroll() {
        const elements = document.querySelectorAll('[data-aos]');
        
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 80;
            
            if (isVisible) {
                el.classList.add('aos-animate');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    // Initial check
    setTimeout(revealOnScroll, 100);

    /* ==========================================
       CONTACT FORM HANDLER
       ========================================== */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showFormMessage('Please fill in all required fields', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address', 'error');
                return;
            }

            // Create mailto link (for GitHub Pages, no backend)
            const mailtoLink = `mailto:vaishnavivadicharlaa@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            showFormMessage('Opening your email client...', 'success');
            
            setTimeout(() => {
                window.location.href = mailtoLink;
                contactForm.reset();
            }, 1500);
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormMessage(msg, type) {
        // Remove existing message
        const existingMsg = document.querySelector('.form-message');
        if (existingMsg) existingMsg.remove();

        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.textContent = msg;
        messageDiv.style.cssText = `
            padding: 12px 16px;
            border-radius: 8px;
            margin-top: 16px;
            font-size: 0.9rem;
            font-weight: 500;
            text-align: center;
            animation: fadeIn 0.3s ease;
            ${type === 'error' 
                ? 'background: rgba(255, 101, 132, 0.1); border: 1px solid rgba(255, 101, 132, 0.3); color: #ff6584;' 
                : 'background: rgba(74, 222, 128, 0.1); border: 1px solid rgba(74, 222, 128, 0.3); color: #4ade80;'
            }
        `;

        contactForm.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.style.opacity = '0';
            messageDiv.style.transition = 'opacity 0.3s ease';
            setTimeout(() => messageDiv.remove(), 300);
        }, 5000);
    }

    /* ==========================================
       SMOOTH SCROLL FOR NAV LINKS
       ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ==========================================
       PARALLAX EFFECT ON HERO
       ========================================== */
    window.addEventListener('mousemove', (e) => {
        const circles = document.querySelectorAll('.gradient-circle');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        circles.forEach((circle, index) => {
            const speed = 20 + (index * 10);
            const moveX = (x - 0.5) * speed;
            const moveY = (y - 0.5) * speed;
            circle.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });

    /* ==========================================
       COUNTER ANIMATION (Optional)
       ========================================== */
    // Uncomment if you add numbers/counters to your portfolio
    /*
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    */

    /* ==========================================
       KEYBOARD SHORTCUT: ESC TO CLOSE MENU
       ========================================== */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    console.log('%c Vaishnavi Vadicharla Portfolio ', 'background: #6c63ff; color: white; font-size: 1.2rem; padding: 10px 20px; border-radius: 8px; font-weight: bold;');
    console.log('%c Built with ❤️ using HTML, CSS & JavaScript ', 'color: #b0b0d0; font-size: 0.9rem;');
});


