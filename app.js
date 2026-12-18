(function () {
  const THEME_KEY = "cleansheet_theme_v1";
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function applyTheme(mode) {
    if (mode === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    if (themeBtn) themeBtn.textContent = mode === "dark" ? "LIGHT" : "DARK";
    try { localStorage.setItem(THEME_KEY, mode); } catch {}
  }

  const saved = (() => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } })();
  applyTheme(saved === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Interactive Monthly / Annual billing toggle
  const billBtns = document.querySelectorAll("[data-billing]");
  const priceEls = document.querySelectorAll("[data-monthly][data-annual]");
  billBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-billing");
      billBtns.forEach((b) => b.classList.toggle("active", b === btn));
      priceEls.forEach((el) => {
        el.textContent = mode === "annual" ? el.getAttribute("data-annual") : el.getAttribute("data-monthly");
      });
    });
  });

  // Interactive Changelog tag filter
  const filterBtns = document.querySelectorAll("[data-filter]");
  const logRows = document.querySelectorAll(".log-row[data-category]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      logRows.forEach((row) => {
        const match = cat === "all" || row.getAttribute("data-category") === cat;
        row.classList.toggle("hidden", !match);
      });
    });
  });
})();
