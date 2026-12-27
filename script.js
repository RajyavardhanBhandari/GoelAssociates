(() => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menu.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(el => observer ? observer.observe(el) : el.classList.add("is-visible"));

  // Duplicate marquee tracks for a seamless continuous loop; pause on hover/focus via CSS.
  document.querySelectorAll(".marquee-track").forEach(track => {
    const original = Array.from(track.children);
    original.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  });

  const form = document.querySelector("#contact-form");
  const note = document.querySelector("#form-note");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Legal enquiry — Goel Associates");
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
      "\nMatter: " + data.get("matter") + "\n\nOverview:\n" + data.get("message") +
      "\n\nPlease note: this is an initial enquiry and not confidential communication."
    );
    if (note) note.textContent = "Opening your email app with a prepared enquiry. No information is stored by this website.";
    window.location.href = "mailto:contact@goelassociates.example?subject=" + subject + "&body=" + body;
  });
})();