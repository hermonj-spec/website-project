// Case Study Detail Page - Enhanced JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Case Study Detail Page JavaScript loaded!');

    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    // Image Gallery Functionality
    const detailThumbnails = document.querySelectorAll('.detail-thumbnail');
    const mainImage = document.querySelector('.showcase-image .detail-image-placeholder');

    // Image data for different views
    const imageData = {
        1: {
            icon: 'fas fa-chart-line',
            text: 'Platform Dashboard View',
            gradient: 'detail-fintech-dashboard'
        },
        2: {
            icon: 'fas fa-mobile-alt',
            text: 'Mobile Application View',
            gradient: 'detail-fintech-mobile'
        },
        3: {
            icon: 'fas fa-shield-alt',
            text: 'Security Features',
            gradient: 'detail-fintech-security'
        }
    };

    // Global function for image change
    window.changeImage = function(imageId, event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        console.log('Changing image to:', imageId);
        
        // Remove active class from all thumbnails
        detailThumbnails.forEach(t => {
            t.classList.remove('active');
        });
        
        // Add active class to clicked thumbnail
        const clickedThumbnail = event ? event.currentTarget : document.querySelector(`[onclick*="changeImage(${imageId})"]`);
        if (clickedThumbnail) {
            clickedThumbnail.classList.add('active');
        }
        
        // Update main image
        const data = imageData[imageId];
        if (data && mainImage) {
            // Remove all gradient classes
            const classes = mainImage.className.split(' ').filter(cls => 
                !cls.startsWith('detail-fintech-')
            );
            mainImage.className = classes.join(' ');
            
            // Add the new gradient class
            mainImage.classList.add(data.gradient);
            
            // Update icon and text
            mainImage.innerHTML = `<i class="${data.icon}"></i><p>${data.text}</p>`;
            
            // Add animation
            mainImage.style.animation = 'none';
            setTimeout(() => {
                mainImage.style.animation = 'fadeIn 0.5s ease-in';
            }, 10);
        }
    };

    // Lightbox function
    window.openLightbox = function(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        // Simple lightbox implementation
        const currentImage = document.querySelector('.detail-thumbnail.active .detail-thumbnail-placeholder');
        if (currentImage) {
            const gradientClass = Array.from(currentImage.classList).find(cls => 
                cls.startsWith('detail-fintech-')
            );
            const icon = currentImage.querySelector('i').className;
            
            const lightboxHTML = `
                <div class="lightbox-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); display: flex; align-items: center; justify-content: center; z-index: 9999;">
                    <div class="lightbox-content" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); padding: 3rem; border-radius: 20px; text-align: center; color: white; max-width: 600px; width: 90%;">
                        <i class="${icon}" style="font-size: 4rem; margin-bottom: 1rem;"></i>
                        <h3 style="margin-bottom: 1rem;">Enhanced View</h3>
                        <p style="margin-bottom: 2rem;">This would show an enlarged, detailed view of the selected interface.</p>
                        <button onclick="closeLightbox()" style="background: white; color: var(--primary); border: none; padding: 0.8rem 2rem; border-radius: 25px; cursor: pointer; font-weight: 600;">Close</button>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', lightboxHTML);
        }
    };

    // Close lightbox
    window.closeLightbox = function() {
        const lightbox = document.querySelector('.lightbox-overlay');
        if (lightbox) {
            lightbox.remove();
        }
    };

    // Animated Counter Function
    function animateCounter(element) {
        const target = parseFloat(element.getAttribute('data-count'));
        const isCurrency = element.textContent.includes('$');
        const isDecimal = element.getAttribute('data-count').includes('.');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                if (isCurrency) {
                    element.textContent = '$' + target.toFixed(1) + 'M';
                } else if (isDecimal) {
                    element.textContent = target.toFixed(1) + 'x';
                } else {
                    element.textContent = Math.floor(target) + '%';
                }
                clearInterval(timer);
            } else {
                if (isCurrency) {
                    element.textContent = '$' + current.toFixed(1) + 'M';
                } else if (isDecimal) {
                    element.textContent = current.toFixed(1) + 'x';
                } else {
                    element.textContent = Math.floor(current) + '%';
                }
            }
        }, 16);
    }

    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hero-stat-value').forEach(counter => {
        counterObserver.observe(counter);
    });

    // Animated Chart Bars
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percentage = entry.target.getAttribute('data-percentage');
                setTimeout(() => {
                    entry.target.style.width = percentage + '%';
                }, 500);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.chart-bar').forEach(chart => {
        chartObserver.observe(chart);
    });

    // Progress Navigation
    const progressLinks = document.querySelectorAll('.progress-link');
    const progressFill = document.getElementById('page-progress');

    // Scroll to section function
    window.scrollToSection = function(sectionId, event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        const section = document.getElementById(sectionId);
        if (section) {
            const offsetTop = section.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    };

    // Update progress bar and active links
    function updateProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.min(100, (scrollTop / docHeight) * 100);
        
        if (progressFill) {
            progressFill.style.width = scrollPercent + '%';
        }

        // Update active progress link based on scroll position
        const sections = ['overview', 'timeline', 'technology', 'results'];
        let currentSection = 'overview';

        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 150) {
                    currentSection = section;
                }
            }
        });

        progressLinks.forEach(link => {
            link.classList.remove('active');
            if (link.textContent.toLowerCase().includes(currentSection)) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateProgress);
    window.addEventListener('load', updateProgress);

    // Download button functionality
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            this.disabled = true;
            
            // Simulate download
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Create and trigger download
                const blob = new Blob(['CBOI FinTech Innovation Case Study\n\nThis document contains the complete case study details...'], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'CBOI-FinTech-Case-Study.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                
                // Show success message
                showNotification('Case study downloaded successfully!', 'success');
            }, 2000);
        });
    }

    // Social share buttons
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const platform = this.querySelector('i').className.split(' ')[1];
            let shareUrl = '';
            const pageUrl = encodeURIComponent(window.location.href);
            const pageTitle = encodeURIComponent(document.title);
            
            switch(platform) {
                case 'fa-linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
                    break;
                case 'fa-twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
                    break;
                case 'fa-facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
                    break;
                case 'fa-envelope':
                    shareUrl = `mailto:?subject=${pageTitle}&body=Check out this case study: ${pageUrl}`;
                    break;
            }
            
            if (platform === 'fa-envelope') {
                window.location.href = shareUrl;
            } else {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });

    // Add event listeners for thumbnails (alternative to onclick)
    detailThumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function(e) {
            changeImage(index + 1, e);
        });
        
        // Add keyboard accessibility
        thumbnail.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                changeImage(index + 1, e);
            }
        });
        
        thumbnail.setAttribute('tabindex', '0');
        thumbnail.setAttribute('role', 'button');
        thumbnail.setAttribute('aria-label', `View image ${index + 1}`);
    });

    // Notification function
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .detail-thumbnail {
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .detail-thumbnail:focus {
            outline: 2px solid var(--primary);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);

    console.log('Case Study Detail Page JavaScript initialized successfully!');
});