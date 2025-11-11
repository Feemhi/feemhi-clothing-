// Luxury Boutique Landing Page Script
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Three.js scene
    initThreeJS();

    // Initialize animations
    initAnimations();

    // Initialize dark mode toggle
    initDarkMode();

    // Initialize smooth scroll
    initSmoothScroll();

    // Initialize back to top button
    initBackToTop();

    // Initialize navbar scroll effect
    initNavbarScroll();

    // Initialize newsletter form
    initNewsletter();

    // Initialize chatbot
    initChatbot();

    // Initialize scroll animations
    initScrollAnimation();

    // Initialize button functionality
    initButtons();
});

function initThreeJS() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.querySelector('.hero-section').appendChild(renderer.domElement);

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(0, 1, 1);
    scene.add(directionalLight);

    // Load GLTF model (placeholder - replace with actual model path)
    const loader = new THREE.GLTFLoader();
    loader.load(
        'path/to/your/model.gltf', // Replace with actual model path
        function (gltf) {
            const model = gltf.scene;
            scene.add(model);
            camera.position.z = 5;
            animate();
        },
        undefined,
        function (error) {
            console.error('An error happened loading the model:', error);
            // Fallback: create a simple geometric shape
            const geometry = new THREE.TorusGeometry(1, 0.4, 16, 100);
            const material = new THREE.MeshStandardMaterial({ color: 0xd4af37 });
            const torus = new THREE.Mesh(geometry, material);
            scene.add(torus);
            camera.position.z = 5;
            animate();
        }
    );

    function animate() {
        requestAnimationFrame(animate);
        scene.rotation.y += 0.005;
        renderer.render(scene, camera);
    }

    window.addEventListener('resize', function() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function initAnimations() {
    // Simple fade-in animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function initDarkMode() {
    const toggle = document.getElementById('dark-mode-toggle');
    if (toggle) {
        toggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });

        // Load saved preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initBackToTop() {
    const button = document.getElementById('back-to-top');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            // Simulate form submission
            alert('Thank you for subscribing! You will receive updates at ' + email);
            this.reset();
        });
    }
}

// Initialize chatbot functionality
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotModal = new bootstrap.Modal(document.getElementById('chatbot-modal'));
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendMessage = document.getElementById('send-message');

    // Toggle chatbot modal
    chatbotToggle.addEventListener('click', function() {
        chatbotModal.show();
    });

    // Send message function
    function sendUserMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            chatInput.value = '';

            // Simulate bot response
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 1000);
        }
    }

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message mb-3`;

        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="d-flex align-items-start justify-content-end">
                    <div class="bg-primary text-white p-2 rounded-3 shadow-sm">
                        <small class="text-white-50">You</small>
                        <p class="mb-0">${text}</p>
                    </div>
                    <div class="ms-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="d-flex align-items-start">
                    <div class="me-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                            <line x1="12" y1="17" x2="12.01" y2="17"></line>
                        </svg>
                    </div>
                    <div class="bg-white p-2 rounded-3 shadow-sm">
                        <small class="text-muted">Bot</small>
                        <p class="mb-0">${text}</p>
                    </div>
                </div>
            `;
        }

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Get bot response based on user input
    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! Welcome to Luxury Boutique. How can I assist you today?";
        } else if (lowerMessage.includes('collection') || lowerMessage.includes('product')) {
            return "Our signature collection includes elegant handbags, diamond rings, and silk scarves. Each piece is crafted with the finest materials. Would you like more details about any specific item?";
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
            return "Our prices range from $800 for silk scarves to $5,000 for diamond rings. All prices include premium craftsmanship and materials.";
        } else if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
            return "We offer worldwide shipping with complimentary delivery on orders over $2,000. Standard delivery takes 3-5 business days.";
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('help')) {
            return "You can reach our customer service team at support@luxuryboutique.com or call us at +1 (555) 123-4567. We're here to help!";
        } else if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
            return "We offer a 30-day return policy on all items. Items must be in original condition with tags attached.";
        } else {
            return "Thank you for your interest in Luxury Boutique. I'm here to help with any questions about our collections, pricing, shipping, or services. What would you like to know more about?";
        }
    }

    // Event listeners
    sendMessage.addEventListener('click', sendUserMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendUserMessage();
        }
    });
}

// Initialize scrolling animation
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Add scroll animations to various elements
    document.querySelectorAll('.card, .testimonial-card, .fade-in').forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

// Initialize button functionality
function initButtons() {
    // Add to Cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = parseFloat(this.getAttribute('data-price'));
            addToCart(product, price);
            updateCartCount();
            alert(`${product} added to cart!`);
        });
    });

    // View Product buttons
    document.querySelectorAll('.btn-dark').forEach(button => {
        if (button.textContent.trim() === 'View Product') {
            button.addEventListener('click', function() {
                const productName = this.previousElementSibling.previousElementSibling.textContent;
                alert(`Viewing details for ${productName}`);
            });
        }
    });

    // Hero buttons
    const shopCollectionBtn = document.querySelector('.btn-dark');
    const exploreLookbookBtn = document.querySelector('.btn-outline-dark');

    if (shopCollectionBtn) {
        shopCollectionBtn.addEventListener('click', function() {
            document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (exploreLookbookBtn) {
        exploreLookbookBtn.addEventListener('click', function() {
            alert('Lookbook feature coming soon!');
        });
    }
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(product, price) {
    const existingItem = cart.find(item => item.product === product);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product, price, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Initialize cart count on page load
updateCartCount();
