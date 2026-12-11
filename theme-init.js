// Runs before the page paints: dark is the default, light only if the visitor chose it.
try {
  if (localStorage.getItem("theme") === "light") document.documentElement.classList.remove("dark");
} catch (e) {
  /* storage unavailable: stay dark */
}
