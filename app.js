// Typewriter Effect Configuration
const typed = new Typed(".typewriter-text", {
  strings: ["Full Stack Developer"],
  typeSpeed: 80, // Typing speed in ms (reduced for better UX)
  backSpeed: 50, // Backspacing speed (faster than typing)
  startDelay: 500, // Delay before typing starts
  backDelay: 1500, // Delay before backspacing
  loop: true, // Infinite animation
  showCursor: true, // Show blinking cursor
  cursorChar: "|", // Custom cursor character
  smartBackspace: true, // Only backspace what was typed
});

// Mobile Menu Toggle
const menuIcon = document.querySelector("#menu-icon, .menu-toggle");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

if (menuIcon) {
  menuIcon.addEventListener("click", () => {
    const isExpanded = menuIcon.getAttribute("aria-expanded") === "true";
    menuIcon.setAttribute("aria-expanded", !isExpanded);
    menuIcon.classList.toggle("bx-x"); // Toggles close icon
    navbar.classList.toggle("active"); // Toggles menu visibility
  });
}

// Close menu when clicking any link (mobile)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuIcon) {
      menuIcon.setAttribute("aria-expanded", "false");
      menuIcon.classList.remove("bx-x");
    }
    navbar.classList.remove("active");
  });
});

// Active Section Highlighting
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY + 200; // Adding buffer

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      // Remove active class from all links
      navLinks.forEach((link) => link.classList.remove("active"));

      // Add active class to current section's link
      document
        .querySelector(`.navbar a[href*=${sectionId}]`)
        .classList.add("active");

      // Update URL hash (optional)
      history.replaceState(null, null, `#${sectionId}`);
    }
  });
});

// Close mobile menu when scrolling
window.addEventListener("scroll", () => {
  if (navbar.classList.contains("active")) {
    if (menuIcon) {
      menuIcon.setAttribute("aria-expanded", "false");
      menuIcon.classList.remove("bx-x");
    }
    navbar.classList.remove("active");
  }
});
