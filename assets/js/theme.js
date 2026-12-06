const themeButton = document.getElementById("theme-toggle");

function setDarkTheme(enabled) {
  document.documentElement.classList.toggle("dark", enabled);
  themeButton.setAttribute("aria-pressed", String(enabled));
}

try {
  setDarkTheme(localStorage.getItem("theme") === "dark");
} catch {
  setDarkTheme(false);
}

themeButton.addEventListener("click", () => {
  const enabled = !document.documentElement.classList.contains("dark");
  setDarkTheme(enabled);
  try {
    localStorage.setItem("theme", enabled ? "dark" : "light");
  } catch {
    // The current page can still change theme when storage is unavailable.
  }
});
