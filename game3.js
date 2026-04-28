let namee = document.getElementById("naming");
namee.style.position = "relative";
namee.style.top = "20px";
namee.style.left = "440px";
namee.style.border = "1px solid black";
namee.style.width = "500px";
namee.style.height = "440px";
//yn res
let ress = document.getElementById("res");
ress.style.position = "relative";
ress.style.border = "1px solid green";
ress.style.left = "100px";
ress.style.top = "30px";
ress.style.width = "280px";
ress.style.height = "70px";
//logic for even or odd
let btn1 = document.getElementsByTagName("button")[0];
btn1.onclick = function res1() {
    let val = btn1.innerText;
    if (val % 2 == 0) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is an even number but you cant go to next challenge you can click next button for challenge 4 ";
        document.getElementsByTagName("a")[0].href = "game4.html";
    }
    else {
        document.getElementById("res").innerHTML = "u clicked an odd number so you cant go to next challenge oops.....";
    }
}
// for btn2 
let btn2 = document.getElementsByTagName("button")[1];
btn2.onclick = function res2() {
    let val = btn2.innerText;
    if (val % 2 == 0) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is an even number but you cant go to next challenge 4 because this number i didnt guess";
        // document.getElementsByTagName("a")[0].href = "game4.html";
    }
    else {
        document.getElementById("res").innerHTML = "u clicked an odd number so you cant go to next challenge oops.....";
    }
}
// for btn3
let btn3 = document.getElementsByTagName("button")[2];
btn3.onclick = function res3() {
    let val = btn3.innerText;
    if (val % 2 == 0) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is an even number but you cant go to next challenge you can click next button for challenge 4 ";
        document.getElementsByTagName("a")[0].href = "game4.html";
    }
    else {
        document.getElementById("res").innerHTML = "u clicked an odd number so you cant go to next challenge oops.....";
    }
}
// for btn 4
let btn4 = document.getElementsByTagName("button")[3];
btn4.onclick = function res1() {
    let val = btn4.innerText;
    if (val % 2 == 0) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is an even number you  can click next button for challenge 4 u guessed my even num";
        document.getElementsByTagName("a")[0].href = "game4.html";
    }
    else {
        document.getElementById("res").innerHTML = "u clicked an odd number so you cant go to next challenge oops.....";
    }
}
let btn5 = document.getElementsByTagName("button")[4];
btn5.onclick = function res5() {
    let val = btn1.innerText;
    if (val % 2 == 0) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is an even number but you cant go to next challenge you can click next button for challenge 4 ";
    }
    else {
        document.getElementById("res").innerHTML = "u clicked an odd number so you cant go to next challenge oops.....";
    }
}


