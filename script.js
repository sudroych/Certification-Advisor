// ===================================
// Microsoft Certification Advisor - Interactive Features
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Smooth Scrolling for Navigation Links
    // ===================================
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // ===================================
    // Collapsible Step Cards
    // ===================================
    const stepHeaders = document.querySelectorAll('.step-header');
    
    stepHeaders.forEach(header => {
        // Add click cursor indicator
        header.style.cursor = 'pointer';
        
        // Add toggle icon
        const toggleIcon = document.createElement('span');
        toggleIcon.className = 'toggle-icon';
        toggleIcon.innerHTML = '▼';
        toggleIcon.style.marginLeft = 'auto';
        toggleIcon.style.fontSize = '1.2rem';
        toggleIcon.style.transition = 'transform 0.3s ease';
        header.appendChild(toggleIcon);
        
        header.addEventListener('click', function() {
            const stepCard = this.parentElement;
            const stepContent = stepCard.querySelector('.step-content');
            const icon = this.querySelector('.toggle-icon');
            
            // Toggle content visibility
            if (stepContent.style.display === 'none') {
                stepContent.style.display = 'block';
                icon.style.transform = 'rotate(0deg)';
                stepCard.style.borderLeft = '4px solid var(--primary-blue)';
            } else {
                stepContent.style.display = 'none';
                icon.style.transform = 'rotate(-90deg)';
                stepCard.style.borderLeft = 'none';
            }
        });
    });
    
    // ===================================
    // Scroll Progress Indicator
    // ===================================
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #0078d4, #50e6ff);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
    
    // ===================================
    // Highlight Active Section in Navigation
    // ===================================
    const sections = document.querySelectorAll('.section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // ===================================
    // Add Active Link Styling
    // ===================================
    const style = document.createElement('style');
    style.textContent = `
        .nav a.active {
            color: var(--primary-blue);
            border-bottom: 2px solid var(--primary-blue);
        }
    `;
    document.head.appendChild(style);
    
    // ===================================
    // Animate Elements on Scroll
    // ===================================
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
    
    // Observe cards and step cards
    const animatedElements = document.querySelectorAll('.card, .step-card, .resource-card, .tip-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ===================================
    // Back to Top Button
    // ===================================
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0078d4, #005a9e);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    `;
    document.body.appendChild(backToTopButton);
    
    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect for back to top button
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    backToTopButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // ===================================
    // Print Functionality
    // ===================================
    const printButton = document.createElement('button');
    printButton.innerHTML = '🖨️ Print Guide';
    printButton.className = 'print-button';
    printButton.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        padding: 12px 20px;
        border-radius: 25px;
        background: white;
        color: #0078d4;
        border: 2px solid #0078d4;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    `;
    document.body.appendChild(printButton);
    
    // Show print button on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            printButton.style.opacity = '1';
            printButton.style.visibility = 'visible';
        } else {
            printButton.style.opacity = '0';
            printButton.style.visibility = 'hidden';
        }
    });
    
    printButton.addEventListener('click', function() {
        // Expand all collapsed sections before printing
        stepHeaders.forEach(header => {
            const stepContent = header.parentElement.querySelector('.step-content');
            stepContent.style.display = 'block';
        });
        
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.background = '#0078d4';
        this.style.color = 'white';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = 'white';
        this.style.color = '#0078d4';
    });
    
    // ===================================
    // Add Tooltips to External Links
    // ===================================
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.setAttribute('title', 'Opens in new tab');
        link.style.position = 'relative';
    });
    
    // ===================================
    // Keyboard Navigation Support
    // ===================================
    document.addEventListener('keydown', function(e) {
        // Press 'T' to scroll to top
        if (e.key === 't' || e.key === 'T') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Press 'P' to print
        if (e.key === 'p' || e.key === 'P') {
            if (e.ctrlKey || e.metaKey) {
                return; // Allow default browser print
            }
            e.preventDefault();
            printButton.click();
        }
    });
    
    // ===================================
    // Console Welcome Message
    // ===================================
    console.log('%c🎓 Microsoft Certification Advisor', 'color: #0078d4; font-size: 20px; font-weight: bold;');
    console.log('%cWelcome! This guide will help you prepare for Azure Fundamentals (AZ-900) certification.', 'color: #605e5c; font-size: 14px;');
    console.log('%cKeyboard shortcuts: Press "T" to scroll to top, "Ctrl+P" to print', 'color: #107c10; font-size: 12px;');
    
});

// ===================================
// Service Worker Registration (for future PWA support)
// ===================================
if ('serviceWorker' in navigator) {
    // Uncomment when service worker is implemented
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered'))
    //     .catch(err => console.log('Service Worker registration failed'));
}

// Made with Bob
