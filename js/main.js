/**
 * Varsha Ravi - Professional Portfolio JavaScript Logic
 * Contains dynamic typewriter effect, navigation scroll styling, progress tracking,
 * mobile overlay menu, project filtering, scroll-reveal animation, and contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. SCROLL ACTIONS (Header Styling & Progress Indicator)
    // ==========================================================================
    const header = document.getElementById('site-header');
    const scrollProgress = document.getElementById('scroll-progress-bar');
    
    const handleScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Header shadow/shrink effect
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scroll progress indicator width
        if (docHeight > 0) {
            const pct = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${pct}%`;
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially in case of page reload/mid-scroll

    // ==========================================================================
    // 2. MOBILE DRAWER NAVIGATION
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileClose = document.getElementById('mobile-menu-close');
    const menuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    const openMobileMenu = () => {
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };
    
    const closeMobileMenu = () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Resume background scrolling
    };
    
    mobileToggle.addEventListener('click', openMobileMenu);
    mobileClose.addEventListener('click', closeMobileMenu);
    menuOverlay.addEventListener('click', (e) => {
        // Close menu only if clicking the background overlay itself
        if (e.target === menuOverlay) {
            closeMobileMenu();
        }
    });
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ==========================================================================
    // 3. TYPEWRITER EFFECT (Hero Subtitle)
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter-text');
    const titles = [
        "Data Scientist",
        "Machine Learning Engineer",
        "Full-Stack Web Developer",
        "Creative Art Coordinator",
        "Discipline-oriented NCC Cadet"
    ];
    
    let titleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 100; // Time in ms per character
    
    const runTypewriter = () => {
        const currentTitle = titles[titleIdx];
        
        if (isDeleting) {
            // Remove character
            typewriterElement.textContent = currentTitle.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add character
            typewriterElement.textContent = currentTitle.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 100; // Normal typing speed
        }
        
        // Handle word completions and deleting stages
        if (!isDeleting && charIdx === currentTitle.length) {
            // Full title is typed. Pause before deleting
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIdx === 0) {
            // Full title deleted. Move to next title
            isDeleting = false;
            titleIdx = (titleIdx + 1) % titles.length;
            typingSpeed = 4000; // Short pause before starting next word
        }
        
        setTimeout(runTypewriter, typingSpeed);
    };
    
    // Start the typewriter loop
    if (typewriterElement) {
        setTimeout(runTypewriter, 1000);
    }

    // ==========================================================================
    // 4. PROJECT GRID CATEGORY FILTERING
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 1. Manage active button styling
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const selectedCategory = btn.getAttribute('data-filter');
            
            // 2. Hide / Show project cards based on categories
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.classList.remove('fade-out');
                } else {
                    card.classList.add('fade-out');
                }
            });
        });
    });

    // ==========================================================================
    // 5. SCROLL REVEAL ANIMATIONS (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal only once for cleaner flow
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset bottom threshold
    });
    
    revealElements.forEach(elem => {
        revealObserver.observe(elem);
    });

    // ==========================================================================
    // 6. ACTIVE NAVIGATION LINK ON SCROLL (Section Highlighting)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobLinks = document.querySelectorAll('.mobile-link');
    
    const highlightNavSection = () => {
        const scrollPosition = window.scrollY + 120; // Offset navbar height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Highlight desktop links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
                
                // Highlight mobile links in case drawer is open
                mobLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', highlightNavSection);

    // ==========================================================================
    // 7. CONTACT FORM VALIDATION & FEEDBACK
    // ==========================================================================
    const contactForm = document.getElementById('contact-me-form');
    const formAlert = document.getElementById('form-status-alert');
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const validateField = (inputEl, errorEl, condition) => {
        const group = inputEl.closest('.form-group');
        if (condition) {
            group.classList.remove('error');
            return true;
        } else {
            group.classList.add('error');
            return false;
        }
    };
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameField = document.getElementById('form-name');
            const emailField = document.getElementById('form-email');
            const subjectField = document.getElementById('form-subject');
            const messageField = document.getElementById('form-message');
            
            // Individual field validations
            const isNameValid = validateField(
                nameField, 
                document.getElementById('name-error'), 
                nameField.value.trim() !== ''
            );
            
            const isEmailValid = validateField(
                emailField, 
                document.getElementById('email-error'), 
                emailRegex.test(emailField.value.trim())
            );
            
            const isMessageValid = validateField(
                messageField, 
                document.getElementById('message-error'), 
                messageField.value.trim() !== ''
            );
            
            // Check overall validity
            if (isNameValid && isEmailValid && isMessageValid) {
                // Mock form submission response
                formAlert.className = 'form-alert success';
                formAlert.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${nameField.value.trim()}</strong>! Your message was sent. Varsha will connect with you soon.`;
                
                // Clear all input elements
                contactForm.reset();
                
                // Automatically hide alert after 7 seconds
                setTimeout(() => {
                    formAlert.style.display = 'none';
                }, 7000);
            } else {
                formAlert.className = 'form-alert error';
                formAlert.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Please fix the highlighted errors above and try again.`;
                formAlert.style.display = 'block';
            }
        });
        
        // Add live typing input validation triggers to remove error states on correction
        const nameField = document.getElementById('form-name');
        const emailField = document.getElementById('form-email');
        const messageField = document.getElementById('form-message');
        
        nameField.addEventListener('input', () => {
            if (nameField.value.trim() !== '') {
                nameField.closest('.form-group').classList.remove('error');
            }
        });
        
        emailField.addEventListener('input', () => {
            if (emailRegex.test(emailField.value.trim())) {
                emailField.closest('.form-group').classList.remove('error');
            }
        });
        
        messageField.addEventListener('input', () => {
            if (messageField.value.trim() !== '') {
                messageField.closest('.form-group').classList.remove('error');
            }
        });
    }
});
