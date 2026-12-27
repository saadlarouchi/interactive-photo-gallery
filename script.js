const display = document.getElementById("image");

function upDate(previewPic) {
  display.textContent = previewPic.alt;
  display.style.backgroundImage = 'url("' + previewPic.src + '")';
  display.classList.add("showing");
}

function unDo() {
  display.style.backgroundImage = "url('')";
  display.textContent = "Hover over an image below to display here.";
  display.classList.remove("showing");
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") unDo();
});
document.addEventListener("click", event => {
  if (!event.target.matches(".preview")) unDo();
});
