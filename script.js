// Hero Text Animation
window.addEventListener("DOMContentLoaded", () => {
  const heroTextElements = document.querySelectorAll(".hero-text");
  heroTextElements.forEach((el, index) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "all 0.8s ease-out";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, 300 + index * 300);
  });
});

// Animate Cards on Scroll
const animateCards = document.querySelectorAll(".animate-card");
const observerOptions = { root: null, rootMargin: "0px", threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
      entry.target.style.transition = "all 0.8s ease-out";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
animateCards.forEach(el => observer.observe(el));

// Smooth Scroll for Navbar
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function(e) {
    const target = this.getAttribute("href");
    if (target.startsWith("#")) {
      e.preventDefault();
      document.querySelector(target).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Navbar Shadow on Scroll & Back-to-Top Button
const navbar = document.querySelector(".navbar");
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) navbar.classList.add("navbar-scrolled");
  else navbar.classList.remove("navbar-scrolled");

  if (window.scrollY > 600) backToTopBtn.style.display = "block";
  else backToTopBtn.style.display = "none";
});

// Back-to-Top click
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
