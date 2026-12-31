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

document.addEventListener('DOMContentLoaded', function () {
    setupContactForm();
    setupDashboardDownload();
    setupImageLightbox();
});
