//dark mode shenanigans
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;//got this code online idk how it works
  if (dark) {
    document.documentElement.classList.add("dark");
  }
})();

document.addEventListener("click", function (event) {
  if (!event.target.closest("#theme-toggle")) {
    return;
  }
  const isDark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) {}
});
