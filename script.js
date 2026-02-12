document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    // Smooth Scrolling for Navbar Links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Calculate offset for fixed header
                const headerOffset = 100; // Adjust this value based on your fixed header's height
                const elementPosition = targetSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close nav menu on mobile after clicking a link
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                }
            }
        });
    });

    // Mobile Navigation Toggle
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');

        // Animate links in
        nav.querySelectorAll('li').forEach((item, index) => {
            if (item.style.animation) {
                item.style.animation = '';
            } else {
                item.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });

    // Scroll-triggered Animations (Reveal Effect)
    const revealElements = document.querySelectorAll('.reveal');
    const revealItems = document.querySelectorAll('.reveal-item');

    const options = {
        root: null, // viewport
        threshold: 0.2, // 20% of element visible
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Optional: unobserve after animation
            } else {
                // Optional: remove 'active' class if element scrolls out of view
                // entry.target.classList.remove('active');
            }
        });
    }, options);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Observe project cards separately for staggered animation
    const itemObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                itemObserver.unobserve(entry.target); // Observe only once
            }
        });
    }, {
        root: null,
        threshold: 0.1
    });

    revealItems.forEach(item => {
        itemObserver.observe(item);
    });
});
