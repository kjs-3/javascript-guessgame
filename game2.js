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
//logic for palindrome of a number
function res() {
    let yn = Number(document.getElementById("yn").value);
    let dummy = yn; //101
    let count = 0; //10
    while (yn > 0) { //101>0
        let rem = (yn) % 10; //101%10-->1
        count = (count * 10) + rem; //101
        yn = Math.floor(yn / 10); //0.05
    }
    // console.log(dummy);
    if (dummy == count) {
        document.getElementById("res").innerHTML = "Again you rocked it and u have learnt this is a palindrome number now you can click next button for challenge 3 ";
        document.getElementsByTagName("a")[0].href = "game3.html";
    }
    else {
        document.getElementById("res").innerHTML = "Understand what i said and type again until you enter correct i wont allow you to play challenge 3"
    }
}