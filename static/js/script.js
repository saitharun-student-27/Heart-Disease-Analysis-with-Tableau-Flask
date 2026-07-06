document.addEventListener('DOMContentLoaded', function () {
    initPageLoader();
    initStickyNavbar();
    initSmoothScroll();
    initActiveNavHighlight();
    initScrollAnimations();
    initBackToTop();
    initCounterAnimation();
    initTableauLoader();
});

/* --------------------------------------------------------------------
   Loading animation
   -------------------------------------------------------------------- */
function initPageLoader() {
    var loader = document.getElementById('pageLoader');
    if (!loader) return;

    window.addEventListener('load', function () {
        loader.classList.add('loaded');
    });
}

/* --------------------------------------------------------------------
   Sticky navbar color change
   -------------------------------------------------------------------- */
function initStickyNavbar() {
    var navbar = document.getElementById('mainNavbar');
    if (!navbar) return;

    function toggleScrolled() {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }

    toggleScrolled();
    window.addEventListener('scroll', toggleScrolled);
}

/* --------------------------------------------------------------------
   Smooth scrolling for in-page links (accounts for fixed navbar height)
   -------------------------------------------------------------------- */
function initSmoothScroll() {
    var navbar = document.getElementById('mainNavbar');
    var links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
        link.addEventListener('click', function (event) {
            var href = link.getAttribute('href');

            if (href === '#') {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            var target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            var navbarHeight = navbar ? navbar.offsetHeight : 0;
            var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

            window.scrollTo({ top: targetPosition, behavior: 'smooth' });

            var collapse = document.getElementById('navbarMain');
            if (collapse && collapse.classList.contains('show')) {
                bootstrap.Collapse.getOrCreateInstance(collapse).hide();
            }
        });
    });
}

/* --------------------------------------------------------------------
   Active navigation highlighting
   -------------------------------------------------------------------- */
function initActiveNavHighlight() {
    var navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    var linkByTarget = new Map();
    navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        var section = href === '#' ? document.querySelector('.hero-section') : document.querySelector(href);
        if (section) linkByTarget.set(section, link);
    });

    if (!linkByTarget.size) return;

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            var link = linkByTarget.get(entry.target);
            if (!link) return;

            if (entry.isIntersecting) {
                navLinks.forEach(function (l) {
                    l.classList.remove('active');
                    l.removeAttribute('aria-current');
                });
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    linkByTarget.forEach(function (link, section) {
        observer.observe(section);
    });
}

/* --------------------------------------------------------------------
   Scroll reveal animations
   -------------------------------------------------------------------- */
function initScrollAnimations() {
    var fadeSections = document.querySelectorAll('.fade-in-section');
    if (!fadeSections.length) return;

    if (!('IntersectionObserver' in window)) {
        fadeSections.forEach(function (section) { section.classList.add('is-visible'); });
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    fadeSections.forEach(function (section) { observer.observe(section); });
}

/* --------------------------------------------------------------------
   Back to top button
   -------------------------------------------------------------------- */
function initBackToTop() {
    var button = document.getElementById('backToTop');
    if (!button) return;

    window.addEventListener('scroll', function () {
        button.classList.toggle('show', window.scrollY > 400);
    });

    button.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* --------------------------------------------------------------------
   Tableau embed loading spinner
   The legacy viz_v1.js embed has no public "ready" callback, so we watch
   for the iframe it injects and fall back to a timeout as a safety net.
   Each .tableau-frame on the page (Story, Dashboard, ...) is handled
   independently so one embed finishing doesn't affect another.
   -------------------------------------------------------------------- */
function initTableauLoader() {
    var frames = document.querySelectorAll('.tableau-frame');

    frames.forEach(function (frame) {
        var overlay = frame.querySelector('.tableau-loading');
        var container = frame.querySelector('.tableauPlaceholder');
        if (!overlay || !container) return;

        var hidden = false;
        function hideOverlay() {
            if (hidden) return;
            hidden = true;
            overlay.classList.add('hidden');
        }

        if ('MutationObserver' in window) {
            var observer = new MutationObserver(function () {
                if (container.querySelector('iframe')) {
                    hideOverlay();
                    observer.disconnect();
                }
            });
            observer.observe(container, { childList: true, subtree: true });
        }

        setTimeout(hideOverlay, 8000);
    });
}

/* --------------------------------------------------------------------
   Counter animation for statistics
   -------------------------------------------------------------------- */
function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    function animateCounter(element) {
        var raw = element.dataset.target || element.textContent;
        var target = parseInt(raw.replace(/[^0-9]/g, ''), 10);
        if (isNaN(target)) return;

        var duration = 1500;
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.floor(eased * target);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = target;
            }
        }

        requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
        counters.forEach(animateCounter);
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function (counter) {
        counter.dataset.target = counter.textContent;
        counter.textContent = '0';
        observer.observe(counter);
    });
}
