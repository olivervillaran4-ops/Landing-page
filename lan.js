let images = [
    "11.jpg",
    "12.jpg",
    "13.jpg",
    "14.jpg",
    "14.jpg"
];

let index = 0;

let slide = document.getElementById("slide");
let prev = document.getElementById("prev");
let next = document.getElementById("next");

next.addEventListener("click", function() {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];

});


prev.addEventListener("click", function() {

    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    slide.src = images[index];

});