// Formulario de contacto (EmailJS)
const EMAIL_CONFIG = {
    SERVICE_ID: 'service_b22t0i2',
    TEMPLATE_ID: 'template_02chnxs',
    USER_ID: 'kEUTnW0CLE_tKVNb_'
};

function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const status = document.getElementById('form-status');
    const submitBtn = form.querySelector('.submit-btn');

    function showStatus(message, isSuccess) {
        status.textContent = message;
        status.className = 'form-status ' + (isSuccess ? 'success' : 'error');
    }

    const errorMessage = 'No se pudo enviar el mensaje. Escríbeme a mauro.valenzuelatobar@gmail.com.';

    if (window.emailjs) {
        emailjs.init(EMAIL_CONFIG.USER_ID);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Si un bloqueador impide cargar EmailJS, se avisa en vez de simular el envío
        if (!window.emailjs) {
            showStatus(errorMessage, false);
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        const params = Object.fromEntries(new FormData(form));

        emailjs.send(EMAIL_CONFIG.SERVICE_ID, EMAIL_CONFIG.TEMPLATE_ID, params)
            .then(function () {
                showStatus('Mensaje enviado. Gracias por contactarme.', true);
                form.reset();
            })
            .catch(function (error) {
                console.error('Error de EmailJS:', error);
                showStatus(errorMessage, false);
            })
            .finally(function () {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar mensaje';
            });
    });
}

// Descarga del archivo de Power BI (dashboard.html)
function setupDashboardDownload() {
    const downloadBtn = document.getElementById('downloadBtn');
    if (!downloadBtn) return;

    downloadBtn.addEventListener('click', function () {
        const link = document.createElement('a');
        link.href = 'assets/files/dashboard-ventas.pbix';
        link.download = 'Dashboard ventas.pbix';
        document.body.appendChild(link);
        link.click();
        link.remove();
    });
}

// Ampliar las capturas al hacer clic (dashboard.html)
function setupImageLightbox() {
    document.querySelectorAll('.dashboard-image').forEach(function (img) {
        img.style.cursor = 'pointer';

        img.addEventListener('click', function () {
            const lightbox = document.createElement('div');
            lightbox.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:1000;cursor:pointer';

            const enlarged = document.createElement('img');
            enlarged.src = img.src;
            enlarged.alt = img.alt;
            enlarged.style.cssText = 'max-width:90%;max-height:90%;object-fit:contain';

            lightbox.appendChild(enlarged);
            lightbox.addEventListener('click', function () {
                lightbox.remove();
            });
            document.body.appendChild(lightbox);
        });
    });
}

// Menú: baja al pasar la portada y sube al volver arriba
function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    const hero = document.querySelector('.hero');
    if (!navbar || !hero) return;

    function update() {
        navbar.classList.toggle('visible', window.scrollY > hero.offsetHeight * 0.5);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    // Subraya en el menú la sección que se está viendo
    const links = navbar.querySelectorAll('.nav-links a');
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            links.forEach(function (link) {
                if (link.hash === '#' + entry.target.id) {
                    link.classList.toggle('active', entry.isIntersecting);
                }
            });
        });
    }, { rootMargin: '-45% 0px -54% 0px' });

    document.querySelectorAll('.section').forEach(function (section) {
        observer.observe(section);
    });
}

// Los elementos aparecen a medida que se baja por la página
function setupReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12 });

    const groups = ['.section h2', '.project', '.more-title', '.more-projects', '.job',
        '.education > div', '.skills > div', '.contact-content > *'];

    groups.forEach(function (selector) {
        document.querySelectorAll(selector).forEach(function (el, i) {
            el.style.setProperty('--delay', (i % 2) * 0.12 + 's');
            el.classList.add('reveal');
            observer.observe(el);
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    setupNavbar();
    setupReveal();
    setupContactForm();
    setupDashboardDownload();
    setupImageLightbox();
});
