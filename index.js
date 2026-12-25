let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");
const homeTitle = document.getElementById("home-title");
const guestTitle = document.getElementById("guest-title");

function getScore(el) {
    const val = parseInt(el.textContent, 10);
    return Number.isNaN(val) ? 0 : val;
}

function updateLeader() {
    const homeVal = getScore(homeScore);
    const guestVal = getScore(guestScore);

    homeTitle.classList.remove("leader");
    guestTitle.classList.remove("leader");

    if (homeVal > guestVal) {
        homeTitle.classList.add("leader");
    } else if (guestVal > homeVal) {
        guestTitle.classList.add("leader");
    }
}

function home1() {
    homeScore.textContent = getScore(homeScore) + 1;
    updateLeader();
}
function home2() {
    homeScore.textContent = getScore(homeScore) + 2;
    updateLeader();
}
function home3() {
    homeScore.textContent = getScore(homeScore) + 3;
    updateLeader();
}
function guest1() {
    guestScore.textContent = getScore(guestScore) + 1;
    updateLeader();
}
function guest2() {
    guestScore.textContent = getScore(guestScore) + 2;
    updateLeader();
}
function guest3() {
    guestScore.textContent = getScore(guestScore) + 3;
    updateLeader();
}
function reset() {
    homeScore.textContent = "0";
    guestScore.textContent = "0";
    updateLeader();
}

updateLeader();

window.home1 = home1;
window.home2 = home2;
window.home3 = home3;
window.guest1 = guest1;
window.guest2 = guest2;
window.guest3 = guest3;
window.reset = reset;