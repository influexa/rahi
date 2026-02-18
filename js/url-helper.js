// URL Helper for Development vs Production
function getUrl(page) {
    const isDevelopment = window.location.hostname === 'localhost' || 
                        window.location.hostname === '127.0.0.1' || 
                        window.location.protocol === 'file:';
    
    if (isDevelopment) {
        return page === 'home' ? 'index.html' : `${page}.html`;
    } else {
        return page === 'home' ? '/' : `/${page}`;
    }
}

// Update contact links on page load
document.addEventListener('DOMContentLoaded', () => {
    // Update all contact links
    const contactLinks = document.querySelectorAll('a[href^="/contact"]');
    contactLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href.startsWith('/contact')) {
            const isDevelopment = window.location.hostname === 'localhost' || 
                                window.location.hostname === '127.0.0.1' || 
                                window.location.protocol === 'file:';
            
            if (isDevelopment) {
                // Replace /contact with contact.html but keep query parameters
                const newHref = href.replace('/contact', 'contact.html');
                link.setAttribute('href', newHref);
            }
        }
    });
    
    // Update other internal links
    const internalLinks = document.querySelectorAll('a[href^="/"][href*="?package"], a[href^="/"][href*="?consultation"]');
    internalLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isDevelopment = window.location.hostname === 'localhost' || 
                            window.location.hostname === '127.0.0.1' || 
                            window.location.protocol === 'file:';
        
        if (isDevelopment && href.startsWith('/') && !href.includes('.html')) {
            // Extract page name and parameters
            const [path, params] = href.split('?');
            const pageName = path.substring(1); // Remove leading slash
            
            if (pageName && !pageName.includes('.')) {
                const newHref = `${pageName}.html${params ? '?' + params : ''}`;
                link.setAttribute('href', newHref);
            }
        }
    });
    
    // Update simple page links (without parameters)
    const pageLinks = document.querySelectorAll('a[href^="/"][href$=""]');
    pageLinks.forEach(link => {
        const href = link.getAttribute('href');
        const isDevelopment = window.location.hostname === 'localhost' || 
                            window.location.hostname === '127.0.0.1' || 
                            window.location.protocol === 'file:';
        
        if (isDevelopment && href.startsWith('/') && href.length > 1 && !href.includes('.html')) {
            const pageName = href.substring(1); // Remove leading slash
            const newHref = `${pageName}.html`;
            link.setAttribute('href', newHref);
        }
    });
});