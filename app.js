/**
 * Trinity Desktop Preview — interactive shell
 * Modelled on upstream TDE defaults:
 *   - Background: flat #003082 (bgdefaults.h)
 *   - Icons: Crystal SVG
 *   - kicker: defaultContainerConfig + default-apps (Home, Konqueror)
 *   - K Menu categories from applnk tde-*.directory
 *   - File manager: Konqueror
 *   - WM: twin
 *
 * Shortcuts: Escape closes menus/popovers; Alt+F2 Run Command; Super opens K Menu
 */

/* ---------- App catalogue (typical TDE package set) ---------- */

const APPS = [
  { id: "konqueror", name: "Konqueror", icon: "assets/apps/konqueror.png", categories: ["internet", "utilities"], open: "konq" },
  { id: "konsole", name: "Konsole", icon: "assets/apps/utilities-terminal.png", categories: ["system", "utilities"], open: "term" },
  { id: "kate", name: "Kate", icon: "assets/apps/kate.png", categories: ["editors", "development"] },
  { id: "kwrite", name: "KWrite", icon: "assets/apps/kwrite.png", categories: ["editors", "utilities"] },
  { id: "kcalc", name: "KCalc", icon: "assets/apps/kcalc.png", categories: ["utilities"] },
  { id: "ark", name: "Ark", icon: "assets/apps/ark.png", categories: ["utilities"] },
  { id: "kfind", name: "Find Files/Folders", icon: "assets/actions/system-search.png", categories: ["utilities"], action: "search" },
  { id: "home", name: "Home", icon: "assets/places/kfm_home.png", categories: ["utilities"], open: "konq", place: "home" },
  { id: "firefox", name: "Firefox Web Browser", icon: "assets/apps/firefox.png", categories: ["internet"] },
  { id: "browser", name: "Konqueror (Web)", icon: "assets/apps/internet-web-browser.png", categories: ["internet"] },
  { id: "kmail", name: "KMail", icon: "assets/apps/kmail.png", categories: ["internet"] },
  { id: "kontact", name: "Kontact", icon: "assets/apps/kontact.png", categories: ["office", "internet"] },
  { id: "korganizer", name: "KOrganizer", icon: "assets/apps/korganizer.png", categories: ["office"] },
  { id: "libreoffice", name: "LibreOffice", icon: "assets/apps/libreoffice-startcenter.png", categories: ["office"] },
  { id: "writer", name: "LibreOffice Writer", icon: "assets/apps/libreoffice-writer.png", categories: ["office"] },
  { id: "calc", name: "LibreOffice Calc", icon: "assets/apps/libreoffice-calc.png", categories: ["office"] },
  { id: "impress", name: "LibreOffice Impress", icon: "assets/apps/libreoffice-impress.png", categories: ["office"] },
  { id: "gwenview", name: "Gwenview", icon: "assets/apps/gwenview.png", categories: ["graphics"] },
  { id: "kaffeine", name: "Kaffeine", icon: "assets/apps/kaffeine.png", categories: ["multimedia"] },
  { id: "juk", name: "JuK", icon: "assets/apps/juk.png", categories: ["multimedia"] },
  { id: "k3b", name: "K3b", icon: "assets/apps/k3b.png", categories: ["multimedia"] },
  { id: "kmix", name: "KMix", icon: "assets/apps/kmix.png", categories: ["multimedia", "settings"] },
  { id: "sysmon", name: "System Monitor", icon: "assets/apps/utilities-system-monitor.png", categories: ["system"] },
  { id: "kcontrol", name: "Control Center", icon: "assets/apps/systemsettings.png", categories: ["settings", "system"] },
  { id: "help", name: "Help Center", icon: "assets/apps/help-browser.png", categories: ["utilities"] },
  { id: "kmenuedit", name: "Menu Editor", icon: "assets/apps/kmenuedit.png", categories: ["settings"] },
  { id: "colors", name: "Colors", icon: "assets/apps/preferences-desktop-color.png", categories: ["settings"] },
];

const CATEGORY_APPS = {
  development: ["kate"],
  editors: ["kate", "kwrite"],
  edutainment: [],
  games: [],
  graphics: ["gwenview"],
  internet: ["konqueror", "browser", "firefox", "kmail", "kontact"],
  multimedia: ["kaffeine", "juk", "k3b", "kmix"],
  office: ["libreoffice", "writer", "calc", "impress", "kontact", "korganizer"],
  settings: ["kcontrol", "colors", "kmenuedit", "kmix"],
  system: ["konsole", "sysmon", "kcontrol"],
  toys: [],
  utilities: ["konqueror", "konsole", "kwrite", "kcalc", "ark", "kfind", "home", "help"],
};

/* ---------- Filesystem (Konqueror places) ---------- */

const FS = {
  home: {
    label: "Home",
    path: "file:///home/user",
    icon: "assets/places/user-home.png",
    parent: "system",
    items: [
      { name: "Desktop", icon: "assets/places/user-desktop.png", type: "folder", place: "desktop", size: "4.0 KB", kind: "Folder" },
      { name: "Documents", icon: "assets/places/folder-documents.png", type: "folder", place: "documents", size: "4.0 KB", kind: "Folder" },
      { name: "Downloads", icon: "assets/places/folder-download.png", type: "folder", place: "downloads", size: "4.0 KB", kind: "Folder" },
      { name: "Music", icon: "assets/places/folder-music.png", type: "folder", place: "music", size: "4.0 KB", kind: "Folder" },
      { name: "Pictures", icon: "assets/places/folder-pictures.png", type: "folder", place: "pictures", size: "4.0 KB", kind: "Folder" },
      { name: "Public", icon: "assets/places/folder-public.png", type: "folder", place: "public", size: "4.0 KB", kind: "Folder" },
      { name: "Templates", icon: "assets/places/folder-templates.png", type: "folder", place: "templates", size: "4.0 KB", kind: "Folder" },
      { name: "Videos", icon: "assets/places/folder-videos.png", type: "folder", place: "videos", size: "4.0 KB", kind: "Folder" },
    ],
  },
  desktop: {
    label: "Desktop",
    path: "file:///home/user/Desktop",
    icon: "assets/places/user-desktop.png",
    parent: "home",
    items: [],
  },
  documents: {
    label: "Documents",
    path: "file:///home/user/Documents",
    icon: "assets/places/folder-documents.png",
    parent: "home",
    items: [
      { name: "notes.txt", icon: "assets/mimetypes/text-x-generic.png", type: "file", size: "1.2 KB", kind: "Text Document" },
      { name: "report.odt", icon: "assets/apps/libreoffice-writer.png", type: "file", size: "48 KB", kind: "ODF Text Document" },
      { name: "budget.ods", icon: "assets/apps/libreoffice-calc.png", type: "file", size: "22 KB", kind: "ODF Spreadsheet" },
    ],
  },
  downloads: {
    label: "Downloads",
    path: "file:///home/user/Downloads",
    icon: "assets/places/folder-download.png",
    parent: "home",
    items: [
      { name: "trinity-readme.pdf", icon: "assets/mimetypes/application-pdf.png", type: "file", size: "210 KB", kind: "PDF Document" },
    ],
  },
  music: {
    label: "Music",
    path: "file:///home/user/Music",
    icon: "assets/places/folder-music.png",
    parent: "home",
    items: [],
  },
  pictures: {
    label: "Pictures",
    path: "file:///home/user/Pictures",
    icon: "assets/places/folder-pictures.png",
    parent: "home",
    items: [
      { name: "photo.jpg", icon: "assets/thumbnails/photo.jpg", type: "file", size: "1.4 MB", kind: "JPEG Image", thumb: true },
    ],
  },
  public: {
    label: "Public",
    path: "file:///home/user/Public",
    icon: "assets/places/folder-public.png",
    parent: "home",
    items: [],
  },
  templates: {
    label: "Templates",
    path: "file:///home/user/Templates",
    icon: "assets/places/folder-templates.png",
    parent: "home",
    items: [],
  },
  videos: {
    label: "Videos",
    path: "file:///home/user/Videos",
    icon: "assets/places/folder-videos.png",
    parent: "home",
    items: [],
  },
  system: {
    label: "System",
    path: "system:/",
    icon: "assets/places/computer.png",
    parent: null,
    items: [
      { name: "Home", icon: "assets/places/user-home.png", type: "folder", place: "home", size: "", kind: "Place" },
      { name: "Root", icon: "assets/places/drive-harddisk-root.png", type: "folder", place: "root", size: "", kind: "Place" },
      { name: "Trash", icon: "assets/places/user-trash.png", type: "folder", place: "trash", size: "", kind: "Place" },
      { name: "Network", icon: "assets/places/network-workgroup.png", type: "folder", place: "network", size: "", kind: "Place" },
    ],
  },
  root: {
    label: "Root",
    path: "file:///",
    icon: "assets/places/drive-harddisk-root.png",
    parent: "system",
    items: [
      { name: "bin", icon: "assets/places/folder.png", type: "folder", place: "empty", size: "4.0 KB", kind: "Folder" },
      { name: "etc", icon: "assets/places/folder.png", type: "folder", place: "empty", size: "4.0 KB", kind: "Folder" },
      { name: "home", icon: "assets/places/folder.png", type: "folder", place: "home", size: "4.0 KB", kind: "Folder" },
      { name: "usr", icon: "assets/places/folder.png", type: "folder", place: "empty", size: "4.0 KB", kind: "Folder" },
      { name: "var", icon: "assets/places/folder.png", type: "folder", place: "empty", size: "4.0 KB", kind: "Folder" },
      { name: "tmp", icon: "assets/places/folder.png", type: "folder", place: "empty", size: "4.0 KB", kind: "Folder" },
    ],
  },
  trash: {
    label: "Trash",
    path: "trash:/",
    icon: "assets/places/user-trash.png",
    parent: "system",
    items: [],
  },
  network: {
    label: "Network",
    path: "remote:/",
    icon: "assets/places/network-workgroup.png",
    parent: "system",
    /* Empty by default — no invented SMB peers */
    items: [],
  },
  empty: {
    label: "Folder",
    path: "file:///",
    icon: "assets/places/folder.png",
    parent: "root",
    items: [],
  },
};

const SIDEBAR = [
  { heading: "Places" },
  { id: "home", label: "Home", icon: "assets/places/user-home.png" },
  { id: "desktop", label: "Desktop", icon: "assets/places/user-desktop.png" },
  { id: "documents", label: "Documents", icon: "assets/places/folder-documents.png" },
  { id: "downloads", label: "Downloads", icon: "assets/places/folder-download.png" },
  { id: "trash", label: "Trash", icon: "assets/places/user-trash.png" },
  { heading: "System" },
  { id: "system", label: "System", icon: "assets/places/computer.png" },
  { id: "root", label: "Root", icon: "assets/places/drive-harddisk-root.png" },
  { id: "network", label: "Network", icon: "assets/places/network-workgroup.png" },
];

/* ---------- DOM ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const kmenu = $("#kmenu");
const kmenuBtn = $("#kmenu-btn");
const konqWindow = $("#konq-window");
const termWindow = $("#term-window");
const runDialog = $("#run-dialog");
const logoutDialog = $("#logout-dialog");
const volumePopup = $("#volume-popup");
const clockPopover = $("#clock-popover");
const toastEl = $("#toast");
const taskbar = $("#taskbar");
const clockText = $("#clock-text");

/* ---------- State ---------- */

let menuOpen = false;
let openSubmenu = null;
let konqPlace = "home";
let konqHistory = ["home"];
let konqHistIndex = 0;
let konqView = "icons"; // 'icons' | 'list'
let volume = 58;
let toastTimer = null;
let calMonth = new Date();
let windows = {
  konq: {
    open: false,
    minimized: false,
    maximized: false,
    title: "Home — Konqueror",
    icon: "assets/apps/konqueror.png",
  },
  term: {
    open: false,
    minimized: false,
    maximized: false,
    title: "Konsole",
    icon: "assets/apps/utilities-terminal.png",
  },
};
let dragState = null;
let activeWin = null;

/* ---------- Utils ---------- */

function appById(id) {
  return APPS.find((a) => a.id === id);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2000);
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/* Kicker clock applet — time only by default */
function updateClock() {
  const now = new Date();
  clockText.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
}

/* ---------- Submenus ---------- */

function buildSubmenus() {
  for (const [cat, ids] of Object.entries(CATEGORY_APPS)) {
    const panel = $(`#sub-${cat}`);
    if (!panel) continue;
    panel.innerHTML = "";
    if (!ids.length) {
      const empty = document.createElement("button");
      empty.type = "button";
      empty.className = "menu-item menu-item-dim";
      empty.disabled = true;
      empty.setAttribute("role", "menuitem");
      empty.innerHTML = "<span>No Entries</span>";
      panel.appendChild(empty);
      continue;
    }
    for (const id of ids) {
      const app = appById(id);
      if (!app) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-item";
      btn.setAttribute("role", "menuitem");
      btn.dataset.app = id;
      btn.innerHTML = `<img src="${app.icon}" alt="" class="menu-ico" draggable="false" /><span>${app.name}</span>`;
      panel.appendChild(btn);
    }
  }
}

/* ---------- Menus ---------- */

function closeSubmenu() {
  if (openSubmenu) {
    openSubmenu.hidden = true;
    openSubmenu = null;
  }
  $$(".menu-item.open").forEach((el) => el.classList.remove("open"));
}

function closeMenus() {
  menuOpen = false;
  kmenu.hidden = true;
  kmenuBtn.setAttribute("aria-expanded", "false");
  closeSubmenu();
}

function closeAllPopovers() {
  closeMenus();
  volumePopup.hidden = true;
  clockPopover.hidden = true;
  $("#volume-btn").setAttribute("aria-expanded", "false");
  $("#clock-btn").setAttribute("aria-expanded", "false");
}

function toggleKMenu() {
  if (menuOpen) {
    closeMenus();
    return;
  }
  closeAllPopovers();
  menuOpen = true;
  kmenu.hidden = false;
  kmenuBtn.setAttribute("aria-expanded", "true");
}

function showSubmenu(name, anchor) {
  const panel = $(`#sub-${name}`);
  if (!panel) return;
  closeSubmenu();
  openSubmenu = panel;
  panel.hidden = false;
  anchor.classList.add("open");

  const body = $(".kmenu-body");
  const bodyRect = body.getBoundingClientRect();
  const itemRect = anchor.getBoundingClientRect();
  /* Align submenu bottom near item when near bottom of menu */
  panel.style.bottom = "auto";
  panel.style.top = `${itemRect.top - bodyRect.top}px`;

  requestAnimationFrame(() => {
    const subRect = panel.getBoundingClientRect();
    const maxBottom = window.innerHeight - 40;
    if (subRect.bottom > maxBottom) {
      const adjust = subRect.bottom - maxBottom;
      panel.style.top = `${Math.max(0, itemRect.top - bodyRect.top - adjust)}px`;
    }
    if (subRect.top < 4) {
      panel.style.top = "0px";
    }
  });
}

/* ---------- Windows / taskbar ---------- */

function refreshTaskbar() {
  taskbar.innerHTML = "";
  for (const [id, win] of Object.entries(windows)) {
    if (!win.open) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-btn";
    if (activeWin === id && !win.minimized) btn.classList.add("active");
    if (win.minimized) btn.classList.add("minimized");
    btn.dataset.win = id;
    btn.title = win.title;
    btn.innerHTML = `<img src="${win.icon}" alt="" draggable="false" /><span>${win.title}</span>`;
    taskbar.appendChild(btn);
  }
}

function winEl(id) {
  return id === "konq" ? konqWindow : termWindow;
}

function focusWindow(id) {
  activeWin = id;
  konqWindow.style.zIndex = id === "konq" ? 30 : 24;
  termWindow.style.zIndex = id === "term" ? 30 : 24;
  refreshTaskbar();
}

function openWindow(id) {
  const win = windows[id];
  if (!win) return;
  win.open = true;
  win.minimized = false;
  const el = winEl(id);
  el.hidden = false;
  el.classList.remove("minimized");
  focusWindow(id);
  if (id === "konq") renderKonq();
  refreshTaskbar();
}

function closeWindow(id) {
  const win = windows[id];
  if (!win) return;
  win.open = false;
  win.minimized = false;
  win.maximized = false;
  const el = winEl(id);
  el.hidden = true;
  el.classList.remove("maximized", "minimized");
  if (activeWin === id) activeWin = null;
  refreshTaskbar();
}

function minimizeWindow(id) {
  const win = windows[id];
  if (!win || !win.open) return;
  win.minimized = true;
  winEl(id).classList.add("minimized");
  refreshTaskbar();
}

function restoreWindow(id) {
  const win = windows[id];
  if (!win) return;
  win.minimized = false;
  const el = winEl(id);
  el.hidden = false;
  el.classList.remove("minimized");
  focusWindow(id);
  refreshTaskbar();
}

function toggleMaximize(id) {
  const win = windows[id];
  if (!win || !win.open) return;
  win.maximized = !win.maximized;
  winEl(id).classList.toggle("maximized", win.maximized);
}

/* ---------- Konqueror ---------- */

function renderSidebar() {
  const side = $("#konq-sidebar");
  side.innerHTML = "";
  for (const entry of SIDEBAR) {
    if (entry.heading) {
      const h = document.createElement("div");
      h.className = "konq-side-heading";
      h.textContent = entry.heading;
      side.appendChild(h);
      continue;
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "konq-side-item" + (entry.id === konqPlace ? " active" : "");
    btn.dataset.place = entry.id;
    btn.innerHTML = `<img src="${entry.icon}" alt="" draggable="false" /><span>${entry.label}</span>`;
    side.appendChild(btn);
  }
}

function renderKonq() {
  const place = FS[konqPlace] || FS.home;
  const title = `${place.label} — Konqueror`;
  $("#konq-title").textContent = title;
  windows.konq.title = title;
  windows.konq.icon = "assets/apps/konqueror.png";
  $("#konq-location").value = place.path;

  const content = $("#konq-content");
  content.innerHTML = "";
  content.className = "konq-content " + (konqView === "list" ? "view-list" : "view-icons");

  if (konqView === "list") {
    const header = document.createElement("div");
    header.className = "konq-list-header";
    header.innerHTML = "<span>Name</span><span>Size</span><span>Type</span>";
    content.appendChild(header);
  }

  const items = place.items || [];
  for (const item of items) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "konq-item";
    btn.dataset.name = item.name;
    if (item.place) btn.dataset.place = item.place;
    btn.dataset.type = item.type;
    if (konqView === "list") {
      btn.innerHTML =
        `<img src="${item.icon}" alt="" draggable="false" />` +
        `<span>${item.name}</span>` +
        `<span class="konq-col-size">${item.size || "—"}</span>` +
        `<span class="konq-col-type">${item.kind || (item.type === "folder" ? "Folder" : "File")}</span>`;
    } else {
      btn.innerHTML = `<img src="${item.icon}" alt="" draggable="false" /><span>${item.name}</span>`;
    }
    content.appendChild(btn);
  }

  const n = items.length;
  $("#konq-status").textContent = n === 1 ? "1 item" : `${n} items`;
  renderSidebar();

  $("#konq-back").disabled = konqHistIndex <= 0;
  $("#konq-forward").disabled = konqHistIndex >= konqHistory.length - 1;
  $("#konq-up").disabled = !place.parent;

  $("#konq-view-icons").classList.toggle("active", konqView === "icons");
  $("#konq-view-list").classList.toggle("active", konqView === "list");
  $("#konq-view-icons").setAttribute("aria-pressed", String(konqView === "icons"));
  $("#konq-view-list").setAttribute("aria-pressed", String(konqView === "list"));

  refreshTaskbar();
}

function navigateKonq(place, { push = true } = {}) {
  if (!FS[place]) place = "empty";
  konqPlace = place;
  if (push) {
    konqHistory = konqHistory.slice(0, konqHistIndex + 1);
    konqHistory.push(place);
    konqHistIndex = konqHistory.length - 1;
  }
  renderKonq();
}

function openKonq(place = "home") {
  konqPlace = place;
  konqHistory = [place];
  konqHistIndex = 0;
  openWindow("konq");
  renderKonq();
}

function setKonqView(mode) {
  konqView = mode;
  renderKonq();
}

/* ---------- Launch ---------- */

function launchApp(app) {
  if (!app) return;
  closeAllPopovers();
  if (app.action === "run") {
    openRunDialog();
    return;
  }
  if (app.action === "search") {
    openKonq("home");
    return;
  }
  if (app.open === "konq") {
    openKonq(app.place || "home");
    return;
  }
  if (app.open === "term") {
    openWindow("term");
    return;
  }
  /* Silent stub — real TDE opens the app without a toast */
}

function handleAction(action) {
  closeAllPopovers();
  switch (action) {
    case "run":
      openRunDialog();
      break;
    case "lock":
      showToast("Session locked");
      break;
    case "logout":
    case "shutdown":
      openLogoutDialog();
      break;
    case "search":
      openKonq("home");
      break;
    default:
      break;
  }
}

function openRunDialog() {
  closeAllPopovers();
  runDialog.hidden = false;
  const input = $("#run-input");
  input.value = "";
  requestAnimationFrame(() => input.focus());
}

function closeRunDialog() {
  runDialog.hidden = true;
}

function openLogoutDialog() {
  closeAllPopovers();
  logoutDialog.hidden = false;
}

function closeLogoutDialog() {
  logoutDialog.hidden = true;
}

/* ---------- Volume ---------- */

function volumeIcon(v) {
  if (v <= 0) return "assets/status/audio-volume-muted.png";
  if (v < 33) return "assets/status/audio-volume-low.png";
  if (v < 66) return "assets/status/audio-volume-medium.png";
  return "assets/status/audio-volume-high.png";
}

function setVolume(v) {
  volume = Math.max(0, Math.min(100, v));
  $("#volume-slider").value = volume;
  $("#volume-label").textContent = `${volume}%`;
  const src = volumeIcon(volume);
  $("#volume-icon").src = src;
  $("#volume-popup-icon").src = src;
}

/* ---------- Calendar ---------- */

function renderCalendar() {
  const now = new Date();
  const y = calMonth.getFullYear();
  const m = calMonth.getMonth();
  $("#cal-header").textContent = `${WEEKDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  $("#cal-month-label").textContent = `${MONTHS[m]} ${y}`;

  const grid = $("#cal-grid");
  grid.innerHTML = "";

  /* Monday-first week (common in TDE locales; still fine for en) */
  const first = new Date(y, m, 1);
  let start = (first.getDay() + 6) % 7; // 0 = Monday
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevDays = new Date(y, m, 0).getDate();

  for (let i = 0; i < 42; i++) {
    const cell = document.createElement("div");
    cell.className = "cal-day";
    let dayNum;
    let muted = false;
    if (i < start) {
      dayNum = prevDays - start + i + 1;
      muted = true;
    } else if (i >= start + daysInMonth) {
      dayNum = i - start - daysInMonth + 1;
      muted = true;
    } else {
      dayNum = i - start + 1;
      if (dayNum === now.getDate() && m === now.getMonth() && y === now.getFullYear()) {
        cell.classList.add("today");
      }
    }
    if (muted) cell.classList.add("muted");
    cell.textContent = String(dayNum);
    grid.appendChild(cell);
  }
}

/* ---------- Drag windows ---------- */

function startDrag(e, id) {
  if (windows[id]?.maximized) return;
  if (e.button !== 0) return;
  const el = winEl(id);
  const rect = el.getBoundingClientRect();
  dragState = {
    id,
    ox: e.clientX - rect.left,
    oy: e.clientY - rect.top,
  };
  focusWindow(id);
  e.preventDefault();
}

function onPointerMove(e) {
  if (!dragState) return;
  const el = winEl(dragState.id);
  const x = Math.max(0, Math.min(window.innerWidth - 80, e.clientX - dragState.ox));
  const y = Math.max(0, Math.min(window.innerHeight - 60, e.clientY - dragState.oy));
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
}

function onPointerUp() {
  dragState = null;
}

/* ---------- Events ---------- */

function initEvents() {
  kmenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleKMenu();
  });

  /* K menu hover/click for categories */
  kmenu.addEventListener("mouseover", (e) => {
    const item = e.target.closest(".menu-item.has-sub");
    if (!item || !kmenu.contains(item)) return;
    showSubmenu(item.dataset.sub, item);
  });

  kmenu.addEventListener("click", (e) => {
    const item = e.target.closest(".menu-item");
    if (!item || item.disabled) return;
    if (item.classList.contains("has-sub")) {
      showSubmenu(item.dataset.sub, item);
      return;
    }
    if (item.dataset.app) {
      launchApp(appById(item.dataset.app));
      return;
    }
    if (item.dataset.action) {
      handleAction(item.dataset.action);
    }
  });

  /* Desktop icons */
  $("#desktop-icons").addEventListener("dblclick", (e) => {
    const icon = e.target.closest(".desk-icon");
    if (!icon) return;
    openKonq(icon.dataset.place || "home");
  });
  $("#desktop-icons").addEventListener("click", (e) => {
    const icon = e.target.closest(".desk-icon");
    $$(".desk-icon").forEach((el) => el.classList.remove("selected"));
    if (icon) icon.classList.add("selected");
  });

  /* Panel launchers */
  $("#home-btn").addEventListener("click", () => openKonq("home"));
  $("#browser-btn").addEventListener("click", () => launchApp(appById("konqueror")));

  /* Pager */
  $("#pager").addEventListener("click", (e) => {
    const btn = e.target.closest(".pager-btn");
    if (!btn) return;
    $$(".pager-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });

  /* Taskbar */
  taskbar.addEventListener("click", (e) => {
    const btn = e.target.closest(".task-btn");
    if (!btn) return;
    const id = btn.dataset.win;
    const win = windows[id];
    if (!win) return;
    if (win.minimized) restoreWindow(id);
    else if (activeWin === id) minimizeWindow(id);
    else {
      restoreWindow(id);
      focusWindow(id);
    }
  });

  /* Window chrome */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".twin-btn[data-win]");
    if (!btn) return;
    const id = btn.dataset.win;
    const act = btn.dataset.act;
    if (act === "close") closeWindow(id);
    else if (act === "min") minimizeWindow(id);
    else if (act === "max") toggleMaximize(id);
  });

  $("#konq-titlebar").addEventListener("dblclick", () => toggleMaximize("konq"));
  $("#term-titlebar").addEventListener("dblclick", () => toggleMaximize("term"));
  $("#konq-titlebar").addEventListener("pointerdown", (e) => {
    if (e.target.closest(".twin-btn, .twin-menu-btn")) return;
    startDrag(e, "konq");
  });
  $("#term-titlebar").addEventListener("pointerdown", (e) => {
    if (e.target.closest(".twin-btn, .twin-menu-btn")) return;
    startDrag(e, "term");
  });
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);

  /* Konqueror navigation */
  $("#konq-back").addEventListener("click", () => {
    if (konqHistIndex <= 0) return;
    konqHistIndex -= 1;
    konqPlace = konqHistory[konqHistIndex];
    renderKonq();
  });
  $("#konq-forward").addEventListener("click", () => {
    if (konqHistIndex >= konqHistory.length - 1) return;
    konqHistIndex += 1;
    konqPlace = konqHistory[konqHistIndex];
    renderKonq();
  });
  $("#konq-up").addEventListener("click", () => {
    const parent = FS[konqPlace]?.parent;
    if (parent) navigateKonq(parent);
  });
  $("#konq-home").addEventListener("click", () => navigateKonq("home"));
  $("#konq-reload").addEventListener("click", () => renderKonq());
  $("#konq-view-icons").addEventListener("click", () => setKonqView("icons"));
  $("#konq-view-list").addEventListener("click", () => setKonqView("list"));

  $("#konq-sidebar").addEventListener("click", (e) => {
    const item = e.target.closest(".konq-side-item");
    if (item?.dataset.place) navigateKonq(item.dataset.place);
  });

  $("#konq-content").addEventListener("dblclick", (e) => {
    const item = e.target.closest(".konq-item");
    if (!item) return;
    if (item.dataset.place) navigateKonq(item.dataset.place);
  });
  $("#konq-content").addEventListener("click", (e) => {
    const item = e.target.closest(".konq-item");
    $$("#konq-content .konq-item").forEach((el) => el.classList.remove("selected"));
    if (item) item.classList.add("selected");
  });

  /* Volume */
  $("#volume-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const open = volumePopup.hidden;
    closeAllPopovers();
    if (open) {
      volumePopup.hidden = false;
      $("#volume-btn").setAttribute("aria-expanded", "true");
    }
  });
  $("#volume-slider").addEventListener("input", (e) => setVolume(Number(e.target.value)));

  /* Clock / calendar */
  $("#clock-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const open = clockPopover.hidden;
    closeAllPopovers();
    if (open) {
      renderCalendar();
      clockPopover.hidden = false;
      $("#clock-btn").setAttribute("aria-expanded", "true");
    }
  });
  $("#cal-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  $("#cal-next").addEventListener("click", (e) => {
    e.stopPropagation();
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1);
    renderCalendar();
  });

  /* Tray stubs */
  $("#klipper-btn").addEventListener("click", () => {
    /* Klipper opens quietly in real TDE */
  });
  $("#net-btn").addEventListener("click", () => {
    /* Network status — no toast */
  });

  /* Run dialog */
  $("#run-cancel").addEventListener("click", closeRunDialog);
  $("#run-dialog .twin-close").addEventListener("click", closeRunDialog);
  $("#run-ok").addEventListener("click", () => {
    const cmd = $("#run-input").value.trim().toLowerCase();
    closeRunDialog();
    if (!cmd) return;
    if (cmd === "konqueror" || cmd === "kfmclient" || cmd.includes("home")) openKonq("home");
    else if (cmd === "konsole" || cmd === "terminal") openWindow("term");
    else if ($("#run-terminal").checked) openWindow("term");
  });
  $("#run-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#run-ok").click();
  });

  /* Logout dialog */
  $("#logout-cancel").addEventListener("click", closeLogoutDialog);
  $("#logout-dialog .twin-close").addEventListener("click", closeLogoutDialog);
  logoutDialog.addEventListener("click", (e) => {
    const action = e.target.closest("[data-logout]");
    if (!action) return;
    closeLogoutDialog();
    const kind = action.dataset.logout;
    if (kind === "lock") showToast("Session locked");
    else if (kind === "logout") showToast("Logging out…");
    else if (kind === "reboot") showToast("Restarting computer…");
    else if (kind === "shutdown") showToast("Turning off computer…");
  });

  /* Backdrop click closes dialogs */
  runDialog.addEventListener("click", (e) => {
    if (e.target === runDialog) closeRunDialog();
  });
  logoutDialog.addEventListener("click", (e) => {
    if (e.target === logoutDialog) closeLogoutDialog();
  });

  /* Focus windows on click */
  konqWindow.addEventListener("mousedown", () => focusWindow("konq"));
  termWindow.addEventListener("mousedown", () => focusWindow("term"));

  /* Click desktop closes menus */
  document.addEventListener("click", (e) => {
    if (e.target.closest("#kmenu, #kmenu-btn, #volume-popup, #volume-btn, #clock-popover, #clock-btn")) return;
    closeAllPopovers();
  });

  /* Escape */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
    if (typeof startOverlay !== "undefined" && startOverlay && !startOverlay.hidden) {
      /* Keep overlay until they choose fullscreen or continue */
      return;
    }
      if (!runDialog.hidden) {
        closeRunDialog();
        return;
      }
      if (!logoutDialog.hidden) {
        closeLogoutDialog();
        return;
      }
      closeAllPopovers();
      return;
    }
    /* Alt+F2 Run Command */
    if (e.altKey && e.key === "F2") {
      e.preventDefault();
      openRunDialog();
      return;
    }
    /* Super / Meta opens K Menu (when browser allows) */
    if (e.key === "Meta" || e.key === "OS") {
      e.preventDefault();
      toggleKMenu();
    }
  });
}

/* ---------- Boot ---------- */

function init() {
  buildSubmenus();
  initEvents();
  updateClock();
  setInterval(updateClock, 1000);
  setVolume(58);
  /* Clean desktop: no app windows open on load */
}

init();

/* ---------- Start overlay / fullscreen ---------- */

const startOverlay = document.getElementById("start-overlay");
const startFullscreenBtn = document.getElementById("start-fullscreen-btn");
const startSkipBtn = document.getElementById("start-skip-btn");

function dismissStartOverlay() {
  if (startOverlay) startOverlay.hidden = true;
}

async function enterFullscreenPreview() {
  const target = document.documentElement;
  try {
    if (target.requestFullscreen) await target.requestFullscreen();
    else if (target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
    else if (target.msRequestFullscreen) await target.msRequestFullscreen();
  } catch {
    /* Browser denied or unsupported — still enter the mockup */
  }
  dismissStartOverlay();
}

if (startFullscreenBtn) {
  startFullscreenBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    enterFullscreenPreview();
  });
}

if (startSkipBtn) {
  startSkipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissStartOverlay();
  });
}

if (startOverlay) {
  startOverlay.addEventListener("click", (e) => e.stopPropagation());
  startOverlay.querySelector(".start-overlay-card")?.addEventListener("click", (e) => e.stopPropagation());
}
