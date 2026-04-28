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
ress.style.width = "300px";
ress.style.height = "70px";
//logic for prime or not
function res() {
    let num = document.getElementById("yn").value; //23 -->1,23
    let div = 2;
    let res = true;
    // if (num <= 1) {
    //     document.getElementById("res").innerHTML = "Not a Palindrome";
    // }
    while (num > div) {
        if (num % div == 0) {
            res = false;
            break;
        }
        div++;
    }
    if (res) {
        document.getElementById("res").innerHTML = num + " " + "u enteres is a Prime number click next button gor chalenge 5";
        document.getElementsByTagName("a")[0].href = "game5.html";
    }
    else {
        document.getElementById("res").innerHTML = `Oopss...u gave me a "Not a Primne Number give other number only prime number u need to give if you want to play next challenge"`;
    }

}