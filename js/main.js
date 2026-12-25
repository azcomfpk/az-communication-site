// AZ Communication — Interactive Navigation, Reveal & WhatsApp Inquiry
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // WhatsApp Inquiry Form
  const form = document.getElementById("inquiryForm");
  const note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName").value.trim();
      const service = document.getElementById("serviceSelect").value;
      const msg = document.getElementById("custMsg").value.trim();

      const text =
        `Assalam-o-Alaikum AZ Communication,%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Service: ${encodeURIComponent(service)}%0A` +
        `Message: ${encodeURIComponent(msg)}`;

      window.open(`https://wa.me/923000180787?text=${text}`, "_blank", "noopener");
      if (note) {
        note.textContent = "Opening WhatsApp with your message...";
      }
    });
  }
});
```[cite: 11, 16]

### How to Add It on GitHub
1. Open `azcomfpk/az-communication-site` on the **Code** tab[cite: 23].
2. Click **Add file > Create new file**, type `js/main.js`, paste the code above, and click **Commit changes**.
3. Wait for the **github-pages** deployment to turn green, then hard-refresh your site (`Ctrl + Shift + R`)[cite: 23].
