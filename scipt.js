// Cursor Moving Effect
let dot = document.getElementById("cursor-dot");

    window.addEventListener("mousemove", function(dets) {
        dot.style.left = dets.clientX +"px";
        dot.style.top = dets.clientY + "px";
    });

    const ring = document.getElementById("cursor-ring");

window.addEventListener("mousemove", (e) => {
    ring.style.left = e.clientX + "px";
    ring.style.top = e.clientY + "px";
});


// Fade In Effect (Tabs Section)
const section = document.getElementById("tabs");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if (entry.isIntersecting) {
      section.classList.remove("opacity-0", "translate-y-6");
      section.classList.add("opacity-100", "translate-y-0");
    }

  });
}, {
  threshold: 1.0
});

observer.observe(section);
