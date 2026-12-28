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
