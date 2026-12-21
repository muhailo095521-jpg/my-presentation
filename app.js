"use strict";

const books = [
  {id:"tyhrolovy", title:"Тигролови", author:"Іван Багряний", genre:"Пригоди", year:1944, rating:"4.8", mood:["Пригодницький","Напружений"], art:"mountain", bg:"#28483f", ink:"#f1d8a2", accent:"#b97a4c", description:"Історія Григорія Многогрішного, який тікає з ешелону смерті й знаходить волю та людяність у далекосхідній тайзі."},
  {id:"misto", title:"Місто", author:"Валер’ян Підмогильний", genre:"Роман", year:1928, rating:"4.7", mood:["Задумливий","Напружений"], art:"city", bg:"#694134", ink:"#f4d8af", accent:"#d49157", description:"Степан Радченко приїздить до Києва й прагне підкорити місто. Урбаністичний роман про амбіції, зміни та пошук себе."},
  {id:"lisova", title:"Лісова пісня", author:"Леся Українка", genre:"Драма", year:1911, rating:"4.9", mood:["Затишний","Задумливий"], art:"forest", bg:"#3b5042", ink:"#f2e1b8", accent:"#bb9a65", description:"Лірична драма про кохання Мавки й Лукаша, свободу, красу природи та складний вибір між двома світами."},
  {id:"kaidashi", title:"Кайдашева сім’я", author:"Іван Нечуй-Левицький", genre:"Повість", year:1879, rating:"4.8", mood:["Затишний"], art:"house", bg:"#a35d45", ink:"#ffe4b9", accent:"#e4ac70", description:"Іронічна повість про родину Кайдашів, щоденні сварки, традиції та характери українського села."},
  {id:"prince", title:"Маленький принц", author:"Антуан де Сент-Екзюпері", genre:"Казка", year:1943, rating:"4.9", mood:["Затишний","Задумливий"], art:"planet", bg:"#344963", ink:"#f5dda1", accent:"#d7a25f", description:"Філософська казка про мандрівку маленького принца, його троянду та важливі речі, які можна побачити серцем."},
  {id:"pride", title:"Гордість і упередження", author:"Джейн Остін", genre:"Роман", year:1813, rating:"4.8", mood:["Романтичний","Затишний"], art:"garden", bg:"#72505b", ink:"#f9dfc7", accent:"#cf9c83", description:"Дотепний роман про Елізабет Беннет, упередження, суспільні умовності та кохання."},
  {id:"hobbit", title:"Гобіт", author:"Дж. Р. Р. Толкін", genre:"Пригоди", year:1937, rating:"4.9", mood:["Пригодницький","Затишний"], art:"castle", bg:"#45513b", ink:"#f4dfa9", accent:"#c59b5d", description:"Більбо Торбин вирушає в несподівану подорож із гномами, зустрічаючи небезпеки й відкриваючи власну сміливість."},
  {id:"eyre", title:"Джейн Ейр", author:"Шарлотта Бронте", genre:"Роман", year:1847, rating:"4.7", mood:["Романтичний","Напружений","Задумливий"], art:"gothic", bg:"#55404b", ink:"#f2d6bd", accent:"#b68172", description:"Роман про сироту Джейн, її дорослішання, незалежність і почуття, що випробовують її принципи."}
];
const biographies = {
  "Іван Багряний":"Український письменник і публіцист, автор пригодницьких та історичних романів. У його прозі важливе місце посідають свобода й людська гідність.",
  "Валер’ян Підмогильний":"Український прозаїк і перекладач, один із представників літератури 1920-х років. Його роман «Місто» став знаковим твором української урбаністичної прози.",
  "Леся Українка":"Українська поетеса, драматургиня й перекладачка. Її творчість поєднує міфологічні образи, філософські теми та мотив свободи.",
  "Іван Нечуй-Левицький":"Український письменник, відомий реалістичними повістями про побут і характери українського народу.",
  "Антуан де Сент-Екзюпері":"Французький письменник і льотчик, автор «Маленького принца» та творів про авіацію і людську відповідальність.",
  "Джейн Остін":"Англійська письменниця, відома тонкою іронією та спостереженнями за суспільними звичаями й стосунками.",
  "Дж. Р. Р. Толкін":"Англійський письменник і філолог, автор «Гобіта» та творець світу Середзем’я.",
  "Шарлотта Бронте":"Англійська письменниця XIX століття, авторка роману «Джейн Ейр»."
};
const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId = id => books.find(b => b.id === id);
const storageKey = "bookspace-v1";
let state = {library:{}, notes:[], goal:12, favorites:[], collections:[]};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
  if (saved && typeof saved.library === "object" && saved.library && Array.isArray(saved.notes)) {
    state = {library:saved.library, notes:saved.notes, goal:Math.min(999, Math.max(1, Number(saved.goal) || 12)), favorites:Array.isArray(saved.favorites) ? saved.favorites : [], collections:Array.isArray(saved.collections) ? saved.collections : []};
  }
} catch (_) {}
let genre = "Усі", query = "", mood = "Затишний", tab = "Усі";
let toastTimer;
function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch (_) { toast("Не вдалося зберегти дані в браузері."); }
}
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600);
}
const drawings = {
  mountain: `<circle cx="125" cy="96" r="20" fill="A" opacity=".85"/><path d="M0 170 47 109 73 137 108 94 180 176V227H0Z" fill="A" opacity=".7"/><path d="m21 146 26-37 26 28 35-43 26 30-25-15-18 19-15-10-16 24-13-16Z" fill="I"/><path d="M0 186 44 150 77 175 123 141 180 174V260H0Z" fill="B"/><path d="M0 201 38 180 80 196 120 170 180 196V260H0Z" fill="A" opacity=".75"/>`,
  city: `<circle cx="126" cy="91" r="19" fill="A"/><path d="M0 181V135H18V113H31V141H45V104H56V131H72V119H86V148H98V112H115V128H128V100H142V135H159V115H180V206Z" fill="A"/><path d="M0 190 180 164V260H0Z" fill="B"/><path d="M0 214 180 178M0 230 180 194M0 248 180 210" stroke="I" opacity=".45" stroke-width="2"/>`,
  forest: `<circle cx="90" cy="108" r="25" fill="A"/><path d="M0 180Q45 145 90 170T180 160V260H0Z" fill="B"/><g fill="A"><path d="m15 115-19 40h12l-16 28h20v25h6v-25h17l-14-28h11Z"/><path d="m150 108-21 42h13l-18 34h22v30h7v-30h20l-17-34h12Z"/><path d="m48 139-15 30h9l-13 23h15v22h6v-22h15l-12-23h8Z"/></g><path d="M75 260Q120 217 98 180Q131 217 112 260" fill="I" opacity=".7"/>`,
  house: `<circle cx="124" cy="94" r="19" fill="A"/><path d="M0 181Q45 153 95 174T180 164V260H0Z" fill="A"/><path d="M42 157 88 119 137 157V205H42Z" fill="I"/><path d="m32 157 56-49 60 49-12 5-48-40-44 40Z" fill="B"/><path d="M80 174h19v31H80Zm-27-8h16v17H53Zm55 0h16v17h-16Z" fill="B"/><path d="M0 214q44-16 90 1t90-5v50H0Z" fill="B" opacity=".65"/>`,
  planet: `<circle cx="91" cy="158" r="49" fill="A"/><ellipse cx="91" cy="157" rx="68" ry="13" transform="rotate(-17 91 157)" fill="none" stroke="I" stroke-width="2"/><path d="m42 91 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm99 8 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="I"/><path d="M77 155q14-15 28 0M90 148v-22m0 7q-11-13-16-5m16 1q9-13 15-7" stroke="B" stroke-width="3" fill="none"/>`,
  garden: `<circle cx="90" cy="147" r="42" fill="A" opacity=".65"/><g fill="none" stroke="I" stroke-width="2"><path d="M23 225Q49 178 58 117M157 225q-26-47-35-108"/><path d="M35 199q-22-9-22-26 22 2 22 26Zm8-22q-18-14-14-30 19 8 14 30Zm8-24q-12-18-6-31 16 12 6 31Zm94 46q22-9 22-26-22 2-22 26Zm-8-22q18-14 14-30-19 8-14 30Zm-8-24q12-18 6-31-16 12-6 31Z"/></g><path d="M69 194q21-28 42 0l-7 20H76Z" fill="B"/>`,
  castle: `<circle cx="121" cy="94" r="20" fill="A"/><path d="M0 187 44 148 65 165 92 140 120 160 180 128V260H0Z" fill="A"/><path d="M53 164v-34h12v-17l8-12 8 12v17h12v-9l9-16 9 16v26h12v24Z" fill="B"/><path d="M0 202q45-28 90-12t90-12v82H0Z" fill="B" opacity=".8"/><path d="M68 260q8-39 38-71-17 40-13 71" fill="I" opacity=".7"/>`,
  gothic: `<circle cx="112" cy="104" r="25" fill="A"/><path d="M26 196v-40l22-22 22 22v-33l20-27 20 27v28l18-19 24 25v39Z" fill="B"/><path d="M81 141v-15l9-12 9 12v15Zm-43 24v-8l10-11 10 11v8Zm82 0v-8l8-9 9 9v8Z" fill="I"/><path d="M0 205q50-24 90-7t90-7v69H0Z" fill="B" opacity=".85"/>`
};
function cover(b, mini = false) {
  const art = drawings[b.art].replace(/"A"/g, '"' + b.accent + '"').replace(/"I"/g, '"' + b.ink + '"').replace(/"B"/g, '"' + b.bg + '"');
  return `<span class="cover${mini ? " mini-cover" : ""}" style="--cover-bg:${b.bg};--cover-ink:${b.ink}"><svg class="cover-art" viewBox="0 0 180 260" preserveAspectRatio="none" aria-hidden="true"><path d="M12 82H168M12 85H168" stroke="currentColor" opacity=".35"/>${art}<path d="M8 241H172M8 245H172" stroke="currentColor" opacity=".5"/></svg><span class="cover-author">${esc(b.author)}</span><span class="cover-title">${esc(b.title)}</span></span>`;
}
const bookmark = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.5h12v17l-6-4-6 4z" stroke-linejoin="round"/></svg>';
const statuses = ["До читання","Читаю","Прочитано"];
function renderFilters() {
  $("filters").innerHTML = ["Усі","Роман","Пригоди","Драма","Повість","Казка"].map(g => `<button class="chip ${genre === g ? "active":""}" data-genre="${g}" aria-pressed="${genre === g}">${g}</button>`).join("");
}
function renderCatalog() {
  const q = query.trim().toLocaleLowerCase("uk");
  const filtered = books.filter(b => (genre === "Усі" || b.genre === genre) && (!q || (b.title + " " + b.author).toLocaleLowerCase("uk").includes(q)));
  $("book-grid").innerHTML = filtered.map(b => {
    const saved = Boolean(state.library[b.id]);
    return `<article class="book-card"><button class="cover-stage" data-detail="${b.id}" aria-label="Відкрити: ${esc(b.title)}">${cover(b)}</button><div class="card-body"><div class="card-meta"><span>${b.genre} · ${b.year}</span><span class="rating" title="Умовна оцінка редакції">★ ${b.rating}</span></div><button class="card-title" data-detail="${b.id}">${esc(b.title)}</button><div class="card-author">${esc(b.author)}</div><div class="card-footer"><button class="details-link" data-detail="${b.id}">Детальніше ↗</button><button class="save-button ${saved ? "saved":""}" data-save="${b.id}" aria-label="${saved ? "Відкрити статус" : "Додати до бібліотеки"}: ${esc(b.title)}">${bookmark} ${saved ? "Збережено" : "Зберегти"}</button></div></div></article>`;
  }).join("");
  $("catalog-empty").hidden = filtered.length > 0;
}
function renderDaily() {
  const day = Math.floor(Date.now() / 86400000);
  const b = books[day % books.length];
  $("daily-card").innerHTML = cover(b,true) + `<span><span class="daily-label">КНИЖКА ДНЯ</span><strong>${esc(b.title)}</strong><small>${esc(b.author)} · ↗</small></span>`;
  $("daily-card").dataset.detail = b.id;
}
function renderMoods() {
  $("moods").innerHTML = ["Затишний","Пригодницький","Задумливий","Романтичний","Напружений"].map(m => `<button class="chip ${m === mood ? "active":""}" data-mood="${m}" aria-pressed="${m === mood}">${m}</button>`).join("");
  $("mood-results").innerHTML = books.filter(b => b.mood.includes(mood)).slice(0,3).map(b => `<button class="mood-result" data-detail="${b.id}">${cover(b,true)}<span><strong>${esc(b.title)}</strong><small>${esc(b.author)}</small></span></button>`).join("");
}
function renderAuthors() {
  $("author-grid").innerHTML = books.map(b => `<button class="author-card" data-author="${esc(b.author)}"><span class="author-initials">${esc(b.author.split(" ").filter(Boolean).map(s=>s[0]).slice(0,2).join(""))}</span><span><strong>${esc(b.author)}</strong><small>${esc(b.title)}</small></span></button>`).join("");
}
function renderLibrary() {
  const entries = books.filter(b => statuses.includes(state.library[b.id]) || state.favorites.includes(b.id));
  $("nav-count").textContent = entries.length;
  $("nav-count").hidden = !entries.length;
  $("library-tabs").innerHTML = ["Усі",...statuses,"Обране"].map(s => `<button class="chip ${s === tab ? "active":""}" data-tab="${s}" aria-pressed="${s === tab}">${s}</button>`).join("");
  const shown = entries.filter(b => tab === "Усі" || (tab === "Обране" ? state.favorites.includes(b.id) : state.library[b.id] === tab));
  $("library-list").innerHTML = shown.length ? shown.map(b => `<div class="library-item">${cover(b,true)}<div class="item-info"><strong>${esc(b.title)}</strong><small>${esc(b.author)}</small></div><select data-status="${b.id}" aria-label="Статус: ${esc(b.title)}">${statusOptions(state.library[b.id])}</select><button class="remove" data-remove-book="${b.id}" aria-label="Видалити ${esc(b.title)}">×</button></div>`).join("") : '<p class="library-empty">Тут поки немає книжок. Додай їх із каталогу кнопкою «Зберегти».</p>';
  const read = entries.filter(b => state.library[b.id] === "Прочитано").length;
  $("goal-number").textContent = read + " / " + state.goal;
  $("goal-progress").style.width = Math.min(100, read / state.goal * 100) + "%";
  $("goal-input").value = state.goal;
}
function statusOptions(current) {
  return `<option value="" ${!current ? "selected":""}>Без статусу</option>` + statuses.map(s => `<option ${s === current ? "selected":""}>${s}</option>`).join("");
}
function renderNotes() {
  const valid = state.notes.filter(n => n && byId(n.book));
  $("notes").innerHTML = valid.length ? valid.map(n => `<article class="note"><div class="note-head"><span>${esc(n.type)}${n.page ? " · с. " + esc(n.page):""}</span><button class="remove" data-remove-note="${esc(n.id)}" aria-label="Видалити запис">×</button></div><h3>${esc(byId(n.book).title)}</h3><p>${esc(n.text)}</p></article>`).join("") : '<p class="empty">Тут з’являться твої записи.</p>';
}
function refresh() { renderCatalog(); renderLibrary(); renderNotes(); renderCollections(); }
function openDetail(id) {
  const b = byId(id);
  if (!b) return;
  $("dialog-content").innerHTML = `<div class="detail-layout">${cover(b)}<div><div class="kicker"><span></span> ${b.genre} · ${b.year}</div><h2>${esc(b.title)}</h2><div class="card-author">${esc(b.author)}</div><p>${esc(b.description)}</p><label for="detail-status">Статус у бібліотеці</label><select id="detail-status" data-detail-status="${b.id}">${statusOptions(state.library[b.id])}</select><div class="dialog-actions"><button class="small-button" data-favorite="${b.id}">${state.favorites.includes(b.id) ? "Прибрати з обраного" : "До обраного"}</button><button class="small-button" data-journal-book="${b.id}">Додати запис</button></div>${collectionChoices(b.id)}</div></div>`;
  if (!$("detail-dialog").open) $("detail-dialog").showModal();
}
function openAuthor(name) {
  if (!biographies[name]) return;
  const b = books.find(item => item.author === name);
  $("dialog-content").innerHTML = `<div class="kicker"><span></span> АВТОР</div><h2>${esc(name)}</h2><p>${esc(biographies[name])}</p><button class="small-button" data-detail="${b.id}">Переглянути «${esc(b.title)}»</button>`;
  if (!$("detail-dialog").open) $("detail-dialog").showModal();
}
function setStatus(id, status) {
  if (!byId(id)) return;
  if (statuses.includes(status)) state.library[id] = status;
  else delete state.library[id];
  persist(); refresh();
}
$("search").addEventListener("input", e => { query = e.target.value; renderCatalog(); });
$("goal-form").addEventListener("submit", e => {
  e.preventDefault();
  const n = Number($("goal-input").value);
  if (Number.isInteger(n) && n >= 1 && n <= 999) { state.goal = n; persist(); renderLibrary(); toast("Читацьку мету збережено."); }
});
$("note-book").innerHTML = books.map(b => `<option value="${b.id}">${esc(b.title)} — ${esc(b.author)}</option>`).join("");
$("journal-form").addEventListener("submit", e => {
  e.preventDefault();
  const text = $("note-text").value.trim();
  if (!text || !byId($("note-book").value)) return;
  state.notes.unshift({id:Date.now().toString(36) + Math.random().toString(36).slice(2,8), book:$("note-book").value, page:$("note-page").value, type:$("note-type").value, text});
  persist(); renderNotes(); $("note-text").value = ""; $("note-page").value = ""; toast("Запис збережено.");
});
$("random-book").addEventListener("click", () => openDetail(books[Math.floor(Math.random() * books.length)].id));
document.querySelector(".close-dialog").addEventListener("click", () => $("detail-dialog").close());
$("detail-dialog").addEventListener("click", e => { if (e.target === $("detail-dialog")) $("detail-dialog").close(); });
document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  const d = el.dataset;
  if (d.genre) { genre = d.genre; renderFilters(); renderCatalog(); }
  else if (d.mood) { mood = d.mood; renderMoods(); }
  else if (d.tab) { tab = d.tab; renderLibrary(); }
  else if (d.detail) openDetail(d.detail);
  else if (d.author) openAuthor(d.author);
  else if (d.save) {
    if (state.library[d.save]) openDetail(d.save);
    else { setStatus(d.save,"До читання"); toast("Книжку додано до бібліотеки."); }
  }
  else if (d.favorite) { const id = d.favorite; state.favorites = state.favorites.includes(id) ? state.favorites.filter(x => x !== id) : [...state.favorites,id]; persist(); refresh(); openDetail(id); toast("Обране оновлено."); }
  else if (d.removeCollection) { state.collections = state.collections.filter(c => c.id !== d.removeCollection); persist(); renderCollections(); toast("Список видалено."); }
  else if (d.removeBook) { state.favorites = state.favorites.filter(id => id !== d.removeBook); setStatus(d.removeBook,""); toast("Книжку видалено з бібліотеки."); }
  else if (d.removeNote) { state.notes = state.notes.filter(n => n.id !== d.removeNote); persist(); renderNotes(); toast("Запис видалено."); }
  else if (d.journalBook) {
    $("detail-dialog").close(); $("note-book").value = d.journalBook;
    location.hash = "journal"; $("note-text").focus({preventScroll:true});
  }
});
document.addEventListener("change", e => {
  const d = e.target.dataset;
  if (d.status) { setStatus(d.status,e.target.value); toast("Статус оновлено."); }
  if (d.collectionBook) { const c = state.collections.find(x => x.id === d.collectionId); if (c) { c.books = e.target.checked ? [...new Set([...c.books,d.collectionBook])] : c.books.filter(x => x !== d.collectionBook); persist(); renderCollections(); } }
  if (d.detailStatus) { setStatus(d.detailStatus,e.target.value); toast("Статус оновлено."); }
});
const menu = document.querySelector(".menu-toggle");
function closeMenu() { $("navigation").classList.remove("open"); menu.setAttribute("aria-expanded","false"); menu.setAttribute("aria-label","Відкрити меню"); }
menu.addEventListener("click", () => {
  const open = $("navigation").classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open)); menu.setAttribute("aria-label",open ? "Закрити меню":"Відкрити меню");
});
$("navigation").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
renderFilters(); renderDaily(); renderMoods(); renderAuthors(); refresh();

function collectionChoices(bookId) {
  if (!state.collections.length) return "";
  return `<div class="collection-choices"><label>Тематичні списки</label>${state.collections.map(c => `<label class="check-label"><input type="checkbox" data-collection-book="${bookId}" data-collection-id="${esc(c.id)}" ${c.books.includes(bookId) ? "checked":""}> ${esc(c.name)}</label>`).join("")}</div>`;
}
function renderCollections() {
  $("collection-list").innerHTML = state.collections.length ? state.collections.map(c => `<div class="collection-entry"><strong>${esc(c.name)}</strong><button class="remove" data-remove-collection="${esc(c.id)}" aria-label="Видалити список">×</button><div>${c.books.map(byId).filter(Boolean).map(b => `<button class="details-link" data-detail="${b.id}">${esc(b.title)}</button>`).join(" · ") || "Додай книжки через їхню картку."}</div></div>`).join("") : '<p class="library-empty">Створи список і додай до нього книжки з карток каталогу.</p>';
}
$("collection-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("collection-name").value.trim();
  if (!name) return;
  state.collections.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2,8), name, books:[]});
  persist(); renderCollections(); $("collection-name").value = ""; toast("Список створено.");
});
