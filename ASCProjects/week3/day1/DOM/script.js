const title = document.getElementById("main-title");
console.log(title);

const paragraphs = document.getElementsByClassName("info");
console.log(paragraphs);

const firstParagraph = document.querySelector(".info");

const allParagraphs = document.querySelectorAll(".info");

title.innerHTML += " DOM is Awesome!"
title.style.color = "blue";
title.style.textDecoration = "underline";

for(let i = 0; i < paragraphs.length; i++){
    paragraphs[i].style.fontWeight = "bold";
}