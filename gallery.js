/* Accessible Photo Gallery */

// Hover or Focus → Show image
function upDate(previewPic){
    let imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    imageDiv.innerHTML = previewPic.alt;
}

// Mouse leave or Blur → Reset
function unDo(){
    let imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover or focus an image below to display here.";
}

// On page load → Add tabindex for keyboard navigation
function addTabFocus(){
    let previews = document.getElementsByClassName("preview");
    for (let i = 0; i < previews.length; i++) {
        previews[i].setAttribute("tabindex", "0");
        console.log("tabindex added to image " + (i+1));
    }
}