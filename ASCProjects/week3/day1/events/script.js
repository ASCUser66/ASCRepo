let buttonRef = document.getElementById("click-me");

let divRef = document.querySelector("div");

buttonRef.onclick = function(){
    if (divRef.style.backgroundColor == "orange") {
        divRef.style.backgroundColor = "aqua";
        divRef.innerHTML = "I am Squirtle";
    }
    else {
        divRef.style.backgroundColor = "orange";
        divRef.innerHTML = "I am a Charmander";
    }
}

divRef.onmouseover = function(){
    divRef.style.opacity = "0.6";
}
divRef.onmouseout = function(){
    divRef.style.opacity = "1";
}