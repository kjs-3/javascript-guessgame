let namee = document.getElementById("naming");
namee.style.position = "relative";
namee.style.top = "20px";
namee.style.left = "440px";
namee.style.border = "1px solid black";
namee.style.width = "500px";
namee.style.height = "480px";
// code in staraight form
let code = document.getElementById("code");
code.innerHTML = "";
for (let i = 0; i <= 4; i++) { 
    for (let j = 0; j <= i; j++) {
        code.innerHTML += "*";
    }
    code.innerHTML += "<br>";
}
//logic for reflection
let btn = document.getElementsByTagName("button")[0];
btn.onclick = function res() {
    let res = document.getElementById("res");
    for (let i = 0; i <= 4; i++) {
        //space matter
        for (let j = 0; j < (4 - i); j++) { //....*
            //...**
            //..***
            //.****
            //***** 
            res.innerHTML += "&nbsp;";
        }
        //entry star
        for (let k = 0; k <= i; k++) {
            res.innerHTML += "*";
        }
        res.innerHTML += "<br>"
    }
}
let btn1 = document.getElementsByTagName("button")[1];
btn1.onclick = () => {
    document.getElementsByTagName("a")[0].href = "game6.html"
}
