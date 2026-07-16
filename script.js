document.addEventListener('DOMContentLoaded', () => {
    // Initialisation de la librairie d'animation AOS
    AOS.init({
        duration: 800, // Durée de l'animation en ms
        once: true,    // L'animation ne se joue qu'une seule fois en descendant
        offset: 100    // Déclenche l'animation un peu avant que l'élément soit visible
    });

    // Header scroll effect
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Modal Logic
    const modal = document.getElementById('contact-modal');
    const contactBtns = document.querySelectorAll('#contact-btn, .cta-btn, .contact-offer');
    const closeBtn = document.querySelector('.close-modal');
    const serviceSelect = document.getElementById('service');
    
    // Open modal
    contactBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
            
            // Auto-select service based on button clicked
            if (btn.innerText.includes('Standard')) {
                serviceSelect.value = 'standard';
            } else if (btn.innerText.includes('Express')) {
                serviceSelect.value = 'express';
            } else if (btn.innerText.includes('devis')) {
                serviceSelect.value = 'business';
            }
        });
    });

    // Close modal function
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Form submit avec SweetAlert2
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        // État de chargement
        submitBtn.innerText = 'Envoi en cours...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        // Simulation d'un appel réseau (ex: vers un backend)
        setTimeout(() => {
            // Remet le bouton à son état normal
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            
            // Ferme notre modal
            closeModal();
            contactForm.reset();
            
            // Affiche la popup de succès SweetAlert2
            Swal.fire({
                title: 'Demande envoyée !',
                text: 'Notre équipe vous contactera dans les plus brefs délais.',
                icon: 'success',
                confirmButtonColor: '#ff6b00', // Couleur de la marque
                confirmButtonText: 'Génial !'
            });
            
        }, 1500);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // Mobile menu toggle (simple version for now)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const contactBtn = document.getElementById('contact-btn');
    
    mobileMenuBtn.addEventListener('click', () => {
        const isDisplayed = navLinks.style.display === 'flex';
        
        if (isDisplayed) {
            navLinks.style.display = 'none';
            contactBtn.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 15px rgba(0,0,0,0.1)';
            
            contactBtn.style.display = 'inline-flex';
            contactBtn.style.marginTop = '20px';
        }
    });

    // Reset mobile menu on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.width = 'auto';
            navLinks.style.padding = '0';
            navLinks.style.boxShadow = 'none';
            contactBtn.style.display = 'inline-flex';
            contactBtn.style.marginTop = '0';
        } else {
            navLinks.style.display = 'none';
            contactBtn.style.display = 'none';
        }
    });
});
