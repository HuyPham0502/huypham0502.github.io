/**
 * Shared Interactive Script for Phạm Anh Huy Portfolio
 * - Top Scroll Progress Bar
 * - Typewriter Effect ("VLM, MoE")
 * - Frozen Navbar ScrollSpy
 */

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initTypewriter();
  initScrollSpy();
});

function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress-bar");
  if (!bar) return;

  function update() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const p = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${p})`;
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initTypewriter() {
  const words = [
    "VLM, MoE",
    "Vision-Language Models",
    "Mixture of Experts",
    "Agentic RAG Systems",
    "PyTorch from Scratch"
  ];

  const el = document.getElementById("typewriter-text");
  if (!el) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 2200;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const sectionHeight = sec.offsetHeight;
      const sectionTop = sec.offsetTop - 140;
      const sectionId = sec.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    if (current) {
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    }
  }, { passive: true });
}
