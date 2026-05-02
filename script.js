document.addEventListener('DOMContentLoaded', () => {
    // --- Loader ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 500); // Small delay to ensure everything is ready

    // --- Theme Switching ---
    const htmlEl = document.documentElement;
    const themeBtns = document.querySelectorAll('.theme-btn');
    
    // Check local storage for theme
    const savedTheme = localStorage.getItem('harshit-theme') || 'dark';
    setTheme(savedTheme);

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme-value');
            setTheme(theme);
        });
    });

    function setTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('harshit-theme', theme);
        
        // Update active button state
        themeBtns.forEach(btn => {
            if (btn.getAttribute('data-theme-value') === theme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // --- Navbar Scroll Effect & Active Links ---
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Magical Butterfly Cursor Follower ---
    const cursorFollower = document.getElementById('cursor-follower');
    if (cursorFollower) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;
        let angle = 0;
        let targetAngle = 0;
        let isMoving = false;
        let moveTimeout;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (cursorFollower.style.opacity === '0' || cursorFollower.style.opacity === '') {
                cursorFollower.style.opacity = '1';
            }
            
            isMoving = true;
            clearTimeout(moveTimeout);
            moveTimeout = setTimeout(() => { isMoving = false; }, 100);
            
            // Generate sparkle trail occasionally when moving
            if (Math.random() > 0.5) {
                createSparkle(followerX, followerY);
            }
        });

        document.addEventListener('mouseleave', () => {
            cursorFollower.style.opacity = '0';
        });

        function createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            
            // Random scatter
            const scatterX = (Math.random() * 30 - 15) + 'px';
            const scatterY = (Math.random() * 30 - 15) + 'px';
            sparkle.style.marginLeft = scatterX;
            sparkle.style.marginTop = scatterY;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000); // Remove after animation
        }

        function animateCursor() {
            const easing = 0.12; // Controls trailing lag
            const dx = mouseX - followerX;
            const dy = mouseY - followerY;
            
            followerX += dx * easing;
            followerY += dy * easing;
            
            // Update rotation angle if moving fast enough
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 1.5) {
                // +90 because butterfly default rotation points up
                targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
            }
            
            // Smoothly interpolate angle
            let angleDiff = targetAngle - angle;
            // Normalize to prevent 360 degree snap spins
            while (angleDiff > 180) angleDiff -= 360;
            while (angleDiff < -180) angleDiff += 360;
            angle += angleDiff * 0.2;
            
            // Add a floating hover bob effect when idle
            const bobbing = isMoving ? 0 : Math.sin(Date.now() / 250) * 6;
            
            cursorFollower.style.transform = `translate(${followerX}px, ${followerY + bobbing}px) rotate(${angle}deg)`;
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
    }
});
