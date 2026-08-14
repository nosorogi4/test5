const tg = window.Telegram?.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#070a14");
  tg.setBackgroundColor("#070a14");
}

const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

function openModal(html) {
  modalContent.innerHTML = html;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function close() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".menu-card").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "profile") {
      const user = tg?.initDataUnsafe?.user;

      if (user) {
        const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
        const username = user.username ? `@${user.username}` : "username не указан";

        openModal(`
          <h3>👤 Профиль</h3>
          <p><strong>${escapeHtml(name || "Пользователь")}</strong></p>
          <p>${escapeHtml(username)}</p>
          <p>Ваш профиль получен из Telegram.</p>
        `);
      } else {
        openModal(`
          <h3>👤 Профиль</h3>
          <p>Откройте Web App через Telegram, чтобы здесь отображались данные вашего Telegram-профиля.</p>
        `);
      }
    }

    if (action === "info") {
      openModal(`
        <h3>🎮 Инфо</h3>
        <p>Добро пожаловать в <strong>test5</strong>!</p>
        <p>Это демонстрационное Telegram Web App с адаптивным тёмным интерфейсом.</p>
      `);
    }

    if (action === "settings") {
      openModal(`
        <h3>⚙️ Настройки</h3>
        <div class="setting-row">
          <span>Отключить анимации</span>
          <button class="toggle" id="animationToggle" aria-label="Анимации"></button>
        </div>
      `);

      const toggle = document.getElementById("animationToggle");
      const saved = localStorage.getItem("noAnimations") === "1";
      toggle.classList.toggle("on", saved);
      document.body.classList.toggle("no-animations", saved);

      toggle.addEventListener("click", () => {
        const enabled = document.body.classList.toggle("no-animations");
        toggle.classList.toggle("on", enabled);
        localStorage.setItem("noAnimations", enabled ? "1" : "0");
      });
    }
  });
});

closeModal.addEventListener("click", close);
modal.addEventListener("click", (event) => {
  if (event.target === modal) close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") close();
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
