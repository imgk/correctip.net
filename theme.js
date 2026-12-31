// The colour theme: automatic (the device's light or dark), light or dark,
// as the visitor last chose it with the header's button. The choice stays
// in this browser (localStorage; no cookie, nothing sent anywhere). Loaded
// in <head>, before the page is drawn, so a chosen theme shows without a
// flash of the other; the button is wired once the page is read.
(() => {
  const root = document.documentElement;
  const key = "correctip-theme";
  const themes = ["auto", "light", "dark"];
  // the button's words in the page's language (<html lang>)
  const words = {
    en: { theme: "Theme: ", names: { auto: "automatic, as your device", light: "light", dark: "dark" },
      short: { auto: "automatic", light: "light", dark: "dark" }, click: (n) => ". Click for " + n + "." },
    "zh-Hans": { theme: "主题：", names: { auto: "自动，跟随设备", light: "浅色", dark: "深色" },
      short: { auto: "自动", light: "浅色", dark: "深色" }, click: (n) => "。点击切换为" + n + "。" },
    "zh-Hant": { theme: "主題：", names: { auto: "自動，跟隨裝置", light: "淺色", dark: "深色" },
      short: { auto: "自動", light: "淺色", dark: "深色" }, click: (n) => "。按一下切換為" + n + "。" },
  };
  const w = words[root.lang] || words.en;
  let theme = "auto";
  try { theme = localStorage.getItem(key) || "auto"; } catch { /* storage off: automatic */ }
  if (!themes.includes(theme)) theme = "auto";
  const apply = () => {
    if (theme === "auto") delete root.dataset.theme;
    else root.dataset.theme = theme;
  };
  apply();
  addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    if (!button) return;
    const next = () => themes[(themes.indexOf(theme) + 1) % themes.length];
    const show = () => {
      button.dataset.theme = theme;
      button.setAttribute("aria-label", w.theme + w.names[theme]);
      button.title = w.theme + w.names[theme] + w.click(w.short[next()]);
    };
    show();
    button.hidden = false;
    button.addEventListener("click", () => {
      theme = next();
      try {
        if (theme === "auto") localStorage.removeItem(key);
        else localStorage.setItem(key, theme);
      } catch { /* storage off: this page only */ }
      apply();
      show();
    });
  });
})();
