document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Header HTML
    const headerElement = document.getElementById('header');
    if (headerElement) {
        // Check if we're in development (localhost or file://)
        const isDevelopment = window.location.hostname === 'localhost' || 
                            window.location.hostname === '127.0.0.1' || 
                            window.location.protocol === 'file:';
        
        const homeUrl = isDevelopment ? 'index.html' : '/';
        const domesticUrl = isDevelopment ? 'domestic.html' : '/domestic';
        const internationalUrl = isDevelopment ? 'international.html' : '/international';
        const contactUrl = isDevelopment ? 'contact.html' : '/contact';
        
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
                <li><a href="${homeUrl}">Home</a></li>
                <li><a href="${domesticUrl}">Domestic Package</a></li>
                <li><a href="${internationalUrl}">International Package</a></li>
                <li><a href="${contactUrl}">Contact</a></li>
            </ul>
        </nav>
        `;

        // 2. Logo Click Functionality
        const logo = headerElement.querySelector('#site-logo');
        if (logo) {
            logo.addEventListener('click', () => {
                const currentPath = window.location.pathname.split('/').pop() || 'index.html';

                // If already on homepage, scroll to top
                if (currentPath === 'index.html' || currentPath === '' || currentPath === '/') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    // Navigate to homepage
                    window.location.href = homeUrl;
                }
            });
        }

        // 3. Highlight Active Link
        const currentPath = window.location.pathname;
        const currentFile = currentPath.split('/').pop() || 'index.html';
        const navLinks = headerElement.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            let isActive = false;
            
            if (isDevelopment) {
                // Development: match by filename
                isActive = linkHref === currentFile || 
                          (currentFile === 'index.html' && linkHref === 'index.html');
            } else {
                // Production: match by path
                isActive = (currentPath === '/' && linkHref === '/') ||
                          (currentPath !== '/' && linkHref === currentPath);
            }
            
            if (isActive) {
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
