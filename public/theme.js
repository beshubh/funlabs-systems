// Light and dark mode. The choice is stored per browser; until it is made, the system setting decides.
(() => {
  const root = document.documentElement;
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const BG = { light: "#f4f0e8", dark: "#111216" };

  const current = () => root.dataset.theme || (dark.matches ? "dark" : "light");

  function paint() {
    const t = current();
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute("content", root.dataset.theme ? BG[t] : m.media.includes("dark") ? BG.dark : BG.light);
    for (const b of document.querySelectorAll(".theme-toggle")) {
      const next = t === "dark" ? "light" : "dark";
      b.setAttribute("aria-label", `Switch to ${next} mode`);
      b.title = `Switch to ${next} mode`;
    }
  }

  for (const b of document.querySelectorAll(".theme-toggle")) {
    b.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
  }
  dark.addEventListener("change", paint);
  paint();
})();
