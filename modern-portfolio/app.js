// Initialize GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initLoadingScreen();
  initNavigation();
  initHeroAnimations();
  initScrollAnimations();
  initSkillBars();
  initFormHandlers();
  initMobileMenu();
  initSmoothScrolling();
  initParallaxEffects();
});

// Loading Screen Animation
function initLoadingScreen() {
  const loadingScreen = document.querySelector(".loading-screen");
  const loader = document.querySelector(".loader");

  // Animate loader
  gsap.to(loader, {
    scale: 1.1,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut",
  });

  // Hide loading screen after 2 seconds
  setTimeout(() => {
    gsap.to(loadingScreen, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        loadingScreen.style.display = "none";
        // Start page animations
        startPageAnimations();
      },
    });
  }, 2000);
}

// Start page animations after loading
function startPageAnimations() {
  // Animate navbar
  gsap.from(".navbar", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // Animate hero content
  const heroTimeline = gsap.timeline();

  heroTimeline
    .from(".hero-badge", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
    .from(
      ".hero-title .title-line",
      {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      },
      "-=0.4"
    )
    .from(
      ".hero-subtitle",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.6"
    )
    .from(
      ".hero-cta",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.4"
    )
    .from(
      ".hero-stats",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.4"
    );

  // Animate hero visual elements
  gsap.from(".floating-element", {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 0.5,
  });

  gsap.from(".profile-card", {
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 1,
  });
}

// Navigation functionality
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  let lastScrollTop = 0;

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add/remove scrolled class for styling
    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Hide/show navbar on scroll
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      gsap.to(navbar, {
        y: -100,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(navbar, {
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    }

    lastScrollTop = scrollTop;
  });

  // Active navigation link highlighting
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollTop >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Hero section animations
function initHeroAnimations() {
  // Floating elements animation
  gsap.to(".floating-element", {
    y: -20,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut",
    stagger: 0.5,
  });

  // Scroll indicator animation
  gsap.to(".scroll-line", {
    scaleY: 1.5,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power2.inOut",
  });
}

// Scroll animations
function initScrollAnimations() {
  // Section headers animation
  gsap.utils.toArray(".section-header").forEach((header) => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  });

  // About section animations
  gsap.from(".about-text", {
    scrollTrigger: {
      trigger: ".about",
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
    x: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  gsap.from(".experience-card", {
    scrollTrigger: {
      trigger: ".about",
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2,
  });

  // Work items animation
  gsap.utils.toArray(".work-item").forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay: index * 0.1,
    });
  });

  // Skills animation
  gsap.utils.toArray(".skill-item").forEach((item, index) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      delay: index * 0.1,
    });
  });

  // Contact section animation
  gsap.from(".contact-info", {
    scrollTrigger: {
      trigger: ".contact",
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
    x: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  gsap.from(".contact-form", {
    scrollTrigger: {
      trigger: ".contact",
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
    },
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.2,
  });
}

// Skill bars animation
function initSkillBars() {
  gsap.utils.toArray(".skill-bar").forEach((bar) => {
    const level = bar.getAttribute("data-level");

    ScrollTrigger.create({
      trigger: bar,
      start: "top 80%",
      onEnter: () => {
        gsap.to(bar, {
          width: `${level}%`,
          duration: 2,
          ease: "power2.out",
        });
      },
    });
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileMenuOverlay = document.querySelector(".mobile-menu-overlay");
  const mobileMenuClose = document.querySelector(".mobile-menu-close");
  const body = document.body;

  function openMobileMenu() {
    console.log("Opening mobile menu");
    hamburger.classList.add("active");
    mobileMenu.classList.add("active");
    mobileMenuOverlay.classList.add("active");
    body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    console.log("Closing mobile menu");
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("active");
    mobileMenuOverlay.classList.remove("active");
    body.style.overflow = "";
  }

  // Toggle mobile menu
  function toggleMobileMenu() {
    if (mobileMenu.classList.contains("active")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (hamburger) {
    hamburger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log("Hamburger clicked");
      toggleMobileMenu();
    });
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log("Close button clicked");
      closeMobileMenu();
    });
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log("Overlay clicked");
      closeMobileMenu();
    });
  }

  // Close mobile menu when clicking on links
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".mobile-menu a");
    if (link) {
      // Allow the link to work first, then close the menu
      setTimeout(() => {
        closeMobileMenu();
      }, 100);
    }
  });

  // Close mobile menu on escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  // Prevent clicks inside mobile menu from closing it
  mobileMenu.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

// Form handlers
function initFormHandlers() {
  // Contact form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
  }

  // Work item buttons
  document.querySelectorAll(".work-item button").forEach((button) => {
    button.addEventListener("click", handleWorkClick);
  });

  // Hero CTA buttons
  document.querySelectorAll(".hero-cta button").forEach((button) => {
    button.addEventListener("click", handleHeroClick);
  });
}

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.querySelector('input[type="email"]').value;

  if (email) {
    showNotification("Thank you! I'll get back to you soon.", "success");
    form.reset();
  } else {
    showNotification("Please enter a valid email address.", "error");
  }
}

function handleWorkClick(e) {
  const projectTitle = e.target
    .closest(".work-item")
    .querySelector("h3").textContent;
  showNotification(`Opening ${projectTitle}...`, "info");
}

function handleHeroClick(e) {
  const buttonText = e.target.textContent.trim();

  if (buttonText.includes("Work")) {
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: "#work", offsetY: 80 },
      ease: "power3.out",
    });
  } else if (buttonText.includes("Reel")) {
    showNotification("Opening demo reel...", "info");
  }
}

// Smooth scrolling
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: { y: target, offsetY: 80 },
          ease: "power3.out",
        });
      }
    });
  });
}

// Parallax effects
function initParallaxEffects() {
  gsap.utils.toArray(".floating-element").forEach((element, index) => {
    gsap.to(element, {
      y: -100,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "#10b981"
            : type === "error"
            ? "#ef4444"
            : "#6366f1"
        };
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // Animate in
  gsap.to(notification, {
    x: 0,
    duration: 0.3,
    ease: "power2.out",
  });

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    gsap.to(notification, {
      x: 400,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => notification.remove(),
    });
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      gsap.to(notification, {
        x: 400,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => notification.remove(),
      });
    }
  }, 5000);
}

// Performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(() => {
  // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener("scroll", optimizedScrollHandler);

// Preload critical resources
function preloadResources() {
  const criticalImages = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop",
  ];

  criticalImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize preloading
preloadResources();

// Add loading animation to page
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Error handling
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error);
});

// Add CSS for notifications and additional styles
const additionalStyles = `
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }

    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }

    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .nav-link.active {
        color: #6366f1;
    }

    .nav-link.active::after {
        width: 100%;
    }

    body.menu-open {
        overflow: hidden;
    }

    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }

    .loaded {
        animation: fadeIn 0.5s ease-in;
    }
`;

// Inject additional styles
const styleSheet = document.createElement("style");
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
