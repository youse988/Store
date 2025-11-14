// Navigation active state and scroll effects
document.addEventListener('DOMContentLoaded', function() {
    // Get current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Update active nav link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Create animated particles
    createParticles();

    // Personalization page functionality
    if (currentPage === 'personnalisation.html') {
        initPersonalization();
    }

    // Handle product selection from URL parameter will be done in initPersonalization

    // Enhanced scroll animations
    initScrollAnimations();
});

// Create animated background particles
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 3 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + '%';
        particle.style.top = y + '%';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.3;
        
        // Random color
        const colors = ['rgba(102, 126, 234, 0.5)', 'rgba(245, 87, 108, 0.5)', 'rgba(255, 230, 109, 0.5)', 'rgba(67, 233, 123, 0.5)'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// Enhanced scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
                
                // Add bounce animation for product cards
                if (entry.target.classList.contains('product-card') || entry.target.classList.contains('product-item')) {
                    entry.target.style.animation = 'bounceIn 0.8s ease';
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.product-card, .review-item, .product-item, .stat, .product-category').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.9)';
        el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(el);
    });
}

// Add bounce animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.3) translateY(50px);
        }
        50% {
            opacity: 1;
            transform: scale(1.05) translateY(-10px);
        }
        70% {
            transform: scale(0.9) translateY(5px);
        }
        100% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Personalization functionality
function initPersonalization() {
    const productSelect = document.getElementById('product-select');
    const colorOptions = document.querySelectorAll('.color-option');
    const imageUpload = document.getElementById('image-upload');
    const uploadArea = document.getElementById('upload-area');
    const positionSelect = document.getElementById('position-select');
    const sizeSlider = document.getElementById('size-slider');
    const rotationSlider = document.getElementById('rotation-slider');
    const opacitySlider = document.getElementById('opacity-slider');
    const resetBtn = document.getElementById('reset-btn');
    const addToCartBtn = document.getElementById('add-to-cart');
    const designOverlay = document.getElementById('design-overlay');
    const uploadedPreview = document.getElementById('uploaded-image-preview');
    const productPreview = document.getElementById('product-preview');

    // Product data
    const products = {
        tshirt: { name: 'T-Shirt', price: '29,99 €', color: 'white' },
        hoodie: { name: 'Hoodie', price: '49,99 €', color: 'black' },
        sweat: { name: 'Sweat', price: '44,99 €', color: 'gray' },
        shop: { name: 'Shop', price: '19,99 €', color: 'white' },
        flex: { name: 'Produit Flex', price: '39,99 €', color: 'white' }
    };

    const colorNames = {
        white: 'Blanc',
        black: 'Noir',
        blue: 'Bleu',
        red: 'Rouge',
        green: 'Vert',
        gray: 'Gris',
        pink: 'Rose',
        yellow: 'Jaune'
    };

    let currentProduct = 'tshirt';
    let currentColor = 'white';
    let uploadedImage = null;

    // Product selection with animation
    if (productSelect) {
        productSelect.addEventListener('change', function() {
            currentProduct = this.value;
            
            // Animate product preview
            if (productPreview) {
                productPreview.style.transform = 'scale(0.9) rotate(-5deg)';
                setTimeout(() => {
                    updateProductPreview();
                    productPreview.style.transform = 'scale(1) rotate(0deg)';
                }, 200);
            } else {
                updateProductPreview();
            }
        });
    }

    // Color selection with enhanced animation
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all
            colorOptions.forEach(opt => {
                opt.classList.remove('active');
                opt.style.transform = 'scale(1)';
            });
            
            // Add active class and animate
            this.classList.add('active');
            this.style.transform = 'scale(1.3) rotate(360deg)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1.15)';
            }, 300);
            
            currentColor = this.getAttribute('data-color');
            updateProductPreview();
        });
    });

    // Set default color
    if (colorOptions.length > 0) {
        colorOptions[0].classList.add('active');
    }

    // Enhanced image upload with drag and drop
    if (uploadArea) {
        uploadArea.addEventListener('click', () => {
            imageUpload.click();
        });

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#f5576c';
            uploadArea.style.background = 'rgba(245, 87, 108, 0.1)';
            uploadArea.style.transform = 'scale(1.05)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            uploadArea.style.background = 'rgba(255, 255, 255, 0.03)';
            uploadArea.style.transform = 'scale(1)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            uploadArea.style.background = 'rgba(255, 255, 255, 0.03)';
            uploadArea.style.transform = 'scale(1)';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleImageUpload(files[0]);
            }
        });

        // Hover effect
        uploadArea.addEventListener('mouseenter', () => {
            uploadArea.style.transform = 'scale(1.02)';
        });

        uploadArea.addEventListener('mouseleave', () => {
            uploadArea.style.transform = 'scale(1)';
        });
    }

    if (imageUpload) {
        imageUpload.addEventListener('change', function(e) {
            if (this.files && this.files[0]) {
                handleImageUpload(this.files[0]);
            }
        });
    }

    function handleImageUpload(file) {
        if (!file.type.startsWith('image/')) {
            showNotification('Veuillez sélectionner une image valide', 'error');
            return;
        }

        // Show loading animation
        if (uploadedPreview) {
            uploadedPreview.innerHTML = '<div style="color: white; padding: 2rem;">Chargement...</div>';
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedImage = e.target.result;
            displayUploadedImage(uploadedImage);
            updateDesignOverlay();
            
            // Success animation
            if (uploadedPreview) {
                uploadedPreview.style.animation = 'bounceIn 0.6s ease';
            }
            
            showNotification('Image chargée avec succès !', 'success');
        };
        reader.readAsDataURL(file);
    }

    function displayUploadedImage(imageSrc) {
        if (uploadedPreview) {
            uploadedPreview.innerHTML = `<img src="${imageSrc}" alt="Uploaded design" style="max-width: 100%; border-radius: 15px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);">`;
        }
    }

    // Position selection
    if (positionSelect) {
        positionSelect.addEventListener('change', function() {
            updateDesignOverlay();
            // Animate change
            if (designOverlay) {
                designOverlay.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            }
        });
    }

    // Size slider with real-time update
    if (sizeSlider) {
        const sizeValue = document.getElementById('size-value');
        sizeSlider.addEventListener('input', function() {
            if (sizeValue) {
                sizeValue.textContent = this.value + '%';
                sizeValue.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    sizeValue.style.transform = 'scale(1)';
                }, 200);
            }
            updateDesignOverlay();
        });
    }

    // Rotation slider with real-time update
    if (rotationSlider) {
        const rotationValue = document.getElementById('rotation-value');
        rotationSlider.addEventListener('input', function() {
            if (rotationValue) {
                rotationValue.textContent = this.value + '°';
                rotationValue.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    rotationValue.style.transform = 'scale(1)';
                }, 200);
            }
            updateDesignOverlay();
        });
    }

    // Opacity slider with real-time update
    if (opacitySlider) {
        const opacityValue = document.getElementById('opacity-value');
        opacitySlider.addEventListener('input', function() {
            if (opacityValue) {
                opacityValue.textContent = this.value + '%';
                opacityValue.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    opacityValue.style.transform = 'scale(1)';
                }, 200);
            }
            updateDesignOverlay();
        });
    }

    // Update design overlay with smooth transitions
    function updateDesignOverlay() {
        if (!designOverlay || !uploadedImage) return;

        const size = sizeSlider ? sizeSlider.value : 100;
        const rotation = rotationSlider ? rotationSlider.value : 0;
        const opacity = opacitySlider ? opacitySlider.value : 100;
        const position = positionSelect ? positionSelect.value : 'center';

        designOverlay.innerHTML = `<img src="${uploadedImage}" alt="Design" style="max-width: 100%; height: auto;">`;
        designOverlay.style.width = size + '%';
        designOverlay.style.opacity = opacity / 100;
        designOverlay.style.transition = 'all 0.3s ease';
        designOverlay.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;

        // Position adjustment
        const positionMap = {
            center: { top: '50%', left: '50%' },
            top: { top: '20%', left: '50%' },
            bottom: { top: '80%', left: '50%' },
            left: { top: '50%', left: '20%' },
            right: { top: '50%', left: '80%' }
        };

        if (positionMap[position]) {
            designOverlay.style.top = positionMap[position].top;
            designOverlay.style.left = positionMap[position].left;
        }
    }

    // Update product preview with animations
    function updateProductPreview() {
        const product = products[currentProduct];
        if (!product) return;

        const previewProductName = document.getElementById('preview-product-name');
        const previewColorName = document.getElementById('preview-color-name');
        const previewPrice = document.getElementById('preview-price');

        if (productPreview) {
            const colorMap = {
                white: '#ffffff',
                black: '#000000',
                blue: '#0066cc',
                red: '#cc0000',
                green: '#009900',
                gray: '#808080',
                pink: '#ff69b4',
                yellow: '#ffcc00'
            };
            
            productPreview.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            productPreview.style.backgroundColor = colorMap[currentColor] || '#ffffff';
            productPreview.style.border = currentColor === 'white' ? '2px solid rgba(0, 0, 0, 0.1)' : 'none';
            
            // Add glow effect
            if (currentColor !== 'white') {
                productPreview.style.boxShadow = `0 20px 60px ${colorMap[currentColor]}40`;
            }
        }

        // Animate text changes
        if (previewProductName) {
            animateTextChange(previewProductName, product.name);
        }

        if (previewColorName) {
            animateTextChange(previewColorName, colorNames[currentColor] || currentColor);
        }

        if (previewPrice) {
            animateTextChange(previewPrice, product.price);
        }

        updateDesignOverlay();
    }

    function animateTextChange(element, newText) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            element.textContent = newText;
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200);
    }

    // Reset button with confirmation
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            // Create custom confirmation modal
            const confirmed = confirm('Êtes-vous sûr de vouloir réinitialiser toutes les modifications ?');
            
            if (confirmed) {
                // Animate reset
                if (productPreview) {
                    productPreview.style.transform = 'scale(0.9) rotate(-5deg)';
                }
                
                // Reset product
                if (productSelect) {
                    productSelect.value = 'tshirt';
                    currentProduct = 'tshirt';
                }

                // Reset color
                colorOptions.forEach(opt => {
                    opt.classList.remove('active');
                    opt.style.transform = 'scale(1)';
                });
                if (colorOptions[0]) {
                    colorOptions[0].classList.add('active');
                    currentColor = colorOptions[0].getAttribute('data-color');
                }

                // Reset image
                uploadedImage = null;
                if (uploadedPreview) {
                    uploadedPreview.innerHTML = '';
                }
                if (imageUpload) {
                    imageUpload.value = '';
                }
                if (designOverlay) {
                    designOverlay.innerHTML = '';
                }

                // Reset controls
                if (positionSelect) positionSelect.value = 'center';
                if (sizeSlider) sizeSlider.value = 100;
                if (document.getElementById('size-value')) {
                    document.getElementById('size-value').textContent = '100%';
                }
                if (rotationSlider) rotationSlider.value = 0;
                if (document.getElementById('rotation-value')) {
                    document.getElementById('rotation-value').textContent = '0°';
                }
                if (opacitySlider) opacitySlider.value = 100;
                if (document.getElementById('opacity-value')) {
                    document.getElementById('opacity-value').textContent = '100%';
                }

                setTimeout(() => {
                    updateProductPreview();
                    if (productPreview) {
                        productPreview.style.transform = 'scale(1) rotate(0deg)';
                    }
                }, 300);
                
                showNotification('Réinitialisation réussie !', 'success');
            }
        });
    }

    // Add to cart with enhanced animation
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            if (!uploadedImage) {
                showNotification('Veuillez d\'abord importer une image pour personnaliser votre produit.', 'error');
                return;
            }

            // Animate button
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);

            const product = products[currentProduct];
            showNotification(`Produit ajouté au panier !\n\nProduit: ${product.name}\nCouleur: ${colorNames[currentColor]}\nPrix: ${product.price}`, 'success');
        });
    }

    // Initialize preview
    updateProductPreview();
    
    // Handle product selection from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productParam = urlParams.get('product');
    if (productParam && productSelect) {
        productSelect.value = productParam;
        currentProduct = productParam;
        updateProductPreview();
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #43e97b, #38f9d7)' : type === 'error' ? 'linear-gradient(135deg, #ff6b6b, #ee5a6f)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        font-size: 1rem;
        white-space: pre-line;
        max-width: 400px;
        animation: slideInRight 0.5s ease;
        border: 2px solid rgba(255, 255, 255, 0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Smooth scroll for anchor links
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

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
});

// Add cursor effect for interactive elements
document.addEventListener('mousemove', function(e) {
    const interactiveElements = document.querySelectorAll('a, button, .product-card, .color-option, .upload-area');
    interactiveElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            element.style.cursor = 'pointer';
        }
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-product, .btn-cart, .btn-reset').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
