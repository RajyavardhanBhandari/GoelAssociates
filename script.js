(() => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (menu && nav) {
    const closeMenu = () => {
      menu.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    menu.addEventListener("click", () => {
      const isOpen = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    document.addEventListener("click", event => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const observer = !prefersReducedMotion && "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  document.querySelectorAll(".reveal").forEach(el => {
    if (observer) observer.observe(el);
    else el.classList.add("is-visible");
  });

  // Duplicate marquee items for a seamless loop; clones are hidden from assistive technology.
  document.querySelectorAll(".marquee-track").forEach(track => {
    if (track.dataset.cloned === "true") return;
    Array.from(track.children).forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a, button, input, textarea, select").forEach(control => control.setAttribute("tabindex", "-1"));
      track.appendChild(clone);
    });
    track.dataset.cloned = "true";
  });

  const form = document.querySelector("#contact-form");
  const note = document.querySelector("#form-note");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("Legal enquiry — Goel Associates");
      const body = encodeURIComponent(
        "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
        "\nMatter: " + data.get("matter") + "\n\nOverview:\n" + data.get("message") +
        "\n\nPlease note: this is an initial enquiry and not confidential communication."
      );
      if (note) note.textContent = "The enquiry form is ready, but the firm’s verified recipient email has not been configured. Please contact the firm directly until this is set up.";
      if (!"contact@goelassociates.example".endsWith(".example")) window.location.href = "mailto:contact@goelassociates.example?subject=" + subject + "&body=" + body;
    });
  }
})();