(() => {
  const storageKey = "theme";
  const root = document.body;
  const toggle = document.getElementById("theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const stored = () => {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  };

  const apply = (theme) => {
    const dark = theme === "dark";
    root.classList.toggle("dark", dark);
    toggle.textContent = dark ? "[ dark ]" : "[ light ]";
    toggle.setAttribute("aria-pressed", String(dark));
  };

  const initial = stored() || (media.matches ? "dark" : "light");
  apply(initial);

  toggle.addEventListener("click", () => {
    const next = root.classList.contains("dark") ? "light" : "dark";
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage failures; theme still works for this session.
    }
    apply(next);
  });
})();
