/**
 * ============================================================
 * GREENFIELD INTERNATIONAL SCHOOL - Main JavaScript
 * ============================================================
 * Handles:
 * 1. Preloader
 * 2. Sticky Header & Active Nav
 * 3. Mobile Menu
 * 4. Smooth Scrolling
 * 5. Scroll Animations (Intersection Observer)
 * 6. Animated Counters
 * 7. Gallery Filtering & Lightbox
 * 8. Testimonial Slider
 * 9. Form Validation
 * 10. Back to Top
 * 11. Hero Particles
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================================
    // 1. PRELOADER
    // ============================================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            // Remove from DOM after transition
            setTimeout(() => preloader.remove(), 500);
        }, 800);
    });

    // Fallback: Hide preloader after 3 seconds regardless
    setTimeout(function () {
        if (preloader && !preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
        }
    }, 3000);


    // ============================================================
    // 2. STICKY HEADER & ACTIVE NAV LINK
    // ============================================================
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Sticky header
        if (scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active navigation link based on scroll position
        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Back to Top visibility
        handleBackToTop(scrollY);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run once on load


    // ============================================================
    // 3. MOBILE MENU
    // ============================================================
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');

    menuToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinksContainer.classList.toggle('open');
        document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when clicking a nav link
    navLinksContainer.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (navLinksContainer.classList.contains('open') && 
            !navLinksContainer.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('open');
            document.body.style.overflow = '';
        }
    });


    // ============================================================
    // 4. SMOOTH SCROLLING
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ============================================================
    // 5. SCROLL ANIMATIONS (Intersection Observer)
    // ============================================================
    const animatedElements = document.querySelectorAll('[data-animate]');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(function () {
                        entry.target.classList.add('visible');
                    }, parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }


    // ============================================================
    // 6. ANIMATED COUNTERS
    // ============================================================
    const counters = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function animateCounters() {
        if (countersStarted) return;

        counters.forEach(function (counter) {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // ~60fps
            let current = 0;

            function updateCounter() {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            updateCounter();
        });

        countersStarted = true;
    }

    // Observe the stats section
    const statsSection = document.getElementById('stats');
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }


    // ============================================================
    // 7. GALLERY FILTERING & LIGHTBOX
    // ============================================================
    
    // Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');

            // Filter gallery items with animation
            galleryItems.forEach(function (item) {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    let currentLightboxIndex = 0;
    let visibleGalleryItems = [];

    function getVisibleItems() {
        return Array.from(galleryItems).filter(function (item) {
            return !item.classList.contains('hidden');
        });
    }

    function openLightbox(index) {
        visibleGalleryItems = getVisibleItems();
        currentLightboxIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxImage() {
        const item = visibleGalleryItems[currentLightboxIndex];
        if (item) {
            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-overlay span');
            // Use higher resolution for lightbox
            lightboxImage.src = img.src.replace('w=600', 'w=1200');
            lightboxCaption.textContent = caption ? caption.textContent : '';
        }
    }

    function navigateLightbox(direction) {
        currentLightboxIndex += direction;
        if (currentLightboxIndex < 0) currentLightboxIndex = visibleGalleryItems.length - 1;
        if (currentLightboxIndex >= visibleGalleryItems.length) currentLightboxIndex = 0;
        updateLightboxImage();
    }

    // Gallery item click
    galleryItems.forEach(function (item) {
        item.addEventListener('click', function () {
            const visible = getVisibleItems();
            const index = visible.indexOf(this);
            openLightbox(index);
        });
    });

    // Lightbox controls
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { navigateLightbox(-1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { navigateLightbox(1); });

    // Close lightbox on backdrop click
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });


    // ============================================================
    // 8. TESTIMONIAL SLIDER
    // ============================================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentTestimonial = 0;
    let autoSlideInterval;

    function showTestimonial(index) {
        // Handle index bounds
        if (index < 0) index = testimonialCards.length - 1;
        if (index >= testimonialCards.length) index = 0;
        currentTestimonial = index;

        // Update cards
        testimonialCards.forEach(function (card) { card.classList.remove('active'); });
        testimonialCards[currentTestimonial].classList.add('active');

        // Update dots
        dots.forEach(function (dot) { dot.classList.remove('active'); });
        if (dots[currentTestimonial]) dots[currentTestimonial].classList.add('active');
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            showTestimonial(currentTestimonial - 1);
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            showTestimonial(currentTestimonial + 1);
            resetAutoSlide();
        });
    }

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            showTestimonial(parseInt(this.getAttribute('data-index')));
            resetAutoSlide();
        });
    });

    // Auto-slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(function () {
            showTestimonial(currentTestimonial + 1);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    if (testimonialCards.length > 0) startAutoSlide();


    // ============================================================
    // 9. FORM VALIDATION
    // ============================================================
    const enquiryForm = document.getElementById('enquiryForm');
    const formSuccess = document.getElementById('formSuccess');

    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });

        // Real-time validation on blur
        const formInputs = enquiryForm.querySelectorAll('input[required], select[required]');
        formInputs.forEach(function (input) {
            input.addEventListener('blur', function () {
                validateField(this);
            });
            input.addEventListener('input', function () {
                // Clear error on input
                this.classList.remove('error');
                const errorEl = document.getElementById(this.id + 'Error');
                if (errorEl) errorEl.textContent = '';
            });
        });
    }

    function validateForm() {
        let isValid = true;

        // Parent Name
        const parentName = document.getElementById('parentName');
        if (!parentName.value.trim()) {
            showError('parentName', 'Please enter your name');
            isValid = false;
        } else if (parentName.value.trim().length < 2) {
            showError('parentName', 'Name must be at least 2 characters');
            isValid = false;
        }

        // Student Name
        const studentName = document.getElementById('studentName');
        if (!studentName.value.trim()) {
            showError('studentName', 'Please enter student\'s name');
            isValid = false;
        }

        // Email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError('email', 'Please enter your email');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError('email', 'Please enter a valid email');
            isValid = false;
        }

        // Phone
        const phone = document.getElementById('phone');
        const phoneRegex = /^[\+]?[\d\s\-]{8,15}$/;
        if (!phone.value.trim()) {
            showError('phone', 'Please enter your phone number');
            isValid = false;
        } else if (!phoneRegex.test(phone.value.trim())) {
            showError('phone', 'Please enter a valid phone number');
            isValid = false;
        }

        // Class
        const classApplied = document.getElementById('classApplied');
        if (!classApplied.value) {
            showError('classApplied', 'Please select a class');
            isValid = false;
        }

        return isValid;
    }

    function validateField(field) {
        const value = field.value.trim();
        const id = field.id;

        switch (id) {
            case 'parentName':
            case 'studentName':
                if (!value) showError(id, 'This field is required');
                break;
            case 'email':
                if (!value) showError(id, 'Email is required');
                else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) showError(id, 'Invalid email format');
                break;
            case 'phone':
                if (!value) showError(id, 'Phone number is required');
                else if (!/^[\+]?[\d\s\-]{8,15}$/.test(value)) showError(id, 'Invalid phone number');
                break;
            case 'classApplied':
                if (!value) showError(id, 'Please select a class');
                break;
        }
    }

    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorEl = document.getElementById(fieldId + 'Error');
        if (field) field.classList.add('error');
        if (errorEl) errorEl.textContent = message;
    }

    function submitForm() {
        const submitBtn = enquiryForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(function () {
            enquiryForm.style.display = 'none';
            formSuccess.style.display = 'block';
            formSuccess.style.animation = 'fadeIn 0.5s ease';

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }

    // Reset Form (global function for the success button)
    window.resetForm = function () {
        enquiryForm.reset();
        enquiryForm.style.display = 'block';
        formSuccess.style.display = 'none';
        
        // Clear all errors
        enquiryForm.querySelectorAll('.error').forEach(function (el) {
            el.classList.remove('error');
        });
        enquiryForm.querySelectorAll('.error-msg').forEach(function (el) {
            el.textContent = '';
        });
    };


    // ============================================================
    // 10. BACK TO TOP
    // ============================================================
    function handleBackToTop(scrollY) {
        if (scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ============================================================
    // 11. HERO PARTICLES
    // ============================================================
    const particlesContainer = document.getElementById('heroParticles');

    function createParticles() {
        if (!particlesContainer) return;
        
        const particleCount = window.innerWidth < 768 ? 8 : 15;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 8 + 3;
            const left = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 15 + 10;

            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = left + '%';
            particle.style.animationDelay = delay + 's';
            particle.style.animationDuration = duration + 's';

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // ============================================================
    // 12. TOUCH SWIPE FOR TESTIMONIALS (Mobile)
    // ============================================================
    const slider = document.querySelector('.testimonials-slider');
    let touchStartX = 0;
    let touchEndX = 0;

    if (slider) {
        slider.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeDistance = touchStartX - touchEndX;
        if (Math.abs(swipeDistance) < 50) return; // Minimum swipe distance

        if (swipeDistance > 0) {
            // Swiped left → next
            showTestimonial(currentTestimonial + 1);
        } else {
            // Swiped right → previous
            showTestimonial(currentTestimonial - 1);
        }
        resetAutoSlide();
    }

}); // End DOMContentLoaded
