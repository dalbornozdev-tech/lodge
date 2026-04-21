document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. Navbar Efecto Scroll y Menú Móvil
       ========================================== */
    const navbar = document.querySelector('.navbar');
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('bx-menu');
            icon.classList.add('bx-x');
        } else {
            icon.classList.remove('bx-x');
            icon.classList.add('bx-menu');
        }
    });

    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').classList.replace('bx-x', 'bx-menu');
        });
    });

    /* ==========================================
       2. Animaciones Reveal al hacer Scroll
       ========================================== */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger inicial

    /* ==========================================
       3. Filtro de Cabañas
       ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cabinCards = document.querySelectorAll('.cabin-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase activa de todos
            filterBtns.forEach(b => b.classList.remove('active'));
            // Añadir clase activa al clickeado
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            cabinCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    const categories = card.getAttribute('data-category').split(' ');
                    if (categories.includes(filterValue)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300); // Mismo tiempo que la transición CSS
                    }
                }
            });
        });
    });

    /* ==========================================
       4. Simulación de Envío de Formulario
       ========================================== */
    const form = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simular carga
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Procesando...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                
                // Mensaje de éxito
                formMessage.textContent = '¡Solicitud enviada con éxito! Nos contactaremos a la brevedad para confirmar tu reserva.';
                formMessage.classList.add('success');
                
                // Limpiar formulario
                form.reset();

                // Quitar mensaje después de 5 segundos
                setTimeout(() => {
                    formMessage.textContent = '';
                    formMessage.classList.remove('success');
                }, 5000);
            }, 1500);
        });
    }

    /* ==========================================
       5. Restricción de Fechas (Mínimo Hoy)
       ========================================== */
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');

    if(checkin && checkout) {
        const today = new Date().toISOString().split('T')[0];
        checkin.setAttribute('min', today);
        checkout.setAttribute('min', today);

        checkin.addEventListener('change', () => {
            checkout.setAttribute('min', checkin.value);
            if(checkout.value < checkin.value) {
                checkout.value = checkin.value;
            }
        });
    }
});
