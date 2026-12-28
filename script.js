
// Wait until the page is ready
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("click", event => {
      if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Dark and light theme
  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    const isLight = theme === "light";

    document.body.classList.toggle("light-theme", isLight);

    if (themeToggle) {
      themeToggle.textContent = isLight ? "☾" : "☼";
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  const savedTheme = localStorage.getItem("portfolioTheme");
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.body.classList.contains("light-theme");
      const newTheme = isLight ? "dark" : "light";

      applyTheme(newTheme);
      localStorage.setItem("portfolioTheme", newTheme);
    });
  }

  // Typing animation
  const typingText = document.getElementById("typingText");

  if (typingText) {
    const phrases = [
      "Full-Stack Developer",
      "Web Developer",
      "Problem Solver",
      "Creative Builder"
    ];

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentPhrase = phrases[phraseIndex];

      if (!deleting) {
        characterIndex++;
        typingText.textContent = currentPhrase.substring(
          0,
          characterIndex
        );

        if (characterIndex === currentPhrase.length) {
          deleting = true;
          setTimeout(typeEffect, 1400);
          return;
        }
      } else {
        characterIndex--;
        typingText.textContent = currentPhrase.substring(
          0,
          characterIndex
        );

        if (characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(typeEffect, deleting ? 45 : 85);
    }

    typeEffect();
  }

  // Reveal elements while scrolling
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // Highlight current navigation section
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navItems.forEach(link => {
              const isActive =
                link.getAttribute("href") === `#${entry.target.id}`;

              link.classList.toggle("active", isActive);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  // Contact form: open the visitor's email application
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm && formNote) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        formNote.textContent = "Please complete all fields.";
        return;
      }

      const subject = encodeURIComponent(
        `Portfolio message from ${name}`
      );

      const body = encodeURIComponent(
        `Hello Samuel,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
      );

      formNote.textContent =
        "Opening your email application. Please send the prepared email.";

      window.location.href =
        `mailto:samiabebe418@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Current year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Profile photo fallback
  const profilePhoto = document.querySelector(".profile-photo");
  const photoFallback = document.getElementById("photoFallback");

  if (profilePhoto && photoFallback) {
    profilePhoto.addEventListener("error", () => {
      profilePhoto.style.display = "none";
      photoFallback.style.display = "grid";
    });

    profilePhoto.addEventListener("load", () => {
      photoFallback.style.display = "none";
    });

    // Handle cached images
    if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
      photoFallback.style.display = "none";
    }
  }
});
