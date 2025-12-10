    let on = document.getElementById("active-light");
    let off = document.getElementById("dead-light");

function lightOn(){
    on.style.display = "block";
    off.style.display = "none";
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
}
function lightOff(){
    on.style.display = "none";
    off.style.display = "block";
    document.body.style.backgroundColor = "rgb(61, 60, 56)";
    document.body.style.color = "white";
}