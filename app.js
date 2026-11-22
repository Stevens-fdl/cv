
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. LIGHT / DARK THEME
  // ==========================================

  const root = document.documentElement;
  const nav = document.querySelector("header nav");

  // Use the saved preference, or detect the system preference.
  const savedTheme = localStorage.getItem("portfolio-theme");

  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  let currentTheme =
    savedTheme || (systemPrefersDark ? "dark" : "light");

  // Theme styles
  const themeStyles = document.createElement("style");

  themeStyles.textContent = `
    html {
      color-scheme: light;
      transition: background-color 0.25s, color 0.25s;
    }

    html[data-theme="dark"] {
      color-scheme: dark;
      background-color: #111111;
      color: #f5f5f5;
    }

    html[data-theme="dark"] body {
      background-color: #111111;
      color: #f5f5f5;
    }

    html[data-theme="dark"] header,
    html[data-theme="dark"] main,
    html[data-theme="dark"] section {
      color: #f5f5f5;
    }

    html[data-theme="dark"] p,
    html[data-theme="dark"] li,
    html[data-theme="dark"] span,
    html[data-theme="dark"] h1,
    html[data-theme="dark"] h2,
    html[data-theme="dark"] h3,
    html[data-theme="dark"] h4 {
      color: inherit;
    }

    html[data-theme="dark"] a:not(.theme-toggle) {
      color: #e5e5e5;
    }

    html[data-theme="dark"] article,
    html[data-theme="dark"] .project-card,
    html[data-theme="dark"] .skill-category {
      background-color: #1c1c1c;
      color: #f5f5f5;
    }

    html[data-theme="dark"] .theme-toggle {
      background-color: #f5f5f5;
      color: #111111;
    }

    /* Keep components consistent with the dark palette instead of
       leaving light-coloured cards and chips scattered on the page. */
    html[data-theme="dark"] .projects-slider,
    html[data-theme="dark"] .skill-tags li,
    html[data-theme="dark"] .skill-tags span,
    html[data-theme="dark"] .language-level,
    html[data-theme="dark"] .slider-button {
      background-color: #1c1c1c;
      border-color: #444444;
      color: #f5f5f5;
    }

    html[data-theme="dark"] .slider-button:hover:not(:disabled) {
      border-color: #e5e5e5;
      background-color: #262626;
    }

    html[data-theme="dark"] .slider-button:disabled {
      color: #8a8a8a;
      border-color: #333333;
    }

    html[data-theme="dark"] .slide-counter {
      color: #a3a3a3;
    }

    html[data-theme="dark"] .timeline-item::before,
    html[data-theme="dark"] .detail-item::before {
      border-color: #111111;
    }

    .theme-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 9px 14px;
      border: 1px solid currentColor;
      border-radius: 6px;
      background-color: #111111;
      color: #ffffff;
      font: inherit;
      font-size: 0.9rem;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .theme-toggle:hover {
      opacity: 0.8;
    }

    .theme-toggle:focus-visible {
      outline: 3px solid #777777;
      outline-offset: 4px;
    }

    @media print {
      .theme-toggle {
        display: none !important;
      }

      html,
      html[data-theme="dark"],
      html[data-theme="dark"] body {
        background: white !important;
        color: black !important;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      html,
      .theme-toggle {
        transition: none;
      }
    }
  `;

  document.head.appendChild(themeStyles);

  // Create the theme button
  if (nav) {
    const themeButton = document.createElement("button");

    themeButton.type = "button";
    themeButton.className = "theme-toggle";
    themeButton.setAttribute("aria-pressed", "false");

    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");

    themeButton.append(icon, label);
    nav.appendChild(themeButton);

    function applyTheme(theme) {
      currentTheme = theme;

      root.dataset.theme = theme;

      const isDark = theme === "dark";

      icon.textContent = isDark ? "☀" : "☾";
      label.textContent = isDark ? "Light mode" : "Dark mode";

      themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );

      themeButton.setAttribute("aria-pressed", String(isDark));

      localStorage.setItem("portfolio-theme", theme);
    }

    themeButton.addEventListener("click", () => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });

    applyTheme(currentTheme);
  }

  // ==========================================
  // 2. PROJECT SLIDER
  // ==========================================

  const slider = document.querySelector(".projects-slider");

  if (slider) {
    const track = slider.querySelector(".slides");
    const slides = Array.from(
      slider.querySelectorAll(".project-slide")
    );

    const prevButton = slider.querySelector('[data-direction="prev"]');
    const nextButton = slider.querySelector('[data-direction="next"]');
    const counter = slider.querySelector(".slide-counter");

    let currentIndex = 0;

    function updateSlider() {
      const slideWidth = 100 / slides.length;

      track.style.transform =
        "translateX(-" + currentIndex * slideWidth + "%)";

      // Only the visible slide is exposed to assistive technology.
      slides.forEach((slide, index) => {
        slide.setAttribute(
          "aria-hidden",
          String(index !== currentIndex)
        );
      });

      counter.textContent =
        "Project " + (currentIndex + 1) + " of " + slides.length;

      prevButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex === slides.length - 1;
    }

    prevButton.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex -= 1;
        updateSlider();
      }
    });

    nextButton.addEventListener("click", () => {
      if (currentIndex < slides.length - 1) {
        currentIndex += 1;
        updateSlider();
      }
    });

    // Left and right arrows also work while focus is inside the slider.
    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" && !prevButton.disabled) {
        prevButton.click();
      } else if (event.key === "ArrowRight" && !nextButton.disabled) {
        nextButton.click();
      }
    });

    updateSlider();
  }

  // ==========================================
  // 3. CONTACT FORM VALIDATION
  // ==========================================

  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    // Create an accessible feedback area.
    const feedback = document.createElement("p");

    feedback.className = "form-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");

    contactForm.appendChild(feedback);

    function showFeedback(message, type) {
      feedback.textContent = message;
      feedback.dataset.type = type;

      feedback.style.marginTop = "12px";
      feedback.style.fontSize = "0.95rem";
      feedback.style.color =
        type === "success" ? "#15803d" : "#dc2626";
    }

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      feedback.textContent = "";

      // Check required fields and HTML validation rules.
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();

        showFeedback(
          "Please check the required fields and enter valid information.",
          "error"
        );

        return;
      }

      // Never pretend that a message was sent.
      const endpoint = contactForm.getAttribute("action");
      const method = (
        contactForm.getAttribute("method") || "get"
      ).toLowerCase();

      if (
        !endpoint ||
        endpoint === "#" ||
        method !== "post"
      ) {
        showFeedback(
          "The contact form is not connected to a message-handling service.",
          "error"
        );

        return;
      }

      const submitButton = contactForm.querySelector(
        'button[type="submit"], input[type="submit"]'
      );

      if (submitButton) {
        submitButton.disabled = true;
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("The server rejected the request.");
        }

        showFeedback(
          "Your message was submitted successfully.",
          "success"
        );

        contactForm.reset();

      } catch (error) {
        showFeedback(
          "Your message could not be sent. Please try again later.",
          "error"
        );

      } finally {
        if (submitButton) {
          submitButton.disabled = false;
        }
      }
    });
  }
});
