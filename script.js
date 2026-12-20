// Mobile menu toggle
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// Draw the kolam dot grid (pulli) behind the pattern
const dots = document.querySelector(".kolam .dots");
const NS = "http://www.w3.org/2000/svg";
for (let r = 0; r < 5; r++) {
  for (let c = 0; c < 5; c++) {
    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", 30 + c * 35);
    dot.setAttribute("cy", 30 + r * 35);
    dot.setAttribute("r", 4);
    dots.appendChild(dot);
  }
}

// Highlight the current section in the sidebar
const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

// If a screenshot is missing, show a placeholder instead of a broken image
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
