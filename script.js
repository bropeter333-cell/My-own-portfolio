document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // 1. PAGE LOADER INITIALIZATION
  // ==========================================================================
  const loader = document.getElementById("loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
          loader.style.display = "none";
        }, 600);
      }, 500); // Small delay to guarantee visual smoothness
    });
  }

  // ==========================================================================
  // 2. THEME STORAGE ENGINE & ACCELERATED TRANSITIONS
  // ==========================================================================
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;

  // Retrieve previous or set default layout
  const currentTheme = localStorage.getItem("theme") || "dark";
  htmlElement.setAttribute("data-theme", currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const targetTheme =
        htmlElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlElement.setAttribute("data-theme", targetTheme);
      localStorage.setItem("theme", targetTheme);
    });
  }

  // ==========================================================================
  // 3. CURSOR GLOW COORDINATES ENGINE (DESKTOP INTERACTION)
  // ==========================================================================
  const cursorGlow = document.getElementById("cursor-glow");
  if (cursorGlow) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });

    // Expand glow on interactive buttons
    const interactiveElements = document.querySelectorAll(
      "a, button, .project-card, .skill-card",
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorGlow.style.width = "450px";
        cursorGlow.style.height = "450px";
      });
      el.addEventListener("mouseleave", () => {
        cursorGlow.style.width = "300px";
        cursorGlow.style.height = "300px";
      });
    });
  }

  // ==========================================================================
  // 4. HAMBURGER NAVIGATION DRAWER & SMOOTH SCROLLING
  // ==========================================================================
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navItems = document.querySelectorAll(".nav-item");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // ==========================================================================
  // 5. STICKY GLASSMORPHIC NAVBAR & PROGRESS TRACKER
  // ==========================================================================
  const mainHeader = document.getElementById("main-header");
  const scrollProgress = document.getElementById("scroll-progress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    // Progress Bar Update
    if (scrollProgress && documentHeight > 0) {
      const progress = (scrollTop / documentHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }

    // Header Transformation
    if (mainHeader) {
      if (scrollTop > 50) {
        mainHeader.classList.add("scrolled");
      } else {
        mainHeader.classList.remove("scrolled");
      }
    }
  });

  // ==========================================================================
  // 6. DYNAMIC ACTIVE MENU HIGHLIGHT DURING CONTAINER TRAVERSAL
  // ==========================================================================
  const sections = document.querySelectorAll("section");

  const highlightNav = () => {
    let scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document
          .querySelector(`.nav-links a[href*=${sectionId}]`)
          ?.classList.add("active");
      } else {
        document
          .querySelector(`.nav-links a[href*=${sectionId}]`)
          ?.classList.remove("active");
      }
    });
  };
  window.addEventListener("scroll", highlightNav);

  // ==========================================================================
  // 7. HIGH-PERFORMANCE INTERSECTION REVEAL ENGINE (LAZY LOAD MOTIONS)
  // ==========================================================================
  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right",
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // Trigger skill bar scaling inside current container
          if (entry.target.classList.contains("skill-card")) {
            const progressBar = entry.target.querySelector(".progress-bar");
            if (progressBar) {
              progressBar.style.width =
                progressBar.getAttribute("data-progress");
            }
          }

          // Keep performance optimal: stop listening once animated
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================================================
  // 8. LAZY DIGITAL TYPING SIMULATOR (HERO PANEL)
  // ==========================================================================
  const typingTarget = document.getElementById("typing-target");
  if (typingTarget) {
    const strings = [
      "Frontend Architect",
      "Creative Designer",
      "Performance Engineer",
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentString = strings[stringIndex];
      if (isDeleting) {
        typingTarget.textContent = currentString.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingTarget.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
      }

      let typingSpeed = isDeleting ? 40 : 100;

      if (!isDeleting && charIndex === currentString.length) {
        typingSpeed = 2000; // Delay when full word is completed
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        typingSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typingSpeed);
    };

    // Init typing cycle after landing preloader vanishes
    setTimeout(type, 1200);
  }

  // ==========================================================================
  // 9. METRIC ACCUMULATION ENGINE (LAZY COUNTERS)
  // ==========================================================================
  const statNums = document.querySelectorAll(".stat-num");

  const countUp = (element) => {
    const target = +element.getAttribute("data-target");
    let count = 0;
    const speed = target / 40; // Maintain consistent total animation timeframe

    const updateCount = () => {
      count += speed;
      if (count < target) {
        element.textContent = Math.floor(count);
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = target;
      }
    };
    updateCount();
  };

  const statsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 },
  );

  statNums.forEach((num) => statsObserver.observe(num));

  // ==========================================================================
  // 10. FILTERABLE GALLERY MODULE (PORTFOLIO INTERFACES)
  // ==========================================================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Adjust highlighting state classes
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.classList.remove("hide");
          // Force reveal engine to re-process metrics
          setTimeout(() => card.classList.add("active"), 10);
        } else {
          card.classList.add("hide");
          card.classList.remove("active");
        }
      });
    });
  });

  // ==========================================================================
  // 11. CLICK RIPPLE TRIGGER ENGINE
  // ==========================================================================
  const rippleButtons = document.querySelectorAll(".ripple-btn");

  rippleButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;

      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // ==========================================================================
  // 12. PARALLAX EFFECTS ON SYSTEM TRAVERSAL
  // ==========================================================================
  const parallaxBg = document.querySelector(".hero-parallax-bg");
  window.addEventListener("scroll", () => {
    if (parallaxBg) {
      let offset = window.pageYOffset;
      // Shift bg speed slower than window to mimic spatial depth
      parallaxBg.style.transform = `translateY(${offset * 0.4}px)`;
    }
  });

  // ==========================================================================
  // 13. BACK-TO-TOP TRIGGER
  // ==========================================================================
  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (backToTop) {
      if (window.scrollY > 600) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ==========================================================================
  // 14. CONTACT FORM ACTION & CLIENT-SIDE VALIDATION
  // ==========================================================================
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector(".form-submit-btn");
      const originalText = submitBtn.textContent;

      // Simulating API loading state
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = "Message Sent!";
        submitBtn.style.background =
          "linear-gradient(135deg, #10B981 0%, #059669 100%)";

        setTimeout(() => {
          contactForm.reset();
          submitBtn.textContent = originalText;
          submitBtn.style.background = "";
          submitBtn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }
});
