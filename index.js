

var randomNum1 = Math.floor( Math.random() * 6 ) +1 ;
var randomDiceImage = "dice" + randomNum1 + ".png";
var randomImageSorce = "./images/" + randomDiceImage ;
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src" ,  randomImageSorce);




var randomNum2 = Math.floor( Math.random() * 6 ) +1 ;
var randomDiceImage2 = "dice" + randomNum2 + ".png";
var randomImageSorce2 = "./images/" + randomDiceImage2 ;
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src" ,  randomImageSorce2);

if(randomNum1 > randomNum2){
    document.querySelector("h1").innerHTML = " 🚩 player 1 wins!";
}
else if(randomNum2 > randomNum1){
     document.querySelector("h1").innerHTML = "player 2 wins!🚩 ";
}
else{
    document.querySelector("h1").innerHTML = " 🏳️ draw!!";
}






