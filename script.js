/* ============================================================
   UniHub – University Student Hub
   Vanilla JavaScript: SPA navigation, CRUD, search/filter,
   validation, toasts, and LocalStorage persistence.
   ============================================================ */
"use strict";

const STORAGE_KEY = "unihub-state-v1";
const SUBJECTS = [
  "Computer Science", "Mathematics", "Physics", "Chemistry", "Biology",
  "Engineering", "Business", "Economics", "Medicine", "Law",
  "Literature", "Psychology", "Other",
];
const SUBJECT_ICONS = {
  "Computer Science": "💻", "Mathematics": "∑", "Physics": "⚛️", "Chemistry": "🧪",
  "Biology": "🧬", "Engineering": "⚙️", "Business": "💼", "Economics": "📈",
  "Medicine": "🩺", "Law": "⚖️", "Literature": "📖", "Psychology": "🧠", "Other": "🎒",
};
const CATEGORY_ICONS = {
  "Lecture Notes": "📝", "Slides": "🖥️", "Summary": "📌", "Past Exam": "🧾",
  "Assignment Help": "✏️", "Book / PDF": "📕", "Video": "🎬",
  "Workshop": "🛠️", "Talk": "🎤", "Competition": "🏆", "Club": "🎭",
  "Sports": "⚽", "Career": "💼", "Social": "🎉",
};

/* ---------------- Seed data ---------------- */
function isoDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}
function seedState() {
  return {
    profile: {
      name: "Ahmed Samy",
      email: "ahmed.samy@university.edu",
      university: "Cairo University",
      faculty: "Faculty of Computers & Artificial Intelligence",
      department: "Computer Science",
      year: "Year 3",
      studentId: "2021-10452",
      phone: "+20 100 123 4567",
      bio: "CS student interested in machine learning and web development. Always up for a study session before exams!",
    },
    groups: [
      { id: "g1", name: "Algorithms Sprint", subject: "Computer Science", description: "Weekly problem-solving sessions for Algorithms & Data Structures. We meet Sundays and Wednesdays in the main library.", members: 24, joined: true, mine: false, owner: "Sara Adel" },
      { id: "g2", name: "Machine Learning Circle", subject: "Computer Science", description: "Paper readings, Kaggle practice and project help for the ML course. Beginners welcome!", members: 41, joined: false, mine: false, owner: "Omar Khaled" },
      { id: "g3", name: "Calculus Survivors", subject: "Mathematics", description: "Step-by-step revision for Calculus II quizzes and the final exam, with solved past papers.", members: 18, joined: false, mine: false, owner: "Nour El-Din" },
      { id: "g4", name: "Physics Lab Partners", subject: "Physics", description: "Find lab partners and prepare reports together for Physics II practical sessions.", members: 12, joined: false, mine: false, owner: "Mariam Fathy" },
      { id: "g5", name: "Web Dev Builders", subject: "Computer Science", description: "HTML, CSS and JavaScript project practice. We build one mini project every two weeks.", members: 33, joined: true, mine: true, owner: "You" },
      { id: "g6", name: "Business Case Club", subject: "Business", description: "Case-study discussions and presentation practice for marketing and management courses.", members: 15, joined: false, mine: false, owner: "Karim Nasser" },
    ],
    resources: [
      { id: "r1", title: "Data Structures – Full Summary", subject: "Computer Science", category: "Summary", description: "Trees, graphs, hashing and complexity tables condensed into 12 pages. Perfect for final revision.", link: "", mine: false, author: "Sara Adel", downloads: 214 },
      { id: "r2", title: "Machine Learning Lecture Slides (Weeks 1–6)", subject: "Computer Science", category: "Slides", description: "Regression, classification, clustering and evaluation metrics with worked examples.", link: "", mine: false, author: "Omar Khaled", downloads: 167 },
      { id: "r3", title: "Calculus II Past Exams 2022–2024", subject: "Mathematics", category: "Past Exam", description: "Three final exams with model answers and marking schemes.", link: "", mine: false, author: "Nour El-Din", downloads: 98 },
      { id: "r4", title: "My Operating Systems Notes", subject: "Computer Science", category: "Lecture Notes", description: "Handwritten-style notes on processes, scheduling, memory management and file systems.", link: "", mine: true, author: "You", downloads: 12 },
      { id: "r5", title: "Physics II Formula Sheet", subject: "Physics", category: "Summary", description: "Every formula you need for electricity & magnetism on two pages.", link: "", mine: false, author: "Mariam Fathy", downloads: 76 },
      { id: "r6", title: "Marketing Principles – Chapter Summaries", subject: "Business", category: "Summary", description: "Short summaries of chapters 1–8 with key definitions highlighted.", link: "", mine: false, author: "Karim Nasser", downloads: 54 },
    ],
    items: [
      { id: "i1", type: "lost", name: "Black wallet", description: "Leather wallet with student ID and bank card inside. Reward for finder!", location: "Main library, 2nd floor", date: isoDate(-2), status: "open", mine: false, reporter: "Youssef Amin" },
      { id: "i2", type: "found", name: "Blue water bottle", description: "Metal bottle with a university sticker. Left after the morning lecture.", location: "Lecture Hall B", date: isoDate(-1), status: "open", mine: false, reporter: "Hana Mostafa" },
      { id: "i3", type: "lost", name: "Wireless earbuds case", description: "White charging case, no earbuds inside. Probably dropped near the cafeteria.", location: "Central cafeteria", date: isoDate(-4), status: "open", mine: true, reporter: "You" },
      { id: "i4", type: "found", name: "Scientific calculator", description: "Casio fx-991, name scratched on the back cover.", location: "Engineering building, Room 204", date: isoDate(-3), status: "open", mine: false, reporter: "Ali Hassan" },
      { id: "i5", type: "found", name: "Grey hoodie", description: "Size L, left on a bench outside the sports hall.", location: "Sports hall entrance", date: isoDate(-6), status: "resolved", mine: false, reporter: "Layla Ibrahim" },
    ],
    events: [
      { id: "e1", title: "AI in Healthcare – Guest Talk", category: "Talk", date: isoDate(3), time: "12:00", location: "Grand Hall, FCAI Building", seats: 200, attendees: 143, description: "How machine learning is changing diagnosis and patient care, with a Q&A session afterwards.", registered: true, mine: false },
      { id: "e2", title: "Frontend Development Workshop", category: "Workshop", date: isoDate(5), time: "10:00", location: "Computer Lab 3", seats: 40, attendees: 37, description: "Hands-on HTML, CSS and JavaScript: build and deploy your first responsive web page. Bring your laptop!", registered: false, mine: false },
      { id: "e3", title: "Annual Hackathon: CodeFest", category: "Competition", date: isoDate(12), time: "09:00", location: "Innovation Hub", seats: 120, attendees: 86, description: "24 hours, teams of 3–5, real problems from local startups. Prizes for the top three teams.", registered: false, mine: false },
      { id: "e4", title: "Career Fair 2026", category: "Career", date: isoDate(18), time: "11:00", location: "University Conference Centre", seats: 500, attendees: 312, description: "Meet 40+ companies hiring interns and fresh graduates. Bring printed copies of your CV.", registered: false, mine: false },
      { id: "e5", title: "Photography Club: Campus Walk", category: "Club", date: isoDate(7), time: "16:30", location: "Main gate", seats: 30, attendees: 18, description: "Golden-hour photo walk around campus. All levels and phone cameras welcome.", registered: false, mine: true },
    ],
    activity: [
      { icon: "👥", text: "<strong>Sara Adel</strong> created the group <strong>Algorithms Sprint</strong>", when: "2 hours ago" },
      { icon: "📚", text: "<strong>Omar Khaled</strong> shared <strong>Machine Learning Lecture Slides</strong>", when: "5 hours ago" },
      { icon: "📅", text: "You registered for <strong>AI in Healthcare – Guest Talk</strong>", when: "Yesterday" },
      { icon: "🔎", text: "<strong>Hana Mostafa</strong> reported a found <strong>blue water bottle</strong>", when: "Yesterday" },
      { icon: "👥", text: "You joined <strong>Web Dev Builders</strong>", when: "2 days ago" },
    ],
  };
}

/* ---------------- State ---------------- */
let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* corrupted storage -> reseed */ }
  const fresh = seedState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function uid() { return "id-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function logActivity(icon, html) {
  state.activity.unshift({ icon, text: html, when: "Just now" });
  state.activity = state.activity.slice(0, 8);
}

/* ---------------- Helpers ---------------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[c]));
function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "U";
}
function fmtDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function matches(query, fields) {
  if (!query) return true;
  const q = query.toLowerCase();
  return fields.some((f) => String(f).toLowerCase().includes(q));
}
let toastTimer;
function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 3200);
}
function confirmAction(title, text) {
  return new Promise((resolve) => {
    $("confirm-title").textContent = title;
    $("confirm-text").textContent = text;
    $("confirm-modal").classList.remove("hidden");
    const done = (value) => {
      $("confirm-modal").classList.add("hidden");
      $("confirm-ok").onclick = null;
      $("confirm-cancel").onclick = null;
      resolve(value);
    };
    $("confirm-ok").onclick = () => done(true);
    $("confirm-cancel").onclick = () => done(false);
  });
}

/* ---------------- Navigation ---------------- */
function showPage(name) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === "page-" + name));
  document.querySelectorAll(".nav-link").forEach((l) => l.classList.toggle("active", l.dataset.nav === name));
  $("sidebar").classList.remove("open");
  $("scrim").classList.remove("show");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) showPage(nav.dataset.nav);
  const opener = e.target.closest("[data-open-form]");
  if (opener) openForm(opener.dataset.openForm, opener.dataset.itemType);
  const closer = e.target.closest("[data-close-form]");
  if (closer) $(closer.dataset.closeForm).classList.add("hidden");
});
$("menu-btn").addEventListener("click", () => {
  $("sidebar").classList.add("open");
  $("scrim").classList.add("show");
});
$("scrim").addEventListener("click", () => {
  $("sidebar").classList.remove("open");
  $("scrim").classList.remove("show");
});

/* ---------------- Forms (open / reset) ---------------- */
const FORM_RESETS = {
  "group-form-card": () => { $("group-form-title").textContent = "Create a study group"; },
  "resource-form-card": () => { $("resource-form-title").textContent = "Share a resource"; },
  "item-form-card": () => { $("item-form-title").textContent = "Report an item"; $("item-date").value = isoDate(0); },
  "event-form-card": () => { $("event-form-title").textContent = "Create an event"; },
  "profile-form-card": () => {},
};
function openForm(cardId, itemType) {
  const form = $(cardId);
  form.reset();
  form.querySelectorAll('input[type="hidden"]').forEach((h) => (h.value = ""));
  const err = form.querySelector(".form-error");
  if (err) err.textContent = "";
  FORM_RESETS[cardId] && FORM_RESETS[cardId]();
  if (cardId === "item-form-card" && itemType) $("item-type").value = itemType;
  form.classList.remove("hidden");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  const first = form.querySelector("input:not([type=hidden]), select, textarea");
  if (first) first.focus();
}
function validate(formId, errorId, checks) {
  const error = checks.find((c) => !c.ok);
  $(errorId).textContent = error ? error.message : "";
  return !error;
}
const required = (value, label) => ({ ok: value.trim().length > 0, message: `Please fill in: ${label}.` });

/* ---------------- Render: dashboard & profile ---------------- */
function renderDashboard() {
  const p = state.profile;
  const firstName = p.name.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  $("hero-date").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("hero-title").textContent = `${greeting}, ${firstName} 👋`;
  $("hero-sub").textContent = `${p.department} · ${p.year} at ${p.university}. Here's what's happening on campus today.`;

  const openItems = state.items.filter((i) => i.status === "open").length;
  const upcoming = state.events.filter((e) => e.date >= isoDate(0)).length;
  const stats = [
    { icon: "👥", tint: "tint-purple", value: state.groups.length, label: "Study groups", nav: "groups" },
    { icon: "📚", tint: "tint-blue", value: state.resources.length, label: "Shared resources", nav: "resources" },
    { icon: "📅", tint: "tint-green", value: upcoming, label: "Upcoming events", nav: "events" },
    { icon: "🔎", tint: "tint-amber", value: openItems, label: "Open lost & found", nav: "lostfound" },
  ];
  $("stats-grid").innerHTML = stats.map((s) => `
    <button class="stat-card" data-nav="${s.nav}">
      <span class="stat-icon ${s.tint}">${s.icon}</span>
      <span><strong>${s.value}</strong><small>${s.label}</small></span>
    </button>`).join("");

  $("activity-list").innerHTML = state.activity.length
    ? state.activity.map((a) => `<li><span class="activity-icon">${a.icon}</span><span>${a.text}<small>${esc(a.when)}</small></span></li>`).join("")
    : "<li>No activity yet.</li>";

  const next = [...state.events].filter((e) => e.date >= isoDate(0))
    .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  $("upcoming-list").innerHTML = next.length ? next.map((e) => {
    const d = new Date(e.date + "T00:00:00");
    return `<li>
      <span class="date-chip"><strong>${d.getDate()}</strong><small>${d.toLocaleDateString("en-GB", { month: "short" })}</small></span>
      <span><strong>${esc(e.title)}</strong><small>${esc(e.time)} · ${esc(e.location)}${e.registered ? " · ✓ Registered" : ""}</small></span>
    </li>`;
  }).join("") : "<li>No upcoming events.</li>";

  $("badge-groups").textContent = state.groups.length;
  $("badge-resources").textContent = state.resources.length;
  $("badge-lostfound").textContent = openItems;
  $("badge-events").textContent = upcoming;
}

function renderProfile() {
  const p = state.profile;
  $("top-avatar").textContent = initials(p.name);
  $("top-name").textContent = p.name;
  $("top-sub").textContent = `${p.department} · ${p.year}`;
  $("profile-avatar").textContent = initials(p.name);
  $("profile-name").textContent = p.name;
  $("profile-headline").textContent = p.bio || `${p.department} student`;
  $("profile-stats").innerHTML = `
    <div><strong>${state.groups.filter((g) => g.joined).length}</strong><small>Groups joined</small></div>
    <div><strong>${state.resources.filter((r) => r.mine).length}</strong><small>Resources shared</small></div>
    <div><strong>${state.events.filter((e) => e.registered).length}</strong><small>Events booked</small></div>`;
  const rows = [
    ["University", p.university], ["Faculty", p.faculty],
    ["Department", p.department], ["Academic year", p.year],
    ["Email", p.email], ["Student ID", p.studentId || "—"],
    ["Phone", p.phone || "—"], ["Bio", p.bio || "—"],
  ];
  $("profile-info").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
}

/* ---------------- Render: groups ---------------- */
function renderGroups() {
  const q = $("group-search").value;
  const subject = $("group-filter").value;
  const mineOnly = $("group-mine").checked;
  const list = state.groups.filter((g) =>
    matches(q, [g.name, g.subject, g.description, g.owner]) &&
    (!subject || g.subject === subject) &&
    (!mineOnly || g.joined || g.mine));
  $("groups-empty").classList.toggle("hidden", list.length > 0);
  $("groups-grid").innerHTML = list.map((g) => `
    <article class="item-card">
      <div class="item-top">
        <span class="item-icon tint-purple">${SUBJECT_ICONS[g.subject] || "👥"}</span>
        <span class="badge badge-purple">${esc(g.subject)}</span>
      </div>
      <h3>${esc(g.name)}</h3>
      <p>${esc(g.description)}</p>
      <div class="meta"><span>👥 ${g.members} members</span><span>Organiser: ${esc(g.owner)}</span>${g.joined ? "<span>✓ You are a member</span>" : ""}</div>
      <div class="card-actions">
        <button class="btn btn-sm ${g.joined ? "btn-outline" : "btn-primary"}" data-group-toggle="${g.id}">${g.joined ? "Leave group" : "Join group"}</button>
        <span class="spacer"></span>
        ${g.mine ? `<button class="btn btn-sm btn-outline" data-group-edit="${g.id}">Edit</button>
                    <button class="btn btn-sm btn-danger-soft" data-group-delete="${g.id}">Delete</button>` : ""}
      </div>
    </article>`).join("");
}

/* ---------------- Render: resources ---------------- */
function renderResources() {
  const q = $("resource-search").value;
  const subject = $("resource-filter").value;
  const category = $("resource-category-filter").value;
  const list = state.resources.filter((r) =>
    matches(q, [r.title, r.subject, r.category, r.description, r.author]) &&
    (!subject || r.subject === subject) &&
    (!category || r.category === category));
  $("resources-empty").classList.toggle("hidden", list.length > 0);
  $("resources-grid").innerHTML = list.map((r) => `
    <article class="item-card">
      <div class="item-top">
        <span class="item-icon tint-blue">${CATEGORY_ICONS[r.category] || "📚"}</span>
        <span class="badge badge-blue">${esc(r.category)}</span>
      </div>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.description)}</p>
      <div class="meta"><span>🎓 ${esc(r.subject)}</span><span>Shared by ${esc(r.author)}</span><span>⬇ ${r.downloads}</span></div>
      <div class="card-actions">
        ${r.link
          ? `<a class="btn btn-sm btn-primary" href="${esc(r.link)}" target="_blank" rel="noopener" data-resource-open="${r.id}">Open resource</a>`
          : `<button class="btn btn-sm btn-primary" data-resource-open="${r.id}">Download</button>`}
        <span class="spacer"></span>
        ${r.mine ? `<button class="btn btn-sm btn-outline" data-resource-edit="${r.id}">Edit</button>
                    <button class="btn btn-sm btn-danger-soft" data-resource-delete="${r.id}">Delete</button>` : ""}
      </div>
    </article>`).join("");
}

/* ---------------- Render: lost & found ---------------- */
function renderItems() {
  const q = $("item-search").value;
  const type = $("item-filter").value;
  const openOnly = $("item-open").checked;
  const list = state.items.filter((i) =>
    matches(q, [i.name, i.description, i.location, i.reporter]) &&
    (!type || i.type === type) &&
    (!openOnly || i.status === "open"));
  $("items-empty").classList.toggle("hidden", list.length > 0);
  $("items-grid").innerHTML = list.map((i) => `
    <article class="item-card">
      <div class="item-top">
        <span class="item-icon ${i.type === "lost" ? "tint-amber" : "tint-green"}">${i.type === "lost" ? "🧭" : "🎒"}</span>
        <span>
          <span class="badge ${i.type === "lost" ? "badge-red" : "badge-green"}">${i.type}</span>
          ${i.status === "resolved" ? '<span class="badge badge-grey">Resolved</span>' : ""}
        </span>
      </div>
      <h3>${esc(i.name)}</h3>
      <p>${esc(i.description)}</p>
      <div class="meta"><span>📍 ${esc(i.location)}</span><span>🗓 ${fmtDate(i.date)}</span><span>Reported by ${esc(i.reporter)}</span></div>
      <div class="card-actions">
        ${i.status === "open"
          ? `<button class="btn btn-sm btn-success-soft" data-item-resolve="${i.id}">Mark resolved</button>`
          : `<button class="btn btn-sm btn-outline" data-item-reopen="${i.id}">Reopen</button>`}
        <span class="spacer"></span>
        ${i.mine ? `<button class="btn btn-sm btn-outline" data-item-edit="${i.id}">Edit</button>
                    <button class="btn btn-sm btn-danger-soft" data-item-delete="${i.id}">Delete</button>` : ""}
      </div>
    </article>`).join("");
}

/* ---------------- Render: events ---------------- */
function renderEvents() {
  const q = $("event-search").value;
  const category = $("event-filter").value;
  const registeredOnly = $("event-registered").checked;
  const list = state.events
    .filter((e) => e.date >= isoDate(0))
    .filter((e) =>
      matches(q, [e.title, e.category, e.location, e.description]) &&
      (!category || e.category === category) &&
      (!registeredOnly || e.registered))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $("events-empty").classList.toggle("hidden", list.length > 0);
  $("events-grid").innerHTML = list.map((e) => {
    const full = e.seats && e.attendees >= e.seats && !e.registered;
    return `
    <article class="item-card">
      <div class="item-top">
        <span class="item-icon tint-green">${CATEGORY_ICONS[e.category] || "📅"}</span>
        <span class="badge badge-purple">${esc(e.category)}</span>
      </div>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.description)}</p>
      <div class="meta">
        <span>🗓 ${fmtDate(e.date)} · ${esc(e.time)}</span>
        <span>📍 ${esc(e.location)}</span>
        <span>👥 ${e.attendees}${e.seats ? " / " + e.seats : ""} attending</span>
        ${e.registered ? "<span>✓ You are registered</span>" : ""}
      </div>
      <div class="card-actions">
        <button class="btn btn-sm ${e.registered ? "btn-outline" : "btn-primary"}" data-event-toggle="${e.id}" ${full ? "disabled" : ""}>
          ${e.registered ? "Cancel registration" : full ? "Fully booked" : "Register"}
        </button>
        <span class="spacer"></span>
        ${e.mine ? `<button class="btn btn-sm btn-outline" data-event-edit="${e.id}">Edit</button>
                    <button class="btn btn-sm btn-danger-soft" data-event-delete="${e.id}">Delete</button>` : ""}
      </div>
    </article>`;
  }).join("");
}

function renderAll() {
  renderDashboard();
  renderGroups();
  renderResources();
  renderItems();
  renderEvents();
  renderProfile();
}
function update() { saveState(); renderAll(); }

/* ---------------- Card actions (event delegation) ---------------- */
document.addEventListener("click", async (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  const d = t.dataset;

  if (d.groupToggle) {
    const g = state.groups.find((x) => x.id === d.groupToggle);
    g.joined = !g.joined;
    g.members += g.joined ? 1 : -1;
    logActivity("👥", g.joined ? `You joined <strong>${esc(g.name)}</strong>` : `You left <strong>${esc(g.name)}</strong>`);
    update();
    toast(g.joined ? `Welcome to “${g.name}”! 🎉` : `You left “${g.name}”.`);
  }
  if (d.groupEdit) {
    const g = state.groups.find((x) => x.id === d.groupEdit);
    openForm("group-form-card");
    $("group-form-title").textContent = "Edit study group";
    $("group-id").value = g.id; $("group-name").value = g.name;
    $("group-subject").value = g.subject; $("group-desc").value = g.description;
  }
  if (d.groupDelete) {
    const g = state.groups.find((x) => x.id === d.groupDelete);
    if (await confirmAction("Delete group?", `“${g.name}” will be removed for everyone.`)) {
      state.groups = state.groups.filter((x) => x.id !== g.id);
      update(); toast("Group deleted.");
    }
  }

  if (d.resourceOpen) {
    const r = state.resources.find((x) => x.id === d.resourceOpen);
    r.downloads += 1;
    saveState(); renderResources();
    if (!r.link) toast(`“${r.title}” download started ⬇ (demo file)`);
  }
  if (d.resourceEdit) {
    const r = state.resources.find((x) => x.id === d.resourceEdit);
    openForm("resource-form-card");
    $("resource-form-title").textContent = "Edit resource";
    $("resource-id").value = r.id; $("resource-title").value = r.title;
    $("resource-subject").value = r.subject; $("resource-category").value = r.category;
    $("resource-link").value = r.link || ""; $("resource-desc").value = r.description;
  }
  if (d.resourceDelete) {
    const r = state.resources.find((x) => x.id === d.resourceDelete);
    if (await confirmAction("Delete resource?", `“${r.title}” will be removed.`)) {
      state.resources = state.resources.filter((x) => x.id !== r.id);
      update(); toast("Resource deleted.");
    }
  }

  if (d.itemResolve || d.itemReopen) {
    const item = state.items.find((x) => x.id === (d.itemResolve || d.itemReopen));
    item.status = d.itemResolve ? "resolved" : "open";
    if (item.status === "resolved") logActivity("✅", `<strong>${esc(item.name)}</strong> was marked resolved`);
    update();
    toast(item.status === "resolved" ? "Great — marked as resolved! ✅" : "Report reopened.");
  }
  if (d.itemEdit) {
    const i = state.items.find((x) => x.id === d.itemEdit);
    openForm("item-form-card");
    $("item-form-title").textContent = "Edit report";
    $("item-id").value = i.id; $("item-type").value = i.type;
    $("item-name").value = i.name; $("item-location").value = i.location;
    $("item-date").value = i.date; $("item-desc").value = i.description;
  }
  if (d.itemDelete) {
    const i = state.items.find((x) => x.id === d.itemDelete);
    if (await confirmAction("Delete report?", `The report for “${i.name}” will be removed.`)) {
      state.items = state.items.filter((x) => x.id !== i.id);
      update(); toast("Report deleted.");
    }
  }

  if (d.eventToggle) {
    const ev = state.events.find((x) => x.id === d.eventToggle);
    ev.registered = !ev.registered;
    ev.attendees += ev.registered ? 1 : -1;
    logActivity("📅", ev.registered
      ? `You registered for <strong>${esc(ev.title)}</strong>`
      : `You cancelled your registration for <strong>${esc(ev.title)}</strong>`);
    update();
    toast(ev.registered ? `Registered for “${ev.title}” 🎟️` : `Registration cancelled for “${ev.title}”.`);
  }
  if (d.eventEdit) {
    const ev = state.events.find((x) => x.id === d.eventEdit);
    openForm("event-form-card");
    $("event-form-title").textContent = "Edit event";
    $("event-id").value = ev.id; $("event-title").value = ev.title;
    $("event-category").value = ev.category; $("event-date").value = ev.date;
    $("event-time").value = ev.time; $("event-location").value = ev.location;
    $("event-seats").value = ev.seats || ""; $("event-desc").value = ev.description;
  }
  if (d.eventDelete) {
    const ev = state.events.find((x) => x.id === d.eventDelete);
    if (await confirmAction("Delete event?", `“${ev.title}” will be removed.`)) {
      state.events = state.events.filter((x) => x.id !== ev.id);
      update(); toast("Event deleted.");
    }
  }
});

/* ---------------- Form submissions ---------------- */
$("group-form-card").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("group-name").value, subject = $("group-subject").value, desc = $("group-desc").value;
  if (!validate("group-form-card", "group-error", [
    required(name, "group name"), required(subject, "subject"), required(desc, "description"),
  ])) return;
  const id = $("group-id").value;
  if (id) {
    Object.assign(state.groups.find((g) => g.id === id), { name: name.trim(), subject, description: desc.trim() });
    toast("Group updated ✅");
  } else {
    state.groups.unshift({ id: uid(), name: name.trim(), subject, description: desc.trim(), members: 1, joined: true, mine: true, owner: "You" });
    logActivity("👥", `You created the group <strong>${esc(name.trim())}</strong>`);
    toast("Study group created 🎉");
  }
  e.target.classList.add("hidden");
  update();
});

$("resource-form-card").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("resource-title").value, subject = $("resource-subject").value;
  const category = $("resource-category").value, link = $("resource-link").value.trim();
  const desc = $("resource-desc").value;
  if (!validate("resource-form-card", "resource-error", [
    required(title, "title"), required(subject, "subject"),
    required(category, "category"), required(desc, "description"),
    { ok: !link || /^https?:\/\/.+\..+/.test(link), message: "Link must start with http:// or https://." },
  ])) return;
  const id = $("resource-id").value;
  if (id) {
    Object.assign(state.resources.find((r) => r.id === id),
      { title: title.trim(), subject, category, link, description: desc.trim() });
    toast("Resource updated ✅");
  } else {
    state.resources.unshift({ id: uid(), title: title.trim(), subject, category, link, description: desc.trim(), mine: true, author: "You", downloads: 0 });
    logActivity("📚", `You shared <strong>${esc(title.trim())}</strong>`);
    toast("Resource shared 📚");
  }
  e.target.classList.add("hidden");
  update();
});

$("item-form-card").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = $("item-type").value, name = $("item-name").value;
  const location = $("item-location").value, date = $("item-date").value, desc = $("item-desc").value;
  if (!validate("item-form-card", "item-error", [
    required(name, "item name"), required(location, "location"),
    required(date, "date"), required(desc, "description"),
    { ok: date <= isoDate(0), message: "Date cannot be in the future." },
  ])) return;
  const id = $("item-id").value;
  if (id) {
    Object.assign(state.items.find((i) => i.id === id),
      { type, name: name.trim(), location: location.trim(), date, description: desc.trim() });
    toast("Report updated ✅");
  } else {
    state.items.unshift({ id: uid(), type, name: name.trim(), location: location.trim(), date, description: desc.trim(), status: "open", mine: true, reporter: "You" });
    logActivity("🔎", `You reported a ${type} <strong>${esc(name.trim())}</strong>`);
    toast(type === "lost" ? "Lost item reported — fingers crossed 🤞" : "Thanks for reporting a found item! 🙏");
  }
  e.target.classList.add("hidden");
  update();
});

$("event-form-card").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = $("event-title").value, category = $("event-category").value;
  const date = $("event-date").value, time = $("event-time").value;
  const location = $("event-location").value, desc = $("event-desc").value;
  const seats = $("event-seats").value ? Number($("event-seats").value) : null;
  if (!validate("event-form-card", "event-error", [
    required(title, "event title"), required(category, "category"),
    required(date, "date"), required(time, "time"),
    required(location, "location"), required(desc, "description"),
    { ok: date >= isoDate(0), message: "Event date cannot be in the past." },
    { ok: seats === null || seats >= 1, message: "Seats must be at least 1." },
  ])) return;
  const id = $("event-id").value;
  if (id) {
    Object.assign(state.events.find((ev) => ev.id === id),
      { title: title.trim(), category, date, time, location: location.trim(), seats, description: desc.trim() });
    toast("Event updated ✅");
  } else {
    state.events.unshift({ id: uid(), title: title.trim(), category, date, time, location: location.trim(), seats, attendees: 1, description: desc.trim(), registered: true, mine: true });
    logActivity("📅", `You created the event <strong>${esc(title.trim())}</strong>`);
    toast("Event created 📅");
  }
  e.target.classList.add("hidden");
  update();
});

$("edit-profile-btn").addEventListener("click", () => {
  const p = state.profile;
  openForm("profile-form-card");
  $("profile-input-name").value = p.name;
  $("profile-input-email").value = p.email;
  $("profile-input-university").value = p.university;
  $("profile-input-faculty").value = p.faculty;
  $("profile-input-department").value = p.department;
  $("profile-input-year").value = p.year;
  $("profile-input-id").value = p.studentId || "";
  $("profile-input-phone").value = p.phone || "";
  $("profile-input-bio").value = p.bio || "";
});
$("profile-form-card").addEventListener("submit", (e) => {
  e.preventDefault();
  const values = {
    name: $("profile-input-name").value.trim(),
    email: $("profile-input-email").value.trim(),
    university: $("profile-input-university").value.trim(),
    faculty: $("profile-input-faculty").value.trim(),
    department: $("profile-input-department").value.trim(),
    year: $("profile-input-year").value,
    studentId: $("profile-input-id").value.trim(),
    phone: $("profile-input-phone").value.trim(),
    bio: $("profile-input-bio").value.trim(),
  };
  if (!validate("profile-form-card", "profile-error", [
    required(values.name, "full name"),
    { ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email), message: "Please enter a valid email address." },
    required(values.university, "university"), required(values.faculty, "faculty"),
    required(values.department, "department"),
  ])) return;
  state.profile = values;
  e.target.classList.add("hidden");
  update();
  toast("Profile saved ✅");
});

/* ---------------- Search & filters ---------------- */
[["group-search", renderGroups], ["group-filter", renderGroups], ["group-mine", renderGroups],
 ["resource-search", renderResources], ["resource-filter", renderResources], ["resource-category-filter", renderResources],
 ["item-search", renderItems], ["item-filter", renderItems], ["item-open", renderItems],
 ["event-search", renderEvents], ["event-filter", renderEvents], ["event-registered", renderEvents],
].forEach(([id, fn]) => {
  $(id).addEventListener("input", fn);
  $(id).addEventListener("change", fn);
});

/* Global search: jump to the first section with a match */
$("global-search").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const q = e.target.value.trim();
  if (!q) return;
  const sections = [
    ["groups", "group-search", state.groups, (g) => [g.name, g.subject, g.description]],
    ["resources", "resource-search", state.resources, (r) => [r.title, r.subject, r.description]],
    ["lostfound", "item-search", state.items, (i) => [i.name, i.description, i.location]],
    ["events", "event-search", state.events, (ev) => [ev.title, ev.category, ev.location, ev.description]],
  ];
  for (const [page, inputId, list, fields] of sections) {
    if (list.some((item) => matches(q, fields(item)))) {
      $(inputId).value = q;
      showPage(page);
      renderAll();
      toast(`Showing results for “${q}”`);
      return;
    }
  }
  toast(`No results for “${q}” anywhere on UniHub.`);
});

/* ---------------- Notifications & reset ---------------- */
$("notify-btn").addEventListener("click", () => {
  const upcoming = state.events.filter((e) => e.registered && e.date >= isoDate(0));
  const open = state.items.filter((i) => i.status === "open").length;
  $("notify-dot").style.display = "none";
  toast(upcoming.length
    ? `🔔 You're registered for ${upcoming.length} upcoming event(s). Next: “${upcoming.sort((a, b) => a.date.localeCompare(b.date))[0].title}” on ${fmtDate(upcoming[0].date)}.`
    : `🔔 No event registrations yet. ${open} lost & found reports are open.`);
});
$("reset-data").addEventListener("click", async () => {
  if (await confirmAction("Reset demo data?", "All your changes will be replaced with the original sample data.")) {
    state = seedState();
    update();
    showPage("dashboard");
    toast("Demo data restored ↺");
  }
});
$("confirm-modal").addEventListener("click", (e) => {
  if (e.target === $("confirm-modal")) $("confirm-cancel").click();
});

/* ---------------- Init ---------------- */
function fillSubjectSelects() {
  const options = SUBJECTS.map((s) => `<option>${s}</option>`).join("");
  $("group-subject").innerHTML = options;
  $("resource-subject").innerHTML = options;
  const filterOptions = '<option value="">All subjects</option>' + options;
  $("group-filter").innerHTML = filterOptions;
  $("resource-filter").innerHTML = filterOptions;
}
fillSubjectSelects();
renderAll();
