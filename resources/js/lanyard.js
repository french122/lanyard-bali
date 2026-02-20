// Lanyard Bali - Parallax & Scroll Animations

document.addEventListener('DOMContentLoaded', function() {

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Parallax effect untuk hero background
    const heroBg = document.querySelector('.hero__bg');

    // Parallax effect untuk semua section title (collection, features, testimonials)
    const parallaxTitles = document.querySelectorAll('[data-parallax="title"]');

    // Scroll indicator smooth scroll
    const scrollIndicator = document.querySelector('.hero__scroll');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;

        // Hero parallax - background bergerak lebih lambat
        if (heroBg) {
            const parallaxSpeed = 0.5; // 50% lebih lambat dari scroll
            heroBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }

        // Section titles parallax — judul bergerak lebih lambat ke atas
        parallaxTitles.forEach(function(title) {
            const rect = title.getBoundingClientRect();
            const viewH = window.innerHeight;
            const offset = (rect.top - viewH * 0.5) * -0.12;
            title.style.transform = `translateY(${offset}px)`;
        });

        // Subtle depth parallax on section inner containers
        [
            { sel: '.about__content', speed: 0.04 },
            { sel: '.features__inner', speed: 0.035 },
            { sel: '.testimonials .container', speed: 0.04 },
        ].forEach(function(item) {
            const el = document.querySelector(item.sel);
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const viewH = window.innerHeight;
            if (rect.bottom < -200 || rect.top > viewH + 200) return;
            const offset = (rect.top - viewH * 0.5) * -item.speed;
            el.style.setProperty('--section-depth', offset + 'px');
        });

    });

    // Fade-in on scroll animation + extended reveal system
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // unobserve after first reveal to save resources
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Existing fade-in (collection cards, testimonial cards, about content)
    const fadeElements = document.querySelectorAll('.collection__card, .testimonial__card, .about__content');
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index * 0.13}s`;
        observer.observe(el);
    });

    // ── New reveal registrations ────────────────────────────────────────
    function revealEl(selector, type, delayStep) {
        document.querySelectorAll(selector).forEach(function(el, i) {
            el.classList.add('reveal', type);
            if (delayStep) el.style.transitionDelay = (i * delayStep) + 's';
            observer.observe(el);
        });
    }

    // About: icon from left, text already handled via fade-in
    revealEl('.about__icon', 'reveal-scale', 0);

    // Gallery badge
    revealEl('.gallery__badge', 'reveal-scale', 0);

    // Features: tabs bar + carousel slide in from bottom
    revealEl('.features__tabs', 'reveal-up', 0);
    revealEl('.features__carousel-wrap', 'reveal-up', 0);

    // Features slide images — staggered scale reveal
    document.querySelectorAll('.features__slide').forEach(function(el, i) {
        el.classList.add('reveal', 'reveal-scale');
        el.style.transitionDelay = (i * 0.1) + 's';
        observer.observe(el);
    });

    // Testimonials section heading already parallax; cards already fade-in
    // Footer columns
    revealEl('.footer__left', 'reveal-left', 0);
    revealEl('.footer__right', 'reveal-right', 0);
    // ───────────────────────────────────────────────────────────────────

    // Smooth scroll untuk CTA button
    const ctaButton = document.querySelector('.hero__cta');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            const collectionSection = document.querySelector('.collection');
            if (collectionSection) {
                collectionSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ─── Gallery polaroid hover depth ────────────────────────────────
    document.querySelectorAll('.gallery__polaroid').forEach(function(el) {
        el.addEventListener('mouseenter', function() {
            this.style.zIndex = '20';
        });
        el.addEventListener('mouseleave', function() {
            this.style.zIndex = '';
        });
    });
    // ─────────────────────────────────────────────────────────────────────

    // ─── Gallery polaroid parallax (each card floats at different depth) ──
    const gallerySection = document.querySelector('.gallery');
    const galleryPolaroids = document.querySelectorAll('.gallery__polaroid');
    // positive = moves down when scrolling down (appears closer)
    // negative = moves up when scrolling down (appears farther)
    const parallaxDepths = [0.10, -0.07, 0.13, -0.09, 0.08, -0.11, 0.09, -0.06];

    function updateGalleryParallax() {
        if (!gallerySection || !galleryPolaroids.length) return;
        const rect = gallerySection.getBoundingClientRect();
        const viewH = window.innerHeight;
        // Only animate while section is anywhere near the viewport
        if (rect.bottom < -300 || rect.top > viewH + 300) return;
        // centerOffset: 0 when gallery centre is at screen centre
        const centerOffset = (rect.top + rect.height / 2) - viewH / 2;
        galleryPolaroids.forEach(function(polaroid, i) {
            const depth = parallaxDepths[i % parallaxDepths.length];
            const yOffset = centerOffset * depth;
            polaroid.style.setProperty('--py', yOffset + 'px');
        });
    }

    window.addEventListener('scroll', updateGalleryParallax, { passive: true });
    updateGalleryParallax(); // run once on load
    // ─────────────────────────────────────────────────────────────────────

    // Add stagger effect to collection cards only
    const collectionCards = document.querySelectorAll('.collection__card');
    collectionCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });

    // Add stagger effect to testimonial cards
    const testimonialCards = document.querySelectorAll('.testimonial__card');
    testimonialCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Hover effect enhancement for collection cards
    collectionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ─── Features / Keunggulan carousel ────────────────────────────────────
    var featureTabs = document.querySelectorAll('.features__tab');
    var featuresTrack = document.getElementById('featuresTrack');
    var featureSlides = document.querySelectorAll('.features__slide');
    var currentFeatureIdx = 0;
    var totalSlides = featureSlides.length;

    function getBaseOffset(idx) {
        if (!featuresTrack || !featureSlides[0]) return 0;
        var wrap = featuresTrack.parentElement;
        var slideW = featureSlides[0].offsetWidth;
        var gap = 24;
        return (wrap.offsetWidth - slideW) / 2 - idx * (slideW + gap);
    }

    function positionFeaturesCarousel(idx, animate) {
        if (!featuresTrack) return;
        idx = Math.max(0, Math.min(totalSlides - 1, idx));
        if (animate !== false) {
            featuresTrack.style.transition = 'transform 0.55s cubic-bezier(0.4,0,0.2,1)';
        } else {
            featuresTrack.style.transition = 'none';
        }
        featuresTrack.style.transform = 'translateX(' + getBaseOffset(idx) + 'px)';
        featureSlides.forEach(function(s, i) { s.classList.toggle('active', i === idx); });
        featureTabs.forEach(function(t) { t.classList.toggle('active', parseInt(t.dataset.tab) === idx); });
        currentFeatureIdx = idx;
    }

    // ── Tab click ────
    featureTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            positionFeaturesCarousel(parseInt(tab.dataset.tab));
        });
    });

    // ── Click on side slide to navigate ────
    featureSlides.forEach(function(slide, i) {
        slide.addEventListener('click', function() {
            if (i !== currentFeatureIdx) positionFeaturesCarousel(i);
        });
    });

    // ── Drag / Swipe (mouse + touch) ─────────────────────────────────────
    var dragStartX = 0;
    var dragDeltaX = 0;
    var isDragging = false;
    var DRAG_THRESHOLD = 50; // px to trigger slide change

    function onDragStart(clientX) {
        dragStartX = clientX;
        dragDeltaX = 0;
        isDragging = true;
        featuresTrack.style.transition = 'none';
    }

    function onDragMove(clientX) {
        if (!isDragging) return;
        dragDeltaX = clientX - dragStartX;
        featuresTrack.style.transform =
            'translateX(' + (getBaseOffset(currentFeatureIdx) + dragDeltaX) + 'px)';
    }

    function onDragEnd() {
        if (!isDragging) return;
        isDragging = false;
        if (Math.abs(dragDeltaX) > DRAG_THRESHOLD) {
            var nextIdx = dragDeltaX < 0 ? currentFeatureIdx + 1 : currentFeatureIdx - 1;
            positionFeaturesCarousel(nextIdx);
        } else {
            // snap back
            positionFeaturesCarousel(currentFeatureIdx);
        }
    }

    // Mouse
    featuresTrack.addEventListener('mousedown', function(e) {
        onDragStart(e.clientX);
        e.preventDefault();
    });
    window.addEventListener('mousemove', function(e) {
        if (isDragging) onDragMove(e.clientX);
    });
    window.addEventListener('mouseup', function() {
        if (isDragging) onDragEnd();
    });

    // Touch
    featuresTrack.addEventListener('touchstart', function(e) {
        onDragStart(e.touches[0].clientX);
    }, { passive: true });
    featuresTrack.addEventListener('touchmove', function(e) {
        onDragMove(e.touches[0].clientX);
    }, { passive: true });
    featuresTrack.addEventListener('touchend', function() {
        onDragEnd();
    });
    // ─────────────────────────────────────────────────────────────────────

    // Init after layout settles
    window.addEventListener('load', function() { positionFeaturesCarousel(0); });
    setTimeout(function() { positionFeaturesCarousel(0); }, 50);
    window.addEventListener('resize', function() { positionFeaturesCarousel(currentFeatureIdx, false); });
    // ─────────────────────────────────────────────────────────────────────────

    console.log('Lanyard Bali scripts loaded successfully!');
});