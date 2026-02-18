// Lazy Loading Implementation
class LazyLoader {
    constructor() {
        this.imageObserver = null;
        this.init();
    }

    init() {
        // Check if Intersection Observer is supported
        if ('IntersectionObserver' in window) {
            this.imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.loadImage(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                // Load images when they're 100px away from viewport
                rootMargin: '100px 0px',
                threshold: 0.01
            });

            this.observeImages();
        } else {
            // Fallback for older browsers
            this.loadAllImages();
        }
    }

    observeImages() {
        // Find all images that should be lazy loaded
        const lazyImages = document.querySelectorAll('img[data-src], img[loading="lazy"]');
        
        lazyImages.forEach(img => {
            // Add loading classes
            img.classList.add('img-lazy');
            
            // Add placeholder to parent if it's a card image
            const parent = img.closest('.card-image, .dest-card-image, .intro-images');
            if (parent) {
                parent.classList.add('loading');
            }

            // Observe the image
            this.imageObserver.observe(img);
        });
    }

    loadImage(img) {
        // Show loading state
        img.classList.add('loading');
        const parent = img.closest('.card-image, .dest-card-image, .intro-images');
        
        // Create a new image to preload
        const imageLoader = new Image();
        
        imageLoader.onload = () => {
            // Image loaded successfully
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            
            // Add loaded class with slight delay for smooth transition
            setTimeout(() => {
                img.classList.remove('loading');
                img.classList.add('loaded');
                
                if (parent) {
                    parent.classList.remove('loading');
                }
            }, 100);
        };

        imageLoader.onerror = () => {
            // Handle loading error
            img.classList.remove('loading');
            img.classList.add('error');
            
            if (parent) {
                parent.classList.remove('loading');
            }
            
            console.warn('Failed to load image:', img.dataset.src || img.src);
        };

        // Start loading
        imageLoader.src = img.dataset.src || img.src;
    }

    loadAllImages() {
        // Fallback: load all images immediately
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            img.classList.add('loaded');
        });
    }

    // Method to manually trigger loading of specific images
    loadImageNow(selector) {
        const img = document.querySelector(selector);
        if (img && this.imageObserver) {
            this.loadImage(img);
            this.imageObserver.unobserve(img);
        }
    }

    // Method to add new images to observation (for dynamically added content)
    observeNewImages(container = document) {
        const newImages = container.querySelectorAll('img[data-src]:not(.img-lazy)');
        newImages.forEach(img => {
            img.classList.add('img-lazy');
            if (this.imageObserver) {
                this.imageObserver.observe(img);
            }
        });
    }
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.lazyLoader = new LazyLoader();
});

// Utility function to convert regular images to lazy loading
function convertToLazyLoading() {
    const images = document.querySelectorAll('img:not([data-src]):not([loading="lazy"])');
    
    images.forEach(img => {
        // Skip if it's above the fold (first 800px)
        const rect = img.getBoundingClientRect();
        if (rect.top < 800) {
            return; // Keep immediate loading for above-fold images
        }

        // Convert to lazy loading
        if (img.src && !img.dataset.src) {
            img.dataset.src = img.src;
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
            img.setAttribute('loading', 'lazy');
            
            // Re-observe if lazy loader exists
            if (window.lazyLoader) {
                window.lazyLoader.observeNewImages();
            }
        }
    });
}

// Auto-convert images after a short delay
setTimeout(convertToLazyLoading, 100);