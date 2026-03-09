const burger = document.querySelector(".burger");
const mobileMenu = document.getElementById("mobileMenu");
const closeBtn = document.getElementById("menuClose");

// Safely toggle the mobile menu
if (burger && mobileMenu) {
  burger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });
}

// Safely close the mobile menu (only runs if you actually add a close button to your HTML)
if (closeBtn && mobileMenu) {
  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
}

// Handle the scroll and load animations
document.addEventListener('DOMContentLoaded', () => {
  // Select all the text blocks and boxes you want to animate
  const elementsToAnimate = document.querySelectorAll(`
    .hero-title, .hero-desc, .hero-buttons, .about-card,
    .header-group, .bento-item, 
    .events-header, .marquee-tile, 
    .gallery-header, .gallery-item, 
    .execom-header, .team-card, 
    .footer-grid > div
  `);
  
  // 1. Apply the base hidden class to all selected elements
  elementsToAnimate.forEach(el => el.classList.add('fade-in-up'));

  // 2. Set up the Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Stops observing once the animation runs
      }
    });
  }, { 
    threshold: 0.1, 
    rootMargin: "0px 0px -50px 0px" 
  });

  // 3. THE FIX: Add a tiny 50-millisecond delay before observing.
  // This forces the browser to render the "hidden" state first, making the animation work on refresh.
  setTimeout(() => {
    elementsToAnimate.forEach(el => observer.observe(el));
  }, 50);
});// Handle the scroll and load animations
document.addEventListener('DOMContentLoaded', () => {
  // Select all the text blocks and boxes you want to animate
  const elementsToAnimate = document.querySelectorAll(`
    .hero-title, .hero-desc, .hero-buttons, .about-card,
    .header-group, .bento-item, 
    .events-header, .marquee-tile, 
    .gallery-header, .gallery-item, 
    .execom-header, .team-card, 
    .footer-grid > div
  `);
  
  // 1. Apply the base hidden class to all selected elements
  elementsToAnimate.forEach(el => el.classList.add('fade-in-up'));

  // 2. Set up the Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
        observer.unobserve(entry.target); // Stops observing once the animation runs
      }
    });
  }, { 
    threshold: 0.1, 
    rootMargin: "0px 0px -50px 0px" 
  });

  // 3. THE FIX: Add a tiny 50-millisecond delay before observing.
  // This forces the browser to render the "hidden" state first, making the animation work on refresh.
  setTimeout(() => {
    elementsToAnimate.forEach(el => observer.observe(el));
  }, 50);
});