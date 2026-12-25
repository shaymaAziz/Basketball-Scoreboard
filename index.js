
let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");

function home1(){
    homeScore.textContent = parseInt(homeScore.textContent) + 1;
}
function home2(){
    homeScore.textContent = parseInt(homeScore.textContent) + 2;
}   
function home3(){
    homeScore.textContent = parseInt(homeScore.textContent) + 3;
}   
function guest1(){
    guestScore.textContent = parseInt(guestScore.textContent) + 1;
}
function guest2(){
    guestScore.textContent = parseInt(guestScore.textContent) + 2;
}
function guest3(){
    guestScore.textContent = parseInt(guestScore.textContent) + 3;
}
function reset(){
    homeScore.textContent = "0";
    guestScore.textContent = "0";
}