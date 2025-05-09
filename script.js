// Set current year in footer
document.getElementById("current-year").textContent = new Date().getFullYear();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Add click event to CTA buttons
const ctaButtons = document.querySelectorAll(".cta-button");
ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("CTA clicked");
    // You can add your own functionality here
    // For example, redirect to a sign-up page
    // window.location.href = '/signup';
  });
});

// Add intersection observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all sections for animation
const sections = document.querySelectorAll("section");
sections.forEach((section) => {
  observer.observe(section);
});

// Add animation class to sections
document
  .querySelectorAll(
    ".features-grid > div, .process-step, .benefit, .stat, .testimonial-card",
  )
  .forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = `opacity 0.5s ease, transform 0.5s ease`;
    el.style.transitionDelay = `${index * 0.1}s`;
  });

// Add animation when elements come into view
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".features-grid > div, .process-step, .benefit, .stat, .testimonial-card",
  );

  const animateOnScroll = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          animateOnScroll.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  animatedElements.forEach((el) => {
    animateOnScroll.observe(el);
  });
});
