// -----------------------------
// Scroll Reveal Animation
// -----------------------------

const courseRevealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  courseRevealElements.forEach(function (element) {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();