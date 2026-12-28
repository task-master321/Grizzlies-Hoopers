const roster = {
  players: [
    { name: "Spear", number: "—", role: "Point Guard", bio: "Point guard for the Grizzlies and CEO of Spear Photography, building his photography business alongside basketball.", image: "assets/grizzlies-player-portrait.jpg" },
    { name: "Player Name", number: "—", role: "Position", bio: "Add a short player introduction.", image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=600&q=75" },
    { name: "Player Name", number: "—", role: "Position", bio: "Add a short player introduction.", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=75" },
    { name: "Player Name", number: "—", role: "Position", bio: "Add a short player introduction.", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=600&q=75" }
  ],
  coaches: [
    { name: "Coach Name", number: "—", role: "Coaching staff", bio: "Add a short coach introduction.", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=75" },
    { name: "Coach Name", number: "—", role: "Coaching staff", bio: "Add a short coach introduction.", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=600&q=75" }
  ],
  management: [
    { name: "Team Contact", number: "—", role: "Management", bio: "Add a short team management introduction.", image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=600&q=75" },
    { name: "Team Contact", number: "—", role: "Management", bio: "Add a short team management introduction.", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=75" }
  ]
};

const rosterGrid = document.querySelector("#roster-grid");

function renderRoster(group) {
  rosterGrid.replaceChildren(...roster[group].map((person) => {
    const card = document.createElement("article");
    card.className = "player-card";
    const photo = document.createElement("div");
    photo.className = "player-photo";
    const image = document.createElement("img");
    image.src = person.image;
    image.alt = `${person.name} — ${person.role}`;
    image.loading = "lazy";
    const number = document.createElement("span");
    number.className = "player-number";
    number.textContent = person.number;
    photo.append(image, number);
    const meta = document.createElement("div");
    meta.className = "player-meta";
    const details = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = person.name;
    const bio = document.createElement("p");
    bio.textContent = person.bio;
    details.append(name, bio);
    const role = document.createElement("span");
    role.className = "player-role";
    role.textContent = person.role;
    meta.append(details, role);
    card.append(photo, meta);
    return card;
  }));
}

renderRoster("players");

document.querySelectorAll(".roster-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".roster-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    renderRoster(tab.dataset.group);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const recipient = "ADD_TEAM_EMAIL_HERE"; // Replace with the team's email address.
  const subject = `${values.get("subject")} — ${values.get("name")}`;
  const body = [
    `Name: ${values.get("name")}`,
    `Email: ${values.get("email")}`,
    `Phone: ${values.get("phone") || "Not provided"}`,
    "",
    values.get("message")
  ].join("\n");
  const status = document.querySelector("#form-status");

  if (recipient === "ADD_TEAM_EMAIL_HERE") {
    status.textContent = "Please set the team's email address in script.js to enable message delivery.";
    return;
  }

  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Your email draft is ready. Send it from your email app to reach the team.";
});
