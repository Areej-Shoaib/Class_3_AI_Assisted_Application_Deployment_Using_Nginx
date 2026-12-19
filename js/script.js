/* =========================================================
   1. APPLY SAVED THEME IMMEDIATELY
   Runs before the page is drawn, so there is no flash.
   The choice is stored in localStorage under "theme".
   ========================================================= */
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

/* Everything below needs the page elements, so wait for the DOM */
document.addEventListener("DOMContentLoaded", () => {

  /* =========================================================
     2. DARK MODE TOGGLE
     ========================================================= */
  const themeToggle = document.getElementById("themeToggle");

  // Show the right icon for the current theme
  function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light"); // remember light mode
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");  // remember dark mode
    }
    updateThemeIcon();
  });

  updateThemeIcon();

  /* =========================================================
     3. MOBILE MENU (hamburger)
     ========================================================= */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu after a link is tapped on mobile
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* =========================================================
     4. CONTACT FORM VALIDATION
     There is no backend, so we only check the fields and
     show a confirmation message.
     ========================================================= */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the page from reloading

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Check each field and show a clear error
    if (!name || !email || !message) {
      showStatus("Fill in your name, email and message.", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showStatus("Enter a valid email address, like you@example.com.", "error");
      return;
    }

    showStatus(`Thanks, ${name}! Your message has been sent.`, "success");
    form.reset();
  });

  function showStatus(text, type) {
    status.textContent = text;
    status.className = "form-status " + type;
  }

  /* =========================================================
     5. FOOTER YEAR (updates automatically)
     ========================================================= */
  document.getElementById("year").textContent = new Date().getFullYear();
});
