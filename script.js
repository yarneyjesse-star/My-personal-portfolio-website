// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
}

// Display the current year automatically
document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Simple contact form validation and feedback.
// This demonstration does not send or store form submissions.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();
    const feedback = document.querySelector("#form-feedback");

    if (!name || !email || !message) {
      feedback.textContent = "Please complete all fields before preparing your message.";
      return;
    }

    feedback.textContent = `Thank you, ${name}. Your details have been checked. This demo form does not send messages yet.`;
    contactForm.reset();
  });
}
