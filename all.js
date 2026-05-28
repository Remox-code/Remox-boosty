const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => {
nav.classList.toggle("active");
});

// SCROLL ANIM
document.addEventListener("scroll", () => {
    document.querySelectorAll(".scroll-anim").forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add("visible");
        }
    });
});