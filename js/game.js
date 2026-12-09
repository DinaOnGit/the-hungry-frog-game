/* ==========================================
   game.js: how a round works
   Loads first, because flies.js and frog.js use
   the elements and variables at the top.

   - Shared elements and variables (score, time, playing)
   - Screen reader announcements
   - Welcome screen and the 30-second timer
   - Best score, saved in localStorage
   - End screen and Play again
   ========================================== */

//Grab the elements
const pond = document.getElementById("pond");
const frog = document.getElementById("frog");
const tongue = document.getElementById("tongue");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const bestEl = document.getElementById("best");
//End screen: shows when the time runs out
const endScreen = document.getElementById("end-screen");
const finalScore = document.getElementById("final-score");
let timeLeft = 30; // seconds left in the game
let timerId = null; //empty box for the timer's number, filled when game starts
//Accessibility helpers
const announcer = document.getElementById("announcer");
const aim = document.getElementById("aim");
let playing = false; // true only while a round is running
let score = 0; // how many flies we have caught

// screen readers read out whatever text we put in the announcer
function announce(message) {
	announcer.textContent = message;
}

//Welcome screen: hides when you click it
const welcomeScreen = document.getElementById("welcome-screen");
renderTheBestScore();

function hideWelcomeScreen() {
	welcomeScreen.classList.add("hidden");
}

welcomeScreen.addEventListener("click", function (event) {
	event.stopPropagation(); // starting the game should not also shoot the tongue
	hideWelcomeScreen();
	playing = true;
	pond.focus(); // keyboard players can aim right away
	announce("Game started. 30 seconds.");
	countDown();
	timerId = setInterval(countDown, 1000);
});

function countDown() {
	timeLeft = timeLeft - 1; //take away one second
	timerEl.textContent = timeLeft; //show the new time on the page

	// tell screen reader users the time now and then, not every second
	if (timeLeft === 10 || timeLeft === 5) {
		announce(timeLeft + " seconds left.");
	}

	if (timeLeft === 0) {
		//when time runs out
		clearInterval(timerId); //stop the timer
		showEndScreen(); //show the end screen with the score
	}
}

//this function will trigger when the game is over
function getTheBestScore() {
	//get the score from score field in html
	let oneScore = Number(scoreEl.textContent); //turn the text into a number
	let scoreFromStorage = Number(localStorage.getItem("highScore", oneScore)); //turn the text into number
	// if we have stuff in storage and new score is not 0, and new score is higher than score from storage, we rewrite the best score.
	if (scoreFromStorage && oneScore > 0 && oneScore > scoreFromStorage) {
		localStorage.setItem("highScore", oneScore);
		return oneScore;
		//also if there is no score stored and new score is higher than 0
		//we can save it too:
	} else if (oneScore > 0 && !scoreFromStorage) {
		localStorage.setItem("highScore", oneScore);
		return oneScore;
	}
	//in case the new score if lower than saved score, or the new score 0,
	//return the saved best score instead of leaving it undefined
	return scoreFromStorage || 0;
}
//this function should be called when you load the page first
function renderTheBestScore() {
	//change the html
	bestEl.textContent = getTheBestScore();
}

function showEndScreen() {
	finalScore.textContent = score;
	playing = false;
	endScreen.classList.remove("hidden");
	renderTheBestScore();
	announce(
		"Time's up! You caught " +
			score +
			(score === 1 ? " fly." : " flies.") +
			" Best score " +
			bestEl.textContent +
			"."
	);
	playAgainButton.focus(); // keyboard players land on Play again
}

//Play again: reset and start a new round
const playAgainButton = document.getElementById("play-again");

function playAgain(event) {
	event.stopPropagation(); // restarting should not also shoot the tongue
	playing = true;
	score = 0;
	scoreEl.textContent = 0;
	timeLeft = 30;
	timerEl.textContent = 30;
	endScreen.classList.add("hidden");
	pond.focus(); // back to the pond so keyboard players can keep aiming
	announce("New game. 30 seconds.");
	timerId = setInterval(countDown, 1000);
}

playAgainButton.addEventListener("click", playAgain);
