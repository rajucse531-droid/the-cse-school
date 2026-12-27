
const grid = document.getElementById("subjectGrid");
const search = document.getElementById("searchInput");
const filter = document.getElementById("categoryFilter");
const dialog = document.getElementById("subjectDialog");
const dialogContent = document.getElementById("dialogContent");

document.getElementById("year").textContent = new Date().getFullYear();

function render() {
  const q = search.value.trim().toLowerCase();
  const cat = filter.value;

  const items = window.CSE_LIBRARY.filter(s =>
    (cat === "all" || s.category === cat) &&
    [s.name, s.description, ...s.notes.map(n => n.title + " " + n.topics)]
      .join(" ")
      .toLowerCase()
      .includes(q)
  );

  grid.innerHTML = items.map(s => `
    <article class="subject-card" data-id="${s.id}"
      tabindex="0" role="button" aria-label="Open ${s.name}">
      <div class="subject-icon" style="background:${s.color}">
        ${s.icon}
      </div>
      <h3>${s.name}</h3>
      <p>${s.description}</p>
      <div class="card-bottom">
        <span>Explore materials ↗</span>
        <small>${s.notes.length} resources</small>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyState").hidden = items.length !== 0;

  grid.querySelectorAll(".subject-card").forEach(card => {
    card.addEventListener("click", () => openSubject(card.dataset.id));

    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSubject(card.dataset.id);
      }
    });
  });
}

function openSubject(id) {
  const s = window.CSE_LIBRARY.find(x => x.id === id);
  if (!s) return;

  const isPremium = s.id === "ml";
  const price = s.price || 99;

  dialogContent.innerHTML = `
    <div class="eyebrow dark">STUDY LIBRARY</div>

    <h2 class="dialog-title">${s.name}</h2>
    <p class="dialog-sub">${s.description}</p>

    ${isPremium ? `
      <div class="dialog-tip" style="text-align:center">
        <h3>⭐ PREMIUM MACHINE LEARNING NOTES</h3>
        <h2>₹${price}</h2>
        <p>Complete Study Notes – All 5 Units</p>
        <p>Scan this QR code using PhonePe.</p>

        <img
          src="/WhatsApp%20Image%202026-12-27%20at%2010.05.00.jpeg"
          alt="PhonePe payment QR code"
          style="width:240px;max-width:100%;height:auto;display:block;margin:15px auto"
        />

        <b>After payment, submit your transaction ID:</b>

        <p style="margin-top:15px">
          <a
            href="https://wa.me/919949266150?text=Hello%2C%20I%20paid%20Rs.${price}%20for%20Machine%20Learning%20Complete%20Notes.%20My%20transaction%20ID%20is%3A"
            target="_blank"
            rel="noreferrer"
            class="download">
            Submit Payment Details on WhatsApp
          </a>
        </p>
      </div>
    ` : ""}

    <div class="note-list">
      ${s.notes.map(n => `
        <div class="note-row">
          <div>
            <b>${n.title}</b>
            <small>${n.type} · ${n.topics}</small>
          </div>

          <div class="note-actions">
            ${n.video
              ? `<a href="${n.video}" target="_blank" rel="noreferrer">Watch</a>`
              : ""}

            ${n.file
              ? `<a class="download" href="${n.file}" target="_blank" rel="noreferrer">View / Download</a>`
              : `<small>${isPremium ? "Premium PDF – Contact after payment" : "PDF coming soon"}</small>`}
          </div>
        </div>
      `).join("")}
    </div>

    <div class="dialog-tip">
      ${isPremium
        ? "<b>Premium notes:</b> PDF will be shared after manual payment verification."
        : "<b>Tip:</b> PDF resources will appear here when added to the library."}
    </div>
  `;

  dialog.showModal();
}

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

search.addEventListener("input", render);
filter.addEventListener("change", render);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".topbar").classList.toggle("nav-open");
});

document.querySelectorAll(".topbar nav a").forEach(a => {
  a.addEventListener("click", () => {
    document.querySelector(".topbar").classList.remove("nav-open");
  });
});

render();
