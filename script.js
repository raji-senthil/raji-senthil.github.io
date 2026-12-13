// Mobile menu toggle
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => menu.classList.remove("open"))
);

// Reveal sections on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// If a screenshot is missing, show a neat placeholder instead of a broken image
document.querySelectorAll(".shots img").forEach((img) => {
  img.addEventListener("error", () => {
    const box = document.createElement("div");
    box.className = "ph";
    box.textContent = "Screenshot coming soon";
    img.replaceWith(box);
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
