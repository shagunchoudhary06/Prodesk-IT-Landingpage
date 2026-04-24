// Dark mode
const toggle = document.getElementById("toggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Mobile menu
function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}
