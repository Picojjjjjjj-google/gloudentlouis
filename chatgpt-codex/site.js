(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  function closeMenu() {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menu.focus();
    }
  });

  const form = document.querySelector("#inquiry-form");
  const result = document.querySelector("#result");
  const draft = document.querySelector("#draft");
  const status = document.querySelector("#status");
  const mail = document.querySelector("#mail");
  const address = String(window.CLASS_CONFIG?.contactEmail || "").trim();
  const configured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = "洋裁教室へのお問い合わせ（" + data.get("interest") + "）";
    const body = [
      "グローデントルイス洋裁教室 ご担当者さま",
      "",
      "お名前：" + String(data.get("name")).trim(),
      "返信先：" + String(data.get("email")).trim(),
      "ご相談内容：" + data.get("interest"),
      "",
      String(data.get("message")).trim() || "よろしくお願いいたします。"
    ].join("\n");
    draft.value = body;
    if (configured) {
      mail.href = "mailto:" + encodeURIComponent(address) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    } else {
      mail.removeAttribute("href");
    }
    mail.hidden = !configured;
    status.textContent = configured
      ? "内容を確認し、メールアプリから送信してください。"
      : "問い合わせ先はまだ設定されていません。文章をコピーして教室へお送りください。";
    result.hidden = false;
    draft.focus();
  });
  form.addEventListener("input", event => {
    if (event.target !== draft && !result.hidden) result.hidden = true;
  });
  document.querySelector("#copy").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft.value);
      status.textContent = "文章をコピーしました。";
    } catch {
      draft.focus();
      draft.select();
      status.textContent = "文章を選択しました。Ctrl+C でコピーしてください。";
    }
  });
})();
