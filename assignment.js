const toggleBtn = document.querySelector("#themeToggle");
const savedTheme = localStorage.getItem("theme");

// Apply the saved theme on load. Check if dark mode is preferred, or if explicitly saved.
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️ Toggle Light Mode";
} else if (savedTheme === "light") {
    document.body.classList.remove("dark");
    toggleBtn.textContent = "🌓 Toggle Dark Mode";
} else {
    // If no preference found, check system preferences or default to light mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add("dark");
        toggleBtn.textContent = "☀️ Toggle Light Mode";
    }
}

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️ Toggle Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌓 Toggle Dark Mode";
    }
});
