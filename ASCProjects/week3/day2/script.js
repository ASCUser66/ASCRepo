let clickDiv = document.getElementById("click_div");

clickDiv.style.border = "3px solid black";
clickDiv.style.width = "300px";

clickDiv.addEventListener("click", function() {
    clickDiv.textContent += " Magikarp";
})