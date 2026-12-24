// Show a text tile when a manufacturer image can't be loaded.
document.addEventListener("error", function (e) {
  var img = e.target;
  if (img.tagName !== "IMG") return;
  if (img.closest(".pimg")) img.closest(".pimg").classList.add("noimg");
  else if (img.classList.contains("thumb")) img.style.visibility = "hidden";
}, true);
document.addEventListener("click", function (e) {
  var t = e.target.closest("[data-menu]");
  if (t) document.querySelector(".nav").classList.toggle("open");
});
// AI photo check: show the chosen photos, and block a second click while the AI works.
document.addEventListener("change", function (e) {
  if (e.target.id !== "id_photos") return;
  var box = document.querySelector("[data-photo-preview]");
  box.textContent = "";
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
