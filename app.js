const grid=document.getElementById("subjectGrid"), search=document.getElementById("searchInput"), filter=document.getElementById("categoryFilter"), dialog=document.getElementById("subjectDialog"), dialogContent=document.getElementById("dialogContent");
document.getElementById("year").textContent=new Date().getFullYear();
function render(){const q=search.value.trim().toLowerCase(),cat=filter.value;const items=window.CSE_LIBRARY.filter(s=>(cat==="all"||s.category===cat)&&[s.name,s.description,...s.notes.map(n=>n.title+" "+n.topics)].join(" ").toLowerCase().includes(q));grid.innerHTML=items.map(s=>`<article class="subject-card" data-id="${s.id}" tabindex="0" role="button" aria-label="Open ${s.name}"><div class="subject-icon" style="background:${s.color}">${s.icon}</div><h3>${s.name}</h3><p>${s.description}</p><div class="card-bottom"><span>Explore materials ↗</span><small>${s.notes.length} resources</small></div></article>`).join("");document.getElementById("emptyState").hidden=items.length!==0;grid.querySelectorAll(".subject-card").forEach(card=>{card.addEventListener("click",()=>openSubject(card.dataset.id));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSubject(card.dataset.id)}})});}

function openSubject(id) {
  const s = window.CSE_LIBRARY.find(x => x.id === id);
  if (!s) return;

  dialogContent.innerHTML = `
    <div class="eyebrow dark">STUDY LIBRARY</div>
    <h2 class="dialog-title">${s.name}</h2>
    <p class="dialog-sub">${s.description}</p>

    ${s.price ? `
      <div class="dialog-tip">
        <b>⭐ PREMIUM NOTES</b>
        <h2>₹${s.price}</h2>
        Complete study notes – All 5 Units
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
            ${n.video ? `<a href="${n.video}" target="_blank" rel="noreferrer">Watch</a>` : ""}
            ${n.file ? `<a class="download" href="${n.file}" target="_blank" rel="noreferrer">View / Download</a>` : `<small>PDF coming soon</small>`}
          </div>
        </div>
      `).join("")}
    </div>

    <div class="dialog-tip">
      ${s.price
        ? "<b>Premium resource:</b> Purchase and payment details will be available soon."
        : "<b>Tip:</b> PDF resources will appear here when they are added to the library."}
    </div>
  `;

  dialog.showModal();
}
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});search.addEventListener("input",render);filter.addEventListener("change",render);document.getElementById("menuToggle").addEventListener("click",()=>document.querySelector(".topbar").classList.toggle("nav-open"));document.querySelectorAll(".topbar nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".topbar").classList.remove("nav-open")));render();
