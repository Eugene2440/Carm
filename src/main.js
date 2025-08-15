// Mobile menu functionality
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('fa-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('fa-x');
    navbar.classList.remove('active');
}

// Smooth scrolling for navigation links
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

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Form validation and handling
document.addEventListener('DOMContentLoaded', function() {
    // Search form handling
    const searchForm = document.querySelector('.form-container form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const location = document.getElementById('location').value;
            const pickup = document.getElementById('pickup').value;
            const returnDate = document.getElementById('return').value;
            const carType = document.getElementById('cartype').value;
            
            if (!location || !pickup || !returnDate) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (new Date(pickup) >= new Date(returnDate)) {
                alert('Return date must be after pickup date');
                return;
            }
            
            // Show search results (simulate)
            alert(`Searching for ${carType || 'any'} cars in ${location} from ${pickup} to ${returnDate}`);
        });
    }
    
    // Contact form handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const service = this.querySelector('select').value;
            const message = this.querySelector('textarea').value;
            
            if (!name || !email || !phone || !service || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate form submission
            alert('Thank you for your message! We will contact you soon.');
            this.reset();
        });
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter .box');
    if (newsletterForm) {
        const newsletterBtn = newsletterForm.querySelector('.btn');
        const newsletterInput = newsletterForm.querySelector('input');
        
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = newsletterInput.value;
            
            if (!email || !email.includes('@')) {
                alert('Please enter a valid email address');
                return;
            }
            
            alert('Thank you for subscribing to our newsletter!');
            newsletterInput.value = '';
        });
    }
});

// Car card interactions
document.querySelectorAll('.services-container .box').forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Rent Now button functionality
document.querySelectorAll('.rent-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const carName = this.closest('.box').querySelector('h3').textContent;
        const price = this.closest('.box').querySelector('h2').textContent.split(' ')[1];
        
        if (confirm(`Would you like to rent the ${carName} for ${price}/day?`)) {
            alert(`Great choice! Redirecting to booking page for ${carName}...`);
        }
    });
});

// Buy Now button functionality
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const carName = this.closest('.box').querySelector('h3').textContent;
        const price = this.textContent.split(' - ')[1];
        
        if (confirm(`Are you interested in purchasing the ${carName} for ${price}?`)) {
            alert(`Thank you for your interest! Our sales team will contact you about the ${carName}.`);
        }
    });
});

// Scroll animations (simple fade-in effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply scroll animations to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Set minimum date for date inputs to today
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
});

// Auto-update return date when pickup date is selected
document.getElementById('pickup')?.addEventListener('change', function() {
    const returnInput = document.getElementById('return');
    const pickupDate = new Date(this.value);
    const minReturnDate = new Date(pickupDate);
    minReturnDate.setDate(minReturnDate.getDate() + 1);
    
    returnInput.setAttribute('min', minReturnDate.toISOString().split('T')[0]);
    
    if (returnInput.value && new Date(returnInput.value) <= pickupDate) {
        returnInput.value = minReturnDate.toISOString().split('T')[0];
    }
});
