document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Header HTML
    const headerElement = document.getElementById('header');
    if (headerElement) {
        headerElement.innerHTML = `
        <nav class="container">
            <div class="logo" id="site-logo" style="cursor: pointer;">
                <img src="assets/logo.webp" alt="Rahi Tours & Travels"
                    onerror="this.style.display='none'">
                <img src="assets/logo2.webp" alt="Rahi Tours & Travels Logo 2"
                    onerror="this.style.display='none'">
            </div>
            <button class="mobile-menu-btn">☰</button>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="domestic.html">Domestic Package</a></li>
                <li><a href="international.html">International Package</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
        `;

        // 2. Logo Click Functionality
        const logo = headerElement.querySelector('#site-logo');
        if (logo) {
            logo.addEventListener('click', () => {
                const currentPath = window.location.pathname.split('/').pop() || 'index.html';

                // If already on homepage, scroll to top
                if (currentPath === 'index.html' || currentPath === '') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    // Navigate to homepage
                    window.location.href = 'index.html';
                }
            });
        }

        // 3. Highlight Active Link
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = headerElement.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            // Check if the link href matches the current path
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // 4. Mobile Menu Logic
        const mobileBtn = headerElement.querySelector('.mobile-menu-btn');
        const navUl = headerElement.querySelector('nav ul');

        if (mobileBtn && navUl) {
            mobileBtn.addEventListener('click', () => {
                navUl.classList.toggle('active');
                mobileBtn.textContent = navUl.classList.contains('active') ? '✕' : '☰';
            });
        }
    }
});
