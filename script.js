document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');
    const languageBtns = document.querySelectorAll('.language-switcher button');
    const searchInput = document.querySelector('.search-box input');

    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navList.classList.toggle('active');
            const isExpanded = navList.classList.contains('active');
            mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
            const svg = mobileMenuBtn.querySelector('svg');
            if (isExpanded) {
                svg.innerHTML = '<path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
            } else {
                svg.innerHTML = '<path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
            }
        });
    }

    document.querySelectorAll('.nav-list > li').forEach(function(li) {
        if (li.querySelector('.submenu')) {
            li.classList.add('has-submenu');
            const link = li.querySelector('a');
            if (window.innerWidth <= 768) {
                link.addEventListener('click', function(e) {
                    const submenu = li.querySelector('.submenu');
                    if (submenu) {
                        e.preventDefault();
                        submenu.classList.toggle('active');
                    }
                });
            }
        }
    });

    languageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            languageBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const appointmentForm = document.querySelector('.appointment-form');
    if (appointmentForm) {
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success-message';
        successMessage.innerHTML = '<h3>Appointment Request Submitted!</h3><p>We have received your request and will contact you shortly to confirm your appointment.</p>';
        appointmentForm.parentNode.insertBefore(successMessage, appointmentForm);

        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;
            const fields = ['department', 'appointment-date', 'patient-name', 'patient-phone', 'doctor', 'time-slot'];

            fields.forEach(function(fieldId) {
                const field = document.getElementById(fieldId);
                const formGroup = field.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.remove('error', 'success');
                    const existingError = formGroup.querySelector('.error-message');
                    if (existingError) existingError.remove();

                    if (!field.value.trim()) {
                        formGroup.classList.add('error');
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'This field is required';
                        formGroup.appendChild(errorMsg);
                        isValid = false;
                    } else {
                        formGroup.classList.add('success');
                    }
                }
            });

            if (!isValid) {
                return;
            }

            const department = document.getElementById('department').value;
            const date = document.getElementById('appointment-date').value;
            const name = document.getElementById('patient-name').value;
            const phone = document.getElementById('patient-phone').value;
            const doctor = document.getElementById('doctor').value;
            const timeSlot = document.getElementById('time-slot').value;

            successMessage.classList.add('show');
            appointmentForm.reset();
            document.querySelectorAll('.form-group').forEach(function(g) {
                g.classList.remove('success');
            });

            setTimeout(function() {
                successMessage.classList.remove('show');
            }, 8000);
        });

        document.querySelectorAll('.appointment-form input, .appointment-form select, .appointment-form textarea').forEach(function(input) {
            input.addEventListener('blur', function() {
                const formGroup = this.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.remove('error', 'success');
                    const existingError = formGroup.querySelector('.error-message');
                    if (existingError) existingError.remove();

                    if (this.hasAttribute('required') && !this.value.trim()) {
                        formGroup.classList.add('error');
                        const errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'This field is required';
                        formGroup.appendChild(errorMsg);
                    } else if (this.value.trim()) {
                        formGroup.classList.add('success');
                    }
                }
            });
        });
    }

    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you soon.');
            this.reset();
        });
    }

    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(10, 61, 98, 0.15)';
        } else {
            header.style.boxShadow = 'var(--shadow)';
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});