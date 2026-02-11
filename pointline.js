console.log ("Java Script is Working");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.getElementById9(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active")
    });
});