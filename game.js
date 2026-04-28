let namee = document.getElementById("naming");
namee.style.position = "relative";
namee.style.top = "20px";
namee.style.left = "440px";
namee.style.border = "1px solid black";
namee.style.width = "500px";
namee.style.height = "400px";
// yn
function res() {
    let yn = document.getElementById("yn").value;
    if (yn == "yes") {
        document.getElementById("res").innerHTML = "yes lets playyy...I will allow You Inside....you can click next button "
        document.getElementsByTagName("a")[0].href = "game1.html";
    }
    else if (yn == "") {
        document.getElementById("res").innerHTML = "Waiting for your reply"
    }
    else {
        document.getElementById("res").innerHTML = "you said no i wont allow you bye...."
    }
}
//yn res
let ress = document.getElementById("res");
ress.style.position = "relative";
ress.style.border = "1px solid green";
ress.style.left = "100px";
ress.style.top = "30px";
ress.style.width = "280px";
ress.style.height = "100px";


