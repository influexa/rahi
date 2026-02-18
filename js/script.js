// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Rahi Travel Agency website loaded

    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navUl = document.querySelector('nav ul');

    if (mobileBtn && navUl) {
        mobileBtn.addEventListener('click', () => {
            navUl.classList.toggle('active');
            mobileBtn.textContent = navUl.classList.contains('active') ? '✕' : '☰';
        });
    }

    // Scroll Reveal Animation Logic
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // WhatsApp Booking Logic
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPackage = urlParams.get('package');
    const messageTextarea = document.getElementById('message');
    const contactForm = document.querySelector('.contact-form');

    // Pre-fill message if package or consultation is selected
    const consultationType = urlParams.get('consultation');

    if (consultationType && messageTextarea) {
        messageTextarea.value = `I need a consultation regarding ${consultationType} tours.`;
    } else if (selectedPackage && messageTextarea) {
        messageTextarea.value = `I am interested in the ${selectedPackage} package. Please provide me with a quote.`;
    }



    // Real-time Phone Number Input Restriction
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            // Remove any non-numeric characters immediately
            let value = this.value.replace(/[^0-9]/g, '');
            // Limit to 10 digits
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            this.value = value;
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fnameVal = document.getElementById('fname').value.trim();
            const lnameVal = document.getElementById('lname').value.trim();
            // Phone value is already restricted by input event, but get the trimmed value just in case
            const phoneVal = document.getElementById('phone').value.trim();
            const emailVal = document.getElementById('email').value.trim();
            const messageVal = document.getElementById('message').value.trim();

            const name = fnameVal + ' ' + lnameVal;

            // Name Regex (Letters, spaces, hyphens, apostrophes)
            const nameRegex = /^[A-Za-z\s'-]+$/;

            // Basic Validation
            if (!fnameVal || !lnameVal || !phoneVal) {
                alert('Please fill in your Name and Phone Number.');
                return;
            }

            // Enhanced Name Validation
            if (!nameRegex.test(fnameVal) || fnameVal.length < 2) {
                alert('Please enter a valid First Name (letters only, at least 2 characters).');
                return;
            }
            if (!nameRegex.test(lnameVal) || lnameVal.length < 2) {
                alert('Please enter a valid Last Name (letters only, at least 2 characters).');
                return;
            }

            // Enhanced Phone Validation
            if (phoneVal.length !== 10) {
                alert('Please enter a valid phone number (exactly 10 digits).');
                return;
            }

            // Construct WhatsApp Message
            let whatsappMsg = `New Booking Inquiry %0A`;
            whatsappMsg += `Name: ${name} %0A`;
            whatsappMsg += `Phone: ${phoneVal} %0A`;
            if (emailVal) whatsappMsg += `Email: ${emailVal} %0A`;
            if (selectedPackage) whatsappMsg += `Package: ${selectedPackage} %0A`;
            if (messageVal) whatsappMsg += `Message: ${messageVal}`;

            // Redirect to WhatsApp
            // Using the number from the footer/design: 919063793840
            const phoneNumber = '+917420888680';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMsg}`;

            window.open(whatsappUrl, '_blank');
        });
    }
});
