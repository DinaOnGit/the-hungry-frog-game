/* ==========================================
   game.js: how a round works
   Loads first, because flies.js and frog.js use
   the elements and variables at the top.

   - Elements: the parts of the page we change
   - Game state: score, time, playing
   - Screen reader announcements
   - Welcome screen and the 30-second timer
   - Best score, saved in localStorage
   - End screen and Play again
   - Start: show the saved best score
   ========================================== */

// ---------- Elements ----------
// the parts of the page we read or change (flies.js and frog.js use them too)
const pond = document.getElementById("pond");
const frog = document.getElementById("frog");
const tongue = document.getElementById("tongue");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const bestEl = document.getElementById("best");
const endScreen = document.getElementById("end-screen");
const finalScore = document.getElementById("final-score");
const announcer = document.getElementById("announcer");
const aim = document.getElementById("aim");
const welcomeScreen = document.getElementById("welcome-screen");
const playAgainButton = document.getElementById("play-again");

// ---------- Game state ----------
let score = 0; // how many flies we have caught
let timeLeft = 30; // seconds left in the game
let timerId = null; // empty box for the timer's number, filled when game starts
let playing = false; // true only while a round is running

// ---------- Screen reader announcements ----------
// screen readers read out whatever text we put in the announcer
function announce(message) {
	announcer.textContent = message;
}

// ---------- Welcome screen and timer ----------
// in the order things happen: the click, then hiding the screen, then the timer ticking

// 1. clicking the welcome screen hides it and starts the timer
welcomeScreen.addEventListener("click", function (event) {
	event.stopPropagation(); // starting the game should not also shoot the tongue
	hideWelcomeScreen();
	playing = true;
	pond.focus(); // keyboard players can aim right away
	announce("Game started. 30 seconds.");
	timerId = setInterval(countDown, 1000); // take off one second, every second
});

// 2. hide the welcome screen by adding the class "hidden" (display: none in the CSS)
function hideWelcomeScreen() {
	welcomeScreen.classList.add("hidden");
}

// 3. one tick of the timer: take off a second, stop at zero (setInterval runs this every second)
function countDown() {
	timeLeft = timeLeft - 1; // take away one second
	timerEl.textContent = timeLeft; // show the new time on the page

	// tell screen reader users the time now and then, not every second
	if (timeLeft === 10 || timeLeft === 5) {
		announce(timeLeft + " seconds left.");
	}

	if (timeLeft === 0) {
		// when time runs out
		clearInterval(timerId); // stop the timer
		showEndScreen(); // show the end screen with the score
	}
}

// ---------- Best score (saved in localStorage) ----------
// compare this round's score with the saved best, and save it if it is a new record
function updateBestScore() {
	const saved = Number(localStorage.getItem("highScore")); // localStorage gives back text, so turn it into a number (0 if nothing is saved yet)
	if (score > saved) {
		localStorage.setItem("highScore", score); // new record: save it
		return score;
	}
	return saved; // no new record: keep the old best
}

// show the best score on the page (when the page opens and when a round ends)
function renderTheBestScore() {
	// change the html
	bestEl.textContent = updateBestScore();
}

// ---------- End screen and Play again ----------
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

// Play again: reset and start a new round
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
	timerId = setInterval(countDown, 1000); // take off one second, every second
}

playAgainButton.addEventListener("click", playAgain);

// ---------- Start ----------
renderTheBestScore(); // show the saved best score when the page opens
