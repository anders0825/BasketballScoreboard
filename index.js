let homeScoreSpan = document.getElementById("home_score");
let homeScore = 0;

let guestScoreSpan = document.getElementById("guest_score");
let guestScore = 0;

function homeAdd(x) {
  if (x == "1") {
    homeScore += 1;
  }
  if (x == "2") {
    homeScore += 2;
  }
  if (x == "3") {
    homeScore += 3;
  }
  homeScoreSpan.textContent = homeScore;
}

function guestAdd(x) {
  if (x == "1") {
    guestScore += 1;
  }
  if (x == "2") {
    guestScore += 2;
  }
  if (x == "3") {
    guestScore += 3;
  }
  guestScoreSpan.textContent = guestScore;
}

function scoreReset() {
  homeScore = 0;
  guestScore = 0;
  homeScoreSpan.textContent = homeScore;
  guestScoreSpan.textContent = guestScore;
}