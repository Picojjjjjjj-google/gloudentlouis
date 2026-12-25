(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#navigation");
  function closeMenu() {
    navigation.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 701px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  const form = document.querySelector("#inquiry-form");
  const email = String(window.SITE_SETTINGS?.contactEmail || "").trim();
  const hasEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email);
  const panel = document.querySelector("#draft-panel");
  const draft = document.querySelector("#draft");
  const status = document.querySelector("#status");
  if (hasEmail) {
    document.querySelector("#submit-button").textContent = "メール作成画面を開く ↗";
    document.querySelector("#form-note").textContent = "メールアプリが開きます。内容を確認してから送信してください。";
  } else {
    document.querySelector("#form-note").textContent = "このページでは問い合わせ文を作成してコピーできます。送信は別途行ってください。";
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = "グローデントルイス洋裁教室 御中\n\n" +
      "入会についてお問い合わせします。\n\n" +
      "お名前：" + String(data.get("name")).trim() + "\n" +
      "希望内容：" + data.get("course") + "\n" +
      "ご質問・希望日時など：\n" + (String(data.get("message")).trim() || "（記入なし）");
    draft.value = body;
    panel.hidden = false;
    status.textContent = "問い合わせ文を作成しました。";
    if (hasEmail) {
      window.location.href = "mailto:" + email + "?subject=" +
        encodeURIComponent("洋裁教室へのお問い合わせ") + "&body=" + encodeURIComponent(body);
      status.textContent = "メール作成画面を開きます。送信前に内容をご確認ください。";
    }
  });
  document.querySelector("#copy-button").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = "問い合わせ文をコピーしました。";
    } catch {
      draft.focus();
      draft.select();
      status.textContent = "文章を選択しました。Ctrl+C でコピーしてください。";
    }
  });
})();
