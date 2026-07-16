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

    // Form submit avec WhatsApp
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        // Récupération des valeurs du formulaire
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const serviceSelect = document.getElementById('service');
        const service = serviceSelect.options[serviceSelect.selectedIndex].text;
        const message = document.getElementById('message').value;

        // Construction du message WhatsApp
        let whatsappMessage = `*Nouvelle demande de livraison !* 📦\n\n`;
        whatsappMessage += `*Nom :* ${name}\n`;
        whatsappMessage += `*Téléphone :* ${phone}\n`;
        whatsappMessage += `*Service :* ${service}\n`;
        
        if (message.trim() !== '') {
            whatsappMessage += `*Détails additionnels :* ${message}\n`;
        }
        
        // Encodage de l'URL avec votre numéro
        const whatsappUrl = `https://wa.me/221775065775?text=${encodeURIComponent(whatsappMessage)}`;

        // État de chargement visuel
        submitBtn.innerText = 'Redirection WhatsApp...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        // Petit délai pour l'expérience utilisateur
        setTimeout(() => {
            // Remet le bouton à son état normal
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            
            // Ouvre WhatsApp dans un nouvel onglet (ou l'application mobile)
            window.open(whatsappUrl, '_blank');
            
            // Ferme notre modal
            closeModal();
            contactForm.reset();
            
            // Affiche la popup de succès SweetAlert2
            Swal.fire({
                title: 'Redirection en cours !',
                text: 'Votre application WhatsApp va s\'ouvrir avec les informations de votre course.',
                icon: 'success',
                confirmButtonColor: '#ff6b00', // Couleur de la marque
                confirmButtonText: 'Parfait !'
            });
            
        }, 800);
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
