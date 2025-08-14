let div1 = document.getElementById("one");
let div2 = document.getElementById("two");

div1.onmouseover = function(){
    div2.style.backgroundColor = "orange";
}

div2.onmouseover = function(){
    div1.style.backgroundColor = "purple";
}

div1.onmouseout = function(){
    div2.style.backgroundColor = "purple";
}

div2.onmouseout = function(){
    div1.style.backgroundColor = "orange";
}