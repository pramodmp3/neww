document.addEventListener("DOMContentLoaded", () => {
  // =======================================
  // --- 1. NAVBAR LOGIC (Hamburger and Mobile Dropdowns) ---
  // =======================================
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const dropdownItems = document.querySelectorAll(
    ".nav-links .has-dropdown > a"
  );
  // Helper function to check if we are in mobile view based on the hamburger icon's CSS display property
  const isMobile = () => window.getComputedStyle(hamburger).display === "flex";

  if (hamburger && navLinks) {
    // A. Main Mobile Menu Toggle
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      hamburger.classList.toggle("active");
    });

    // B. Mobile Dropdown Toggle for 'has-dropdown' items (Products, About Us)
    dropdownItems.forEach((link) => {
      link.addEventListener("click", (e) => {
        if (isMobile()) {
          e.preventDefault();

          const parentLi = link.closest("li");
          const dropdownMenu = parentLi.querySelector(".dropdown-menu");

          if (dropdownMenu) {
            // Close all other open nested menus
            document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
              if (menu !== dropdownMenu) {
                menu.classList.remove("show");
              }
            });

            // Toggle the 'show' class for the clicked dropdown menu
            dropdownMenu.classList.toggle("show");
          }
        }
      });
    });

    // C. Close the mobile menu when a simple link is clicked
    const simpleLinks = document.querySelectorAll(
      "#navLinks > li a:not(.has-dropdown > a)"
    );

    simpleLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (isMobile() && navLinks.classList.contains("show")) {
          setTimeout(() => {
            navLinks.classList.remove("show");
            hamburger.classList.remove("active");
            document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
              menu.classList.remove("show");
            });
          }, 300);
        }
      });
    });
  } // End if (hamburger && navLinks)

  // =======================================
  // --- 2. FAQ ACCORDION LOGIC (The Fix) ---
  // =======================================
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    // Attaches the event listener to the question header
    question.addEventListener("click", () => {
      // Determine if the clicked item is currently open
      const isOpen = item.classList.contains("open");

      // Close all other open items to ensure only one is expanded at a time
      document.querySelectorAll(".faq-item.open").forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove("open");
        }
      });

      // Toggle the 'open' class on the clicked item
      // The 'open' class triggers the transition (max-height change) in the CSS
      item.classList.toggle("open", !isOpen);
    });
  });

  // =======================================
  // --- 3. FOOTER JAVASCRIPT (Current Year) ---
  // =======================================
  const copyrightBar = document.querySelector(".copyright-bar p");
  if (copyrightBar) {
    const currentYear = new Date().getFullYear();
    // Finds the last four digits (assuming a copyright year) and replaces it
    copyrightBar.innerHTML = copyrightBar.innerHTML.replace(
      /(\d{4})/,
      currentYear
    );
  }
});
