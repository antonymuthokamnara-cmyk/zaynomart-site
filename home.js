// Toggle dark/light mode
const toggleBtn = document.getElementById("mode-toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Save user preference
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("zaynomart-theme", "dark");
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("zaynomart-theme", "light");
    toggleBtn.textContent = "🌙 blue Mode";
  }
});

// Load saved preference on page load
window.addEventListener("DOMContentLoaded", () => {
  const savedMode = localStorage.getItem("zaynomart-theme");
  if (savedMode === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    toggleBtn.textContent = "🌙 blue Mode";
  }
});
setInterval(createSnowflake, 200);
