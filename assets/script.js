document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  const navLinks = document.querySelectorAll("[data-page]");
  const pages = document.querySelectorAll(".page");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Small vCard-style page switcher; keeps the reference template's interaction model.
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const target = link.dataset.page;
      navLinks.forEach(item => item.classList.toggle("active", item === link));
      pages.forEach(page => page.classList.toggle("active", page.id === target));
      window.scrollTo({ top: 0, behavior: "smooth" });
      revealVisibleItems();
    });
  });

  // Mobile sidebar contact expansion.
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebarToggle");
  sidebarToggle?.addEventListener("click", () => {
    const opened = sidebar.classList.toggle("contacts-open");
    sidebarToggle.setAttribute("aria-expanded", String(opened));
    sidebarToggle.querySelector("span").textContent = opened ? "Hide Contacts" : "Show Contacts";
  });

  // Gentle scroll/entry reveal; falls back to visible content when unsupported.
  const revealItems = document.querySelectorAll(".reveal");
  function revealVisibleItems() {
    const activePage = document.querySelector(".page.active");
    if (!activePage) return;
    activePage.querySelectorAll(".reveal").forEach((el, index) => {
      el.style.transitionDelay = `${Math.min(index * 55, 220)}ms`;
      requestAnimationFrame(() => el.classList.add("visible"));
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add("visible"));
  }
  revealVisibleItems();
});


// CONTACT FORM SUBMISSION

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = document.getElementById("submit-btn");
        const statusMessage = document.getElementById("form-status");

        submitButton.disabled = true;
        submitButton.querySelector("span").textContent = "Sending...";

        statusMessage.textContent = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                statusMessage.textContent = "Message sent successfully!";
                statusMessage.style.color = "#4ade80";

                contactForm.reset();

            } else {

                statusMessage.textContent = "Unable to send your message. Please try again.";
                statusMessage.style.color = "#f87171";

            }

        } catch (error) {

            statusMessage.textContent = "Something went wrong. Please try again.";
            statusMessage.style.color = "#f87171";

        }

        submitButton.disabled = false;
        submitButton.querySelector("span").textContent = "Send Message";

    });

}
