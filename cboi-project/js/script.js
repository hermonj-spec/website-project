document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Dropdown functionality
    function initDropdowns() {
        const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
        
        // Mobile touch functionality
        if (window.innerWidth <= 768) {
            dropdownToggles.forEach(toggle => {
                // Remove existing event listeners to prevent duplicates
                toggle.replaceWith(toggle.cloneNode(true));
            });
            
            // Re-select after clone
            const newDropdownToggles = document.querySelectorAll('.dropdown-toggle');
            
            newDropdownToggles.forEach(toggle => {
                toggle.addEventListener('click', function(e) {
                    e.preventDefault();
                    const dropdown = this.parentElement;
                    
                    // Toggle current dropdown
                    dropdown.classList.toggle('active');
                    
                    // Close other dropdowns
                    newDropdownToggles.forEach(otherToggle => {
                        if (otherToggle !== this) {
                            otherToggle.parentElement.classList.remove('active');
                        }
                    });
                });
            });
            
            // Close dropdowns when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.nav-dropdown')) {
                    newDropdownToggles.forEach(toggle => {
                        toggle.parentElement.classList.remove('active');
                    });
                }
            });
        } else {
            // Desktop - remove active classes
            dropdownToggles.forEach(toggle => {
                toggle.parentElement.classList.remove('active');
            });
        }
    }
    
    // Initialize dropdowns
    initDropdowns();
    
    // Re-initialize on window resize
    window.addEventListener('resize', initDropdowns);
    
    // Close mobile menu when clicking on a link (except dropdown toggles)
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            // Close all dropdowns on mobile
            if (window.innerWidth <= 768) {
                const dropdowns = document.querySelectorAll('.nav-dropdown');
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
        });
    });
    
    // Video background functionality
    function initVideoBackground() {
        const video = document.getElementById('hero-video');
        const muteBtn = document.getElementById('mute-btn');
        
        if (!video) return;
        
        const container = document.querySelector('.video-background');
        function applyFallback() {
            if (container) {
                video.style.display = 'none';
                container.style.backgroundImage = 'url("assets/images/pic1.jpg")';
                container.style.backgroundSize = 'cover';
                container.style.backgroundPosition = 'center';
            }
        }
        if (video.error) applyFallback();
        video.addEventListener('error', applyFallback);
        video.addEventListener('stalled', applyFallback);
        video.addEventListener('abort', applyFallback);
        video.addEventListener('emptied', applyFallback);
        const source = video.querySelector('source');
        if (source) source.addEventListener('error', applyFallback);
        
        // Mute/unmute functionality
        if (muteBtn) {
            muteBtn.addEventListener('click', function() {
                video.muted = !video.muted;
                const icon = this.querySelector('i');
                icon.className = video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
            });
        }
    }
    
    initVideoBackground();
    
    // Scroll Reveal Animation
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .slide-in-bottom, .zoom-in');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animate');
            }
        });
    };
    
    // Initial check on page load
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '0.8rem 0';
        } else {
            navbar.style.background = 'var(--white)';
            navbar.style.backdropFilter = 'none';
            navbar.style.padding = '1.2rem 0';
        }
    });
    
    // Add interactive hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add floating element interactions
    const floatingElements = document.querySelectorAll('.element');
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Simple Loading Progress
class LoadingProgress {
    constructor() {
        this.progressElement = document.getElementById('loadingProgress');
        this.progressFill = document.querySelector('.progress-fill');
        this.percentageText = document.querySelector('.loading-percentage');
        
        this.progress = 0;
        this.init();
    }
    
    init() {
        if (!this.progressElement) return;
        
        document.body.style.overflow = 'hidden';
        this.startLoading();
    }
    
    startLoading() {
        this.updateProgress(10);
        
        // Simulate loading progress
        const intervals = [
            { progress: 25, delay: 300 },
            { progress: 45, delay: 400 },
            { progress: 65, delay: 500 },
            { progress: 80, delay: 600 },
            { progress: 90, delay: 700 }
        ];
        
        intervals.forEach(interval => {
            setTimeout(() => {
                this.updateProgress(interval.progress);
            }, interval.delay);
        });
        
        this.completeLoading();
    }
    
    updateProgress(percentage) {
        this.progress = percentage;
        if (this.progressFill) {
            this.progressFill.style.width = percentage + '%';
        }
        if (this.percentageText) {
            this.percentageText.textContent = percentage + '%';
        }
    }
    
    completeLoading() {
        // Wait for page to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.finishLoading();
            });
        } else {
            setTimeout(() => {
                this.finishLoading();
            }, 300);
        }
    }
    
    finishLoading() {
        this.updateProgress(100);
        
        setTimeout(() => {
            if (this.progressElement) {
                this.progressElement.classList.add('hidden');
                document.body.style.overflow = '';
                
                // Remove from DOM after animation
                setTimeout(() => {
                    if (this.progressElement.parentNode) {
                        this.progressElement.parentNode.removeChild(this.progressElement);
                    }
                }, 500);
            }
        }, 500);
    }
}

// Initialize loading progress
document.addEventListener('DOMContentLoaded', function() {
    new LoadingProgress();
});

// Fallback for pages that load content dynamically
window.addEventListener('load', function() {
    // If loading progress is still visible after 3 seconds, force hide it
    setTimeout(() => {
        const loadingProgress = document.getElementById('loadingProgress');
        if (loadingProgress && !loadingProgress.classList.contains('hidden')) {
            loadingProgress.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }, 3000);
});