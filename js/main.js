document.addEventListener('DOMContentLoaded', function() {
    const navMenu = document.querySelector('.nav-menu');
    
    if (!navMenu) return; // Safety check
    
    let isMenuOpen = false;

    function closeMenu() {
        if (!isMenuOpen) return;
        isMenuOpen = false;
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !navMenu.contains(e.target)) {
            closeMenu();
        }
    });

    // Close menu when clicking a nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when ESC key is pressed
    document.addEventListener('keydown', function(e) {
        if (isMenuOpen && e.key === 'Escape') {
            closeMenu();
        }
    });
    
    // Close menu on window resize (if it transitions from mobile to desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 576) { // This should match your CSS breakpoint
            closeMenu();
        }
    });

    // Carousel Slideshow functionality
    const slideshow = document.querySelector('.slideshow-container');
    if (!slideshow) return; // Skip if no slideshow exists

    let slideIndex = 1;
    let slides = document.getElementsByClassName("slide");
    let thumbnails = document.getElementsByClassName("thumbnail");
    let slideTimer;
    const slideInterval = 5000; // 5 seconds between auto slides
    
    // Initialize the slideshow
    showSlides(slideIndex);
    
    // Start auto slideshow
    startSlideshow();
    
    // Pause slideshow on hover
    slideshow.addEventListener('mouseenter', function() {
        clearTimeout(slideTimer);
    });
    
    // Resume slideshow when mouse leaves
    slideshow.addEventListener('mouseleave', function() {
        startSlideshow();
    });
    
    function startSlideshow() {
        clearTimeout(slideTimer);
        slideTimer = setTimeout(function() {
            plusSlides(1);
        }, slideInterval);
    }

    function plusSlides(n) {
        showSlides(slideIndex += n);
    }

    function currentSlide(n) {
        showSlides(slideIndex = n);
    }

    function showSlides(n) {
        if (!slides.length) return;
        
        // Reset all slides first
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active");
            slides[i].classList.remove("prev-slide");
            slides[i].classList.remove("next-slide");
        }
        
        // Handle index wrapping
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        
        // Update thumbnails
        if (thumbnails.length) {
            for (let i = 0; i < thumbnails.length; i++) {
                thumbnails[i].classList.remove("active");
            }
            thumbnails[slideIndex-1].classList.add("active");
        }
        
        // Set active slide (center)
        slides[slideIndex-1].classList.add("active");
        
        // Set previous slide (left)
        if (slideIndex === 1) {
            slides[slides.length - 1].classList.add("prev-slide");
        } else {
            slides[slideIndex - 2].classList.add("prev-slide");
        }
        
        // Set next slide (right)
        if (slideIndex === slides.length) {
            slides[0].classList.add("next-slide");
        } else {
            slides[slideIndex].classList.add("next-slide");
        }
        
        // Restart the timer
        startSlideshow();
    }
    
    // Expose functions to global scope for inline onclick attributes
    window.plusSlides = plusSlides;
    window.currentSlide = currentSlide;
});
