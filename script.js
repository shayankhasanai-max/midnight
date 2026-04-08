const loader = document.getElementById("loader");
const reveals = document.querySelectorAll(".reveal");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const testimonialTrack = document.getElementById("testimonialTrack");

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 900);
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((item) => revealObserver.observe(item));

// Subtle auto-scroll loop for testimonials.
let testimonialOffset = 0;
function animateTestimonials() {
  if (window.innerWidth < 760) return;
  testimonialOffset += 0.35;
  if (testimonialOffset > testimonialTrack.scrollWidth / 2) {
    testimonialOffset = 0;
  }
  testimonialTrack.scrollLeft = testimonialOffset;
  requestAnimationFrame(animateTestimonials);
}

testimonialTrack.innerHTML += testimonialTrack.innerHTML;
animateTestimonials();

// Custom cursor glow.
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (event) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});
window.addEventListener("mouseleave", () => {
  cursorGlow.style.opacity = "0";
});

// Background particles.
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  const count = Math.min(120, Math.floor(window.innerWidth / 12));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.5,
    dx: (Math.random() - 0.5) * 0.35,
    dy: (Math.random() - 0.5) * 0.35,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
    gradient.addColorStop(0, "rgba(0, 224, 255, 0.5)");
    gradient.addColorStop(1, "rgba(167, 139, 250, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

resizeCanvas();
createParticles();
drawParticles();

// Demo-only booking form behavior.
const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  button.textContent = "Sent Successfully";
  button.disabled = true;
  setTimeout(() => {
    button.textContent = "Book Now";
    button.disabled = false;
    contactForm.reset();
  }, 1800);
});
