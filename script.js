var randomNumber1 = Math.floor(Math.random() * 6) + 1;

var randomDiceimg = "dice" + randomNumber1 + ".png";

var randomImgsource = "images/" + randomDiceimg;

var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomImgsource);

var randomNumber2 = Math.floor(Math.random() * 6) + 1;

var randomImgsource2 = "images/dice" + randomNumber2 + ".png";

var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomImgsource2);

if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerHTML = "Player1 wins!";
} else if (randomNumber1 === randomNumber2) {
    document.querySelector("h1").innerHTML = "It's a tie. You need to refresh again!";
} else {
    document.querySelector("h1").innerHTML = "Player2 wins!";
}