document.addEventListener("DOMContentLoaded", () => {

  const navLinks = document.querySelectorAll(".nav-link");

  const sections = ["home", "about", "projects", "skills", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  history.scrollRestoration = "manual";

  // Return to Home when refreshing.
  const navigation = performance.getEntriesByType("navigation")[0];

  if (navigation && navigation.type === "reload") {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }

  function updateActiveNavigation() {

    if (sections.length === 0) return;

    let currentSection = "home";

    // Home is active at the top.
    if (window.scrollY >= 150) {
      sections.forEach(section => {
        if (section.getBoundingClientRect().top <= 150) {
          currentSection = section.id;
        }
      });
    }

    // Contact is active at the bottom.
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5
    ) {
      currentSection = sections[sections.length - 1].id;
    }

    // Update the URL while scrolling.
    const newHash = "#" + currentSection;

    if (window.location.hash !== newHash) {
      history.replaceState(null, "", newHash);
    }

    // Update the navbar.
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === newHash;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavigation);
  window.addEventListener("resize", updateActiveNavigation);

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      setTimeout(updateActiveNavigation, 400);
    });
  });

  updateActiveNavigation();

});

