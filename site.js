// The words this file shows, in the page's language (<html lang>).
const allWords = {
  en: { copied: "Copied", select: "Select and copy", downloadFor: (s) => "Download for " + s },
  "zh-Hans": { copied: "已复制", select: "请选中后复制", downloadFor: (s) => "下载 " + s + " 版" },
  "zh-Hant": { copied: "已複製", select: "請選取後複製", downloadFor: (s) => "下載 " + s + " 版" },
};
const words = allWords[document.documentElement.lang] || allWords.en;

// Copy buttons for the code blocks.
for (const b of document.querySelectorAll(".code .copy")) {
  const label = b.textContent;
  b.addEventListener("click", async () => {
    const text = b.parentElement.querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = words.copied;
    } catch {
      b.textContent = words.select;
    }
    setTimeout(() => { b.textContent = label; }, 1600);
  });
}

// The language menu (a <details> in the header): closed by a click
// elsewhere or Escape; a language's link keeps the address's #part, so
// Downloads#linux in English opens the same row in Chinese.
const menu = document.querySelector(".top .lang");
if (menu) {
  addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  for (const a of menu.querySelectorAll("a[hreflang]")) {
    a.addEventListener("click", () => { if (location.hash) a.hash = location.hash; });
  }
}

// The visitor's system, from what the browser says of itself (nothing is
// sent anywhere): the id of its row on the Downloads page and its name, or
// null for one not known. iPhone and iPad share a row (TestFlight's).
function system() {
  const p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const ua = navigator.userAgent;
  // Chrome's platform is "macOS", Safari's "MacIntel" (an iPad's too)
  if (/iPad/.test(ua) || (/mac/i.test(p) && navigator.maxTouchPoints > 1)) return { id: "ios", name: "iPad" };
  if (/iPhone|iPod/.test(ua)) return { id: "ios", name: "iPhone" };
  if (/Android/.test(ua)) return { id: "android", name: "Android" };
  if (/Win/.test(p)) return { id: "windows", name: "Windows" };
  if (/mac/i.test(p)) return { id: "macos", name: "macOS" };
  if (/Linux|X11/.test(p)) return { id: "linux", name: "Linux" };
  return null;
}

// The home page's button: "Download for <system>", to its row.
const button = document.getElementById("download");
const here = system();
if (button && here) {
  button.textContent = words.downloadFor(here.name);
  button.href = "downloads.html#" + here.id;
}

// The Downloads page: the row of the system asked for (#id), else the
// visitor's, stands out; a system with several rows (Windows' Win32 and
// WinUI versions, data-system) has them all stand out.
function mark() {
  const id = location.hash.slice(1) || (here && here.id);
  for (const r of document.querySelectorAll("tr.here")) r.classList.remove("here");
  if (!id) return;
  const rows = [...document.querySelectorAll("tr[data-system]")].filter((r) => r.dataset.system === id);
  const row = document.getElementById(id);
  if (row && row.tagName === "TR" && !rows.includes(row)) rows.push(row);
  for (const r of rows) r.classList.add("here");
}
mark();
addEventListener("hashchange", mark);
