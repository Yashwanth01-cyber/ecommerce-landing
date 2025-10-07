document.addEventListener("DOMContentLoaded", function () {
  // Dark Mode Toggle with LocalStorage
  const toggleBtn = document.getElementById("toggleMode");
  if (toggleBtn) {
    // Load saved mode
    if (localStorage.getItem("darkMode") === "enabled") {
      document.body.classList.add("dark-mode");
    }

    toggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("darkMode", "enabled");
      } else {
        localStorage.setItem("darkMode", "disabled");
      }
    });
  }

  // Newsletter Form Validation
  const form = document.getElementById("newsletterForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("emailInput").value.trim();
      const message = document.getElementById("formMessage");

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "❌ Please enter a valid email address.";
        message.style.color = "red";
      } else {
        message.textContent = "✅ Thank you for subscribing!";
        message.style.color = "lightgreen";
        form.reset();
      }
    });
  }

  // Navbar background change on scroll
  const navbar = document.querySelector(".premium-navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }
});
