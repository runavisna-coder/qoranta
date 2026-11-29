
// ===== QORANTA: FAMILY MEMBERS =====

const family = [
  {
    name: "Руссана",
    role: "лучшая мать на свете",
    type: "human",
    color: "#f7cddd",
    description: "главная мама семейного клуба."
  },
  {
    name: "Арсен",
    role: "папа вам не мама!",
    type: "human",
    color: "#b9e3f5",
    description: "официальный представитель папиной власти."
  },
  {
    name: "Рина",
    role: "дочь старшая",
    type: "human",
    color: "#ded8f5",
    description: "старшая дочь. отдельное дело, отдельное досье."
  },
  {
    name: "Амина",
    role: "дочь средняя",
    type: "human",
    color: "#ffe69a",
    description: "средняя дочь семейного клуба."
  },
  {
    name: "Ясемин",
    role: "дочь самая балованая",
    type: "human",
    color: "#f7cddd",
    description: "особые условия содержания и повышенное внимание."
  },
  {
    name: "Диляра",
    role: "мама мамы (битака)",
    type: "human",
    color: "#ffe69a",
    description: "старшее поколение семейной администрации."
  },
  {
    name: "Усние",
    role: "мама папы (битака)",
    type: "human",
    color: "#b9e3f5",
    description: "старшее поколение семейной администрации."
  },
  {
    name: "Кафка",
    role: "главный в доме",
    type: "cat",
    color: "#343943",
    description: "чёрный кот. фактический руководитель всей организации."
  },
  {
    name: "Прощелыга",
    role: "любимчик всех",
    type: "cat",
    color: "#d4d7dc",
    description: "серый кот. обладает всеобщей любовью и иммунитетом к критике."
  },
  {
    name: "Кузя",
    role: "откуда оно взялось",
    type: "cat",
    color: "#c5cbd2",
    description: "серый кот. обстоятельства появления до сих пор расследуются."
  }
];

// ===== НАХОДИМ ЭЛЕМЕНТЫ =====

const membersGrid = document.getElementById("membersGrid");

if (membersGrid) {
  membersGrid.innerHTML = "";

  family.forEach((person, index) => {
    const card = document.createElement("button");
    card.className = "member-card";
    card.type = "button";

    const avatar = document.createElement("div");
    avatar.className = "member-avatar";
    avatar.style.background = person.color;
    avatar.style.color = person.type === "cat" ? "#ffffff" : "#30343b";
    avatar.textContent = person.type === "cat" ? "♧" : person.name[0];

    const name = document.createElement("h3");
    name.className = "member-name";
    name.textContent = person.name;

    const role = document.createElement("span");
    role.className = "member-role";
    role.textContent = person.role;

    const category = document.createElement("span");
    category.className = "member-category";
    category.textContent = person.type === "cat" ? "КОШАЧИЙ ОТДЕЛ" : "ЧЛЕН СЕМЬИ";

    const arrow = document.createElement("span");
    arrow.className = "member-arrow";
    arrow.textContent = "↗";

    card.append(avatar, name, role, category, arrow);

    card.addEventListener("click", () => {
      openDossier(person, index);
    });

    membersGrid.appendChild(card);
  });
}

// ===== ПЕРСОНАЛЬНОЕ ДОСЬЕ =====

function openDossier(person, index) {
  const oldModal = document.getElementById("dossierModal");

  if (oldModal) oldModal.remove();

  const modal = document.createElement("div");
  modal.id = "dossierModal";
  modal.className = "modal-overlay";

  const content = document.createElement("div");
  content.className = "modal dossier";

  const avatar = document.createElement("div");
  avatar.className = "dossier-avatar";
  avatar.style.background = person.color;
  avatar.style.color = person.type === "cat" ? "#ffffff" : "#30343b";
  avatar.textContent = person.type === "cat" ? "♧" : person.name[0];

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = `FAMILY DOSSIER № ${String(index + 1).padStart(3, "0")}`;

  const name = document.createElement("h2");
  name.className = "dossier-name";
  name.textContent = person.name;

  const role = document.createElement("div");
  role.className = "dossier-role";
  role.textContent = person.role;

  const description = document.createElement("p");
  description.className = "dossier-description";
  description.textContent = person.description;

  const status = document.createElement("div");
  status.className = "dossier-status";
  status.textContent = person.type === "cat"
    ? "СТАТУС: КОШАЧИЙ СОСТАВ"
    : "СТАТУС: СВОЙ ЧЕЛОВЕК";

  const close = document.createElement("button");
  close.className = "publish-button";
  close.textContent = "закрыть досье";
  close.addEventListener("click", () => modal.remove());

  content.append(avatar, eyebrow, name, role, description, status, close);
  modal.appendChild(content);

  modal.addEventListener("click", event => {
    if (event.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
}

// ===== КНОПКИ НАВИГАЦИИ =====

document.querySelectorAll('.bottom-nav a[href="#members"]').forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("members")?.scrollIntoView({
      behavior: "smooth"
    });
  });
});

