// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when clicking links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Testimonials carousel
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialNav = document.getElementById('testimonialNav');
let currentTestimonial = 0;

// Create navigation dots
testimonialCards.forEach((_, index) => {
    const button = document.createElement('button');
    if (index === 0) button.classList.add('active');
    button.addEventListener('click', () => goToTestimonial(index));
    testimonialNav.appendChild(button);
});

const navButtons = testimonialNav.querySelectorAll('button');

function showTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    navButtons.forEach(btn => btn.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    navButtons[index].classList.add('active');
}

function goToTestimonial(index) {
    currentTestimonial = index;
    showTestimonial(currentTestimonial);
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

// Auto-advance testimonials
setInterval(nextTestimonial, 5000);

// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
    observer.observe(el);
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
    } else {
        backToTopBtn.classList.remove('active');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        budget: document.getElementById('budget').value,
        message: document.getElementById('message').value
    };

    // Show loading state
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    try {
        // Method 1: Using EmailJS (Recommended)
        // You need to sign up at emailjs.com and get your credentials
        // Then uncomment and configure this:
        /*
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            budget: formData.budget,
            message: formData.message,
            to_email: "mohamaher115@gmail.com"
        }).then(() => {
            showStatus('success', 'Message sent successfully! I\'ll get back to you soon.');
            contactForm.reset();
        }).catch((error) => {
            showStatus('error', 'Failed to send message. Please try again or contact me directly.');
        });
        */

        // Method 2: Using Formspree (Alternative)
        /*
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            showStatus('success', 'Message sent successfully! I\'ll get back to you soon.');
            contactForm.reset();
        } else {
            throw new Error('Failed to send');
        }
        */

        // Method 3: Mailto fallback (Current - works but opens email client)
        const subject = encodeURIComponent(`Portfolio Contact: ${formData.subject}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Phone: ${formData.phone || 'Not provided'}\n` +
            `Subject: ${formData.subject}\n` +
            `Budget: ${formData.budget || 'Not specified'}\n\n` +
            `Message:\n${formData.message}`
        );

        window.location.href = `mailto:mohamaher115@gmail.com?subject=${subject}&body=${body}`;

        showStatus('success', 'Opening your email client... Please send the pre-filled email.');

        // Reset form after a delay
        setTimeout(() => {
            contactForm.reset();
            formStatus.style.display = 'none';
        }, 3000);

    } catch (error) {
        showStatus('error', 'Failed to send message. Please try contacting me directly via email or WhatsApp.');
    } finally {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
});

function showStatus(type, message) {
    formStatus.className = `form-status ${type}`;
    formStatus.textContent = message;
    formStatus.style.display = 'block';

    // Auto hide after 5 seconds for success messages
    if (type === 'success') {
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }
}

// Form validation enhancement
const requiredInputs = contactForm.querySelectorAll('[required]');
requiredInputs.forEach(input => {
    input.addEventListener('invalid', function (e) {
        e.preventDefault();
        this.classList.add('error');
    });

    input.addEventListener('input', function () {
        if (this.validity.valid) {
            this.classList.remove('error');
        }
    });
});
