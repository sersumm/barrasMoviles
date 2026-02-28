// =============================================
// BOSTON BARRAS MÓVILES - Main JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function () {

    // --- Initialize AOS animations ---
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 80
    });

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('mainNav');

    function handleNavbarScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // --- Active nav link on scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function highlightNavLink() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // --- Close mobile nav on link click ---
    const navCollapse = document.getElementById('navbarNav');
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, { toggle: false });

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navCollapse.classList.contains('show')) {
                bsCollapse.hide();
            }
        });
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Contact form → WhatsApp ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const email = document.getElementById('email').value.trim();
            const fecha = document.getElementById('fecha').value;
            const lugar = document.getElementById('lugar').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            let text = 'Hola! Me contacto desde la web de Boston Barras.\n\n';
            text += '*Nombre:* ' + nombre + '\n';
            text += '*Teléfono:* ' + telefono + '\n';
            text += '*Email:* ' + email + '\n';

            if (fecha) {
                text += '*Fecha del evento:* ' + fecha + '\n';
            }
            if (lugar) {
                text += '*Lugar del evento:* ' + lugar + '\n';
            }
            if (mensaje) {
                text += '*Mensaje:* ' + mensaje + '\n';
            }

            const whatsappUrl = 'https://wa.me/5492284227048?text=' + encodeURIComponent(text);
            window.open(whatsappUrl, '_blank');
        });
    }

});
