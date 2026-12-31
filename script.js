const roles = [
  "Java Developer.",
  "BSIS Student @ CMDI.",
  "Full Stack Developer.",
  "TESDA NC II Passer.",
  "System Builder.",
  "AI-Powered Coder."
];

const typewriter = document.getElementById("typewriter");
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  if (!typewriter) return;
  const role = roles[roleIndex];

  if (!deleting) {
    characterIndex++;
    typewriter.textContent = role.slice(0, characterIndex);
    if (characterIndex === role.length) {
      deleting = true;
      window.setTimeout(typeRole, 1500);
      return;
    }
  } else {
    characterIndex--;
    typewriter.textContent = role.slice(0, characterIndex);
    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  window.setTimeout(typeRole, deleting ? 42 : 72);
}

function runIntro() {
  const intro = document.getElementById("page-intro");
  const fill = intro?.querySelector(".intro-bar-fill");
  if (!intro || !fill) return;

  const freshFill = fill.cloneNode(true);
  fill.replaceWith(freshFill);
  intro.classList.remove("fade-out");
  window.setTimeout(() => intro.classList.add("fade-out"), 950);
}

document.addEventListener("DOMContentLoaded", () => {
  runIntro();
  window.setTimeout(typeRole, 1000);

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(
    ".section-title, .title-line, .section-desc, .about-copy, .stat-card, " +
    ".edu-card, .project-card, .tool-card, .contact-grid > *, .hero-badge, " +
    ".hero h1, .hero-role, .hero-desc, .hero-actions"
  ).forEach((element, index) => {
    if (element.closest(".hero")) {
      element.classList.add("reveal-fade");
    } else if (element.classList.contains("about-copy")) {
      element.classList.add("reveal-left");
    } else if (element.classList.contains("stat-card") || element.classList.contains("contact-grid")) {
      element.classList.add("reveal-right");
    } else {
      element.classList.add("reveal-up");
      element.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
    }
    revealObserver.observe(element);
  });

  const progress = document.querySelector(".scroll-progress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${percent}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  toggle?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });

  links?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links a").forEach((link) => link.classList.remove("active"));
      document.querySelector(`.nav-links a[href="#${entry.target.id}"]`)?.classList.add("active");
    });
  }, { threshold: 0.45 });

  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) window.setTimeout(runIntro, 50);
  });

  const human = document.getElementById("photoHuman");
  const robot = document.getElementById("photoRobot");
  if (human && robot) {
    let onHuman = true;
    window.setInterval(() => {
      const leaving = onHuman ? human : robot;
      const entering = onHuman ? robot : human;

      leaving.classList.remove("is-active");
      leaving.classList.add("glitch-out");

      window.setTimeout(() => {
        entering.classList.add("glitch-in", "is-active");
      }, 180);

      window.setTimeout(() => {
        leaving.classList.remove("glitch-out");
        entering.classList.remove("glitch-in");
        onHuman = !onHuman;
      }, 520);
    }, 3600);
  }
});
