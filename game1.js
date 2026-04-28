let namee = document.getElementById("naming");
namee.style.position = "relative";
namee.style.top = "20px";
namee.style.left = "440px";
namee.style.border = "1px solid black";
namee.style.width = "500px";
namee.style.height = "400px";
//yn res
let ress = document.getElementById("res");
ress.style.position = "relative";
ress.style.border = "1px solid green";
ress.style.left = "100px";
ress.style.top = "30px";
ress.style.width = "280px";
ress.style.height = "70px";
//logic of palindrome of a string even if we reverse need to get same ans
function res() {
    let yn = document.getElementById("yn").value;
    //yn="mam";
    let sa = yn.split("");
    let l = sa.length - 1; //['m','a','m'] ===3-1=2
    let rev = ""; //yn.reverse().join()
    for (let i = l; i >= 0; i--) { //i=2; 0<=0 
        rev += sa[i]; //mam
    }
    if (yn == rev) {
        document.getElementById("res").innerHTML = "you guessed well this is what we say as Palindrome Word if you got it click next button i will take you to challenge no 2"
        document.getElementsByTagName("a")[0].href = "game2.html";
    }
    else {
        document.getElementById("res").innerHTML = "Understand what i said and type again until you enter correct i wont allow you to play challenge 2"
    }
}