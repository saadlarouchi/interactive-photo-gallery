function upDate(previewPic) {
  var image = document.getElementById("image");
  image.innerHTML = previewPic.alt;
  image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  var image = document.getElementById("image");
  image.innerHTML = "Hover over an image below to display here.";
  image.style.backgroundImage = "url('')";
}
