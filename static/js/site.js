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
