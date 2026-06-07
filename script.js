// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Smooth Scrolling for Navigation Links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobileMenu');
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // Scroll to top button functionality
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.remove('opacity-0', 'invisible');
            scrollTopBtn.classList.add('opacity-100', 'visible');
        } else {
            scrollTopBtn.classList.add('opacity-0', 'invisible');
            scrollTopBtn.classList.remove('opacity-100', 'visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'font-bold');
            link.classList.add('text-gray-700');
            
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.remove('text-gray-700');
                link.classList.add('text-primary', 'font-bold');
            }
        });
    });
});

// Booking Form Validation
function validateBookingForm() {
    const form = document.querySelector('form');
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Contact Form Submission
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(data.phone)) {
        alert('Please enter a valid 10-digit phone number.');
        return;
    }
    
    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Package Booking
function bookPackage(packageName, price) {
    const confirmMessage = `Book ${packageName} for ${price}?\n\nClick OK to proceed with WhatsApp booking or Cancel to go back.`;
    
    if (confirm(confirmMessage)) {
        const message = `Hi! I would like to book the ${packageName} for ${price}. Please provide more details.`;
        const whatsappUrl = `https://wa.me/918106583449?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Fleet Booking
function bookVehicle(vehicleType, rate) {
    const confirmMessage = `Book ${vehicleType} at ${rate}?\n\nClick OK to proceed with WhatsApp booking or Cancel to go back.`;
    
    if (confirm(confirmMessage)) {
        const message = `Hi! I would like to book a ${vehicleType} at ${rate}. Please check availability.`;
        const whatsappUrl = `https://wa.me/918106583449?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    }
}

// Service Booking
function bookService(serviceName) {
    const message = `Hi! I'm interested in your ${serviceName}. Please provide more details and pricing.`;
    const whatsappUrl = `https://wa.me/918106583449?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Call Now Function
function callNow() {
    window.location.href = 'tel:+918106583449';
}

// WhatsApp Chat
function openWhatsApp() {
    const message = 'Hi! I would like to know more about your cab services.';
    const whatsappUrl = `https://wa.me/918106583449?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Contact form
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Package booking buttons (exclude language toggle buttons)
    const packageButtons = document.querySelectorAll('#packages button:not([data-ignore-scripts])');
    packageButtons.forEach((button, index) => {
        const packages = [
            { name: 'Full Day Hyderabad Tour', price: '₹1,999' },
            { name: 'Film City Tour Package', price: '₹2,499' },
            { name: '2 Days Tirupati Package', price: '₹4,999' }
        ];
        
        button.addEventListener('click', () => {
            bookPackage(packages[index].name, packages[index].price);
        });
    });
    
    // Fleet booking buttons (exclude language toggle buttons)
    const fleetButtons = document.querySelectorAll('#fleet button:not([data-ignore-scripts])');
    fleetButtons.forEach((button, index) => {
        const vehicles = [
            { type: 'Sedan', rate: '₹12/km' },
            { type: 'SUV', rate: '₹18/km' },
            { type: 'Hatchback', rate: '₹10/km' },
            { type: 'Luxury', rate: '₹25/km' }
        ];
        
        button.addEventListener('click', () => {
            bookVehicle(vehicles[index].type, vehicles[index].rate);
        });
    });
    
    // Service booking buttons (exclude language toggle buttons)
    const serviceButtons = document.querySelectorAll('#services button:not([data-ignore-scripts])');
    serviceButtons.forEach((button, index) => {
        const services = ['City Tours', 'Airport Transfer', 'Outstation Trips'];
        
        button.addEventListener('click', () => {
            bookService(services[index]);
        });
    });
    
    // Header booking button (exclude language toggle buttons)
    const headerBookButton = document.querySelector('header button:not(.language-toggle-btn):not([data-ignore-scripts])');
    if (headerBookButton) {
        headerBookButton.addEventListener('click', openWhatsApp);
    }
    
    // Hero section buttons (exclude language toggle buttons)
    const heroButtons = document.querySelectorAll('#home button:not(.language-toggle-btn):not([data-ignore-scripts])');
    if (heroButtons.length >= 2) {
        heroButtons[0].addEventListener('click', callNow);
        heroButtons[1].addEventListener('click', () => {
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Floating WhatsApp button
    const floatingWhatsApp = document.querySelector('.fixed a[href*="wa.me"]');
    if (floatingWhatsApp) {
        floatingWhatsApp.addEventListener('click', function(e) {
            e.preventDefault();
            openWhatsApp();
        });
    }
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate-fade-in');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('#services > div > div, #fleet > div > div, #packages > div > div');
    animateElements.forEach(element => {
        element.classList.add('animate-on-scroll');
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-fade-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .hover-scale {
            transition: transform 0.3s ease;
        }
        
        .hover-scale:hover {
            transform: scale(1.05);
        }
    `;
    document.head.appendChild(style);
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('#services .bg-white, #fleet .bg-white, #packages .bg-white');
    cards.forEach(card => {
        card.classList.add('hover-scale');
    });
});

// Price calculator
function calculatePrice(distance, vehicleType) {
    const rates = {
        'hatchback': 10,
        'sedan': 12,
        'suv': 18,
        'luxury': 25
    };
    
    return distance * rates[vehicleType.toLowerCase()];
}

// Booking modal functionality
function showBookingModal(serviceType) {
    // Create modal HTML
    const modalHTML = `
        <div id="bookingModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-lg max-w-md w-full p-6">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-bold">Book ${serviceType}</h3>
                    <button onclick="closeBookingModal()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>
                <form onsubmit="submitBooking(event)">
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
                            <input type="text" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                            <input type="tel" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Pickup Location</label>
                            <input type="text" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Drop Location</label>
                            <input type="text" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Date</label>
                                <input type="date" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Time</label>
                                <input type="time" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-4 mt-6">
                        <button type="button" onclick="closeBookingModal()" class="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                            Cancel
                        </button>
                        <button type="submit" class="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-amber-600">
                            Book Now
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function submitBooking(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Create WhatsApp message
    const message = `New Booking Request:
Name: ${data.name}
Phone: ${data.phone}
Pickup: ${data.pickup}
Drop: ${data.drop}
Date: ${data.date}
Time: ${data.time}`;
    
    const whatsappUrl = `https://wa.me/918106583449?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    closeBookingModal();
    alert('Booking request sent! We will contact you shortly.');
}
