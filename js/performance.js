// Performance Optimizations
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preload critical resources
    const preloadCriticalImages = () => {
        const criticalImages = [
            'assets/hero.webp',
            'assets/logo.webp',
            'assets/domestic.webp',
            'assets/international.webp'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    };
    
    // 2. Optimize images based on connection speed
    const optimizeForConnection = () => {
        if ('connection' in navigator) {
            const connection = navigator.connection;
            
            // If slow connection, use smaller images
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                document.body.classList.add('slow-connection');
                
                // Convert some images to lower quality versions if available
                const images = document.querySelectorAll('img[data-src]');
                images.forEach(img => {
                    const src = img.dataset.src;
                    if (src && src.includes('.webp')) {
                        // You could add logic here to use smaller versions
                        // img.dataset.src = src.replace('.webp', '-small.webp');
                    }
                });
            }
        }
    };
    
    // 3. Defer non-critical CSS
    const deferNonCriticalCSS = () => {
        const nonCriticalCSS = [
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
        ];
        
        nonCriticalCSS.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.media = 'print';
            link.onload = function() {
                this.media = 'all';
            };
            document.head.appendChild(link);
        });
    };
    
    // 4. Add loading states to images
    const addImageLoadingStates = () => {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.complete) {
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
            }
        });
    };
    
    // 5. Intersection Observer for animations (performance-friendly)
    const optimizeAnimations = () => {
        const animatedElements = document.querySelectorAll('.reveal');
        
        if ('IntersectionObserver' in window) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        animationObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px'
            });
            
            animatedElements.forEach(el => {
                animationObserver.observe(el);
            });
        } else {
            // Fallback: add class immediately
            animatedElements.forEach(el => {
                el.classList.add('revealed');
            });
        }
    };
    
    // Initialize optimizations
    preloadCriticalImages();
    optimizeForConnection();
    addImageLoadingStates();
    optimizeAnimations();
    
    // Defer non-critical CSS after page load
    window.addEventListener('load', deferNonCriticalCSS);
});

// Add CSS for slow connections
const slowConnectionCSS = `
.slow-connection img {
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
}

.slow-connection .card-image {
    background-color: #f0f0f0;
}
`;

// Inject CSS if needed
if ('connection' in navigator && 
    (navigator.connection.effectiveType === 'slow-2g' || navigator.connection.effectiveType === '2g')) {
    const style = document.createElement('style');
    style.textContent = slowConnectionCSS;
    document.head.appendChild(style);
}