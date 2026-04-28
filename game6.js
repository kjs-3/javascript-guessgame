let namee = document.getElementById("naming");
namee.style.position = "relative";
namee.style.top = "20px";
namee.style.left = "440px";
namee.style.border = "1px solid black";
namee.style.width = "500px";
namee.style.height = "480px";
//logic for reflection
let c = document.getElementById("code");
for (let i = 0; i <= 2; i++) {
    for (let j = 0; j < (2 - i); j++) {
        c.innerHTML += "&nbsp;"
    }
    for (let k = 0; k <= i; k++) {
        c.innerHTML += "*" + " ";
    }
    c.innerHTML += "<br>";
}
let btn = document.getElementsByTagName("button")[0];
btn.onclick = function res() {
    let res = document.getElementById("res");
    for (let i = 2; i >= 0; i--) {
        for (let j = 0; j <= (2 - i); j++) {
            res.innerHTML += "&nbsp;";
        }
        for (let k = 0; k <= i; k++) {
            res.innerHTML += "*" + " ";
        }
        res.innerHTML += "<br>"
    }
}