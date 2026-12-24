// Show a text tile when a manufacturer image can't be loaded.
document.addEventListener("error", function (e) {
  var img = e.target;
  if (img.tagName !== "IMG") return;
  if (img.closest(".pimg")) img.closest(".pimg").classList.add("noimg");
  else if (img.classList.contains("thumb")) img.style.visibility = "hidden";
}, true);
document.addEventListener("click", function (e) {
  var t = e.target.closest("[data-menu]");
  if (t) t.setAttribute("aria-expanded", document.querySelector(".nav").classList.toggle("open"));
});
// AI photo check: show the chosen photos, and block a second click while the AI works.
document.addEventListener("change", function (e) {
  if (e.target.id !== "id_photos") return;
  var box = document.querySelector("[data-photo-preview]");
  box.textContent = "";
  document.querySelector("[data-photo-count]").textContent = e.target.files.length ? e.target.files.length + " photo chuni" : "JPG, PNG ya WebP";
  Array.prototype.slice.call(e.target.files, 0, 3).forEach(function (f) {
    var img = document.createElement("img");
    img.src = URL.createObjectURL(f);
    img.alt = f.name;
    box.appendChild(img);
  });
});
document.addEventListener("submit", function (e) {
  if (!e.target.matches("[data-photo-form]")) return;
  e.target.querySelector("button").disabled = true;
  e.target.querySelector("[data-photo-wait]").hidden = false;
});
window.addEventListener("pageshow", function (e) {
  if (e.persisted && document.querySelector("[data-photo-form]")) location.reload();
});
// On a phone the wide tables turn into cards: give every cell the name of its column.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("table.stack").forEach(function (table) {
    var names = [].map.call(table.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
    table.querySelectorAll("tbody tr").forEach(function (row) {
      [].forEach.call(row.cells, function (cell, i) { if (names[i] && cell.colSpan === 1) cell.dataset.label = names[i]; });
    });
  });
});
// Search box that filters the cards on the same page.
document.addEventListener("input", function (e) {
  if (!e.target.matches("[data-filter]")) return;
  var q = e.target.value.trim().toLowerCase(), shown = 0;
  document.querySelectorAll(e.target.dataset.filter).forEach(function (card) {
    var links = [].slice.call(card.querySelectorAll("a")), whole = card.querySelector("h3").textContent.toLowerCase().indexOf(q) >= 0, hits = 0;
    links.forEach(function (a) { a.hidden = !whole && a.textContent.toLowerCase().indexOf(q) < 0; if (!a.hidden) hits++; });
    card.hidden = !hits; if (hits) shown++;
  });
  document.querySelector("[data-filter-none]").hidden = shown > 0;
});
