// ===================================
// Hamburger Menu Toggle
// ===================================
const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Toggle menu on hamburger click
hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when clicking on a nav link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerBtn.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target)) {
    hamburgerBtn.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===================================
// Scroll Reveal Animation
// ===================================
const revealElements = document.querySelectorAll(".reveal");

// Intersection Observer options
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

// Intersection Observer callback
const observerCallback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      // Optional: stop observing after animation
      // observer.unobserve(entry.target);
    }
  });
};

// Create observer
const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observe all reveal elements
revealElements.forEach((element) => {
  observer.observe(element);
});

// ===================================
// Smooth Scrolling for Navigation Links
// ===================================
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const navHeight = navbar.offsetHeight;
      const targetPosition = targetSection.offsetTop - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Simple validation
  if (name && email && message) {
    // Di sini Anda biasanya akan mengirim data ke server
    // Untuk saat ini, kita hanya akan menampilkan peringatan
    alert(
      "Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.",
    );

    // Reset form
    contactForm.reset();
  } else {
    alert("Mohon lengkapi semua field.");
  }
});

// ===================================
// Performance Optimization
// ===================================

// Pemuatan gambar secara bertahap (untuk browser yang tidak mendukung pemuatan bertahap bawaan)  
if ("loading" in HTMLImageElement.prototype) {
  // Browser supports native lazy loading
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.src = img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// ===================================
// Initial Animation on Page Load
// ===================================
window.addEventListener("load", () => {
// Tambahkan sedikit penundaan untuk memastikan animasi awal berjalan lancar
  setTimeout(() => {
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
      heroContent.classList.add("active");
    }
  }, 100);
});
