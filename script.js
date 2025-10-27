document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Funcionalidad de Modo Oscuro (Dark Mode Toggle)
    // ----------------------------------------------------
    const body = document.body;
    const ModeToggle = document.getElementById('ModeToggle');
    const darkModeIcon = ModeToggle.querySelector('i');
    const storageKey = 'ModeEnabled';
    body.classList.toggle('dark-mode', localStorage.getItem('mode') === 'dark');

    ModeToggle.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-mode');
    });

    /**
     * Aplica la clase 'dark' al body y actualiza el icono y clases del toggle.
     * @param {boolean} isDark - True si se debe activar el modo oscuro, False para modo claro.
     */
    const applyDarkMode = (isDark) => {
        if (isDark) {
            body.classList.add('dark');
            
            // Icono: Cambia a Sol (fa-sun)
            darkModeIcon.classList.remove('fa-moon', 'text-dark');
            darkModeIcon.classList.add('fa-sun'); 
            
            // Botón: Cambia a btn-outline-light (visible en fondo oscuro)
            darkModeToggle.classList.remove('btn-outline-dark');
            darkModeToggle.classList.add('btn-outline-light');

        } else {
            body.classList.remove('dark');
            
            // Icono: Cambia a Luna (fa-moon) y añade la clase de texto oscuro (para visibilidad en light mode)
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon', 'text-dark'); 
            
            // Botón: Cambia a btn-outline-dark (visible en fondo claro)
            darkModeToggle.classList.remove('btn-outline-light');
            darkModeToggle.classList.add('btn-outline-dark');
        }
    };

    /**
     * Inicializa el modo de color basado en localStorage o prefers-color-scheme.
     */
    const initializeDarkMode = () => {
        const storedValue = localStorage.getItem(storageKey);
        let shouldBeDark = body.classList.contains('dark'); // Lee el valor inicial del HTML (dark)

        if (storedValue !== null) {
            // Persistencia del usuario: Sobrescribe el valor del HTML
            shouldBeDark = storedValue === 'true';
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // Si no hay persistencia, revisa la preferencia del sistema
            shouldBeDark = true;
        } 
        
        // Aplica el modo correcto y ajusta las clases del botón si es necesario
        applyDarkMode(shouldBeDark);
        
        // Guarda la preferencia inicial si no existía (para detener el prefers-color-scheme listener)
        if (storedValue === null) {
             localStorage.setItem(storageKey, shouldBeDark.toString());
        }
    };

    // Inicializar al cargar (esto corregirá el estado del botón si localStorage lo pide)
    initializeDarkMode();

    // Evento de click para el toggle
    darkModeToggle.addEventListener('click', () => {
        const isCurrentlyDark = body.classList.contains('dark');
        applyDarkMode(!isCurrentlyDark);
        // Persistir la elección del usuario
        localStorage.setItem(storageKey, (!isCurrentlyDark).toString());
    });

    // Escuchar cambios en la preferencia del sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        // Solo actualizar si el usuario no ha forzado una preferencia (si localStorage es nulo)
        if (localStorage.getItem(storageKey) === null) {
            applyDarkMode(e.matches);
        }
    });

    // ----------------------------------------------------
    // 2. Smooth Scroll para Navbar Links
    // ----------------------------------------------------
    document.querySelectorAll('#main-navbar .nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // ----------------------------------------------------
    // 3. Formulario de Contacto
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (contactForm.checkValidity() === false) {
            contactForm.classList.add('was-validated');
        } else {
            contactForm.classList.remove('was-validated');
            alert("¡Mensaje enviado! Gracias por contactarme. 📧");
            contactForm.reset();
        }
    });

});