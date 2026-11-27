document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       CUSTOM CURSOR
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');
    
    // Check if device supports hover (desktop) to prevent bugs on touch screens
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Subtle offset to match center alignment
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });

        // Add grow class on hover elements
        const hoverElements = document.querySelectorAll('a, button, .toggler-menu, .project-card, .service-card, .skill-tag, .form-group input, .form-group textarea');
        hoverElements.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                cursor.classList.add('link-grow');
            });
            elem.addEventListener('mouseleave', () => {
                cursor.classList.remove('link-grow');
            });
        });
    } else {
        // Hide custom cursor on mobile/touch screens
        if (cursor) cursor.style.display = 'none';
        if (cursorDot) cursorDot.style.display = 'none';
    }

    /* ==========================================================================
       HEADER SCROLL EFFECT
       ========================================================================== */
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       SIDEBAR MENU DRAWER
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const sideMenu = document.getElementById('sideMenu');
    const menuBackdrop = document.getElementById('menuBackdrop');
    const menuLinks = document.querySelectorAll('.menu-link');

    function openMenu() {
        menuToggle.classList.add('active');
        sideMenu.classList.add('open');
        menuBackdrop.classList.add('show');
        document.body.style.overflow = 'hidden'; // Stop scrolling when open
    }

    function closeMenu() {
        menuToggle.classList.remove('active');
        sideMenu.classList.remove('open');
        menuBackdrop.classList.remove('show');
        document.body.style.overflow = ''; // Resume scrolling
    }

    menuToggle.addEventListener('click', () => {
        if (sideMenu.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    menuBackdrop.addEventListener('click', closeMenu);

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    /* ==========================================================================
       DYNAMIC TYPEWRITER EFFECT
       ========================================================================== */
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = ["Web Developer", "B.Tech AI & DS Student", "Figma Designer", "Problem Solver"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            typedTextSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if(!typedTextSpan.classList.contains("typing")) typedTextSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            typedTextSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typing on load
    if (textArray.length) setTimeout(type, 1000);

    /* ==========================================================================
       SCROLLSPY (ACTIVE LINK ON SCROLL)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150; // offset to trigger active state earlier
            const sectionId = current.getAttribute('id');
            const activeLink = document.querySelector(`.menu-links a[href*=${sectionId}]`);
            
            if (activeLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    menuLinks.forEach(link => link.classList.remove('active'));
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', scrollSpy);

    /* ==========================================================================
       CONTACT FORM SUBMIT HANDLER (MOCK SUCCESS)
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;
            
            // Set sending status
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            formStatus.className = 'form-message';
            formStatus.textContent = '';

            // Simulate form submission delay
            setTimeout(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                
                // Show success status
                formStatus.className = 'form-message success';
                formStatus.innerHTML = '<i class="fa-regular fa-circle-check"></i> Thank you! Your message has been sent successfully.';
                
                // Reset form fields
                contactForm.reset();
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            }, 1200);
        });
    }
});
