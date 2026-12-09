/* ==========================================
   frog.js: the frog
   - Elements: the frog, its tongue and the keyboard aim marker
   - Settings: tongue speed, keyboard aim
   - Shooting the tongue (used by mouse and keyboard)
   - Mouse and touch: click or tap to shoot
   - Keyboard: arrow keys aim, Space or Enter shoots
   - The frog's color, which changes as the score goes up
   - When the page opens: place the aim marker
   ========================================== */

// ---------- Elements ----------
const frog = document.getElementById("frog");
const tongue = document.getElementById("tongue");
const aim = document.getElementById("aim");

// ---------- Settings ----------
const TONGUE_TIME = 250; // how long the tongue takes to go out, and to come back (ms)
let tongueBusy = false; // true while the tongue is out, so it can't shoot again

let aimX = 50; // aim position in % of the pond width
let aimY = 40; // aim position in % of the pond height
const AIM_STEP = 5; // how far one arrow key press moves the aim (%)

// ---------- Shooting the tongue ----------
// shoot the tongue at a point inside the pond (works for clicks and keys)
function shootAt(clickX, clickY) {
	if (tongueBusy) return;
	tongueBusy = true;

	const mouthX = frog.offsetLeft + frog.offsetWidth / 2;
	// mouth sits ~60% down the frog image, so it works at any frog size
	const mouthY = frog.offsetTop + frog.offsetHeight * 0.6;

	// which way and how far?
	const dx = clickX - mouthX;
	const dy = clickY - mouthY;
	const length = Math.hypot(dx, dy);
	const angle = Math.atan2(dy, dx);

	tongue.style.left = mouthX + "px";
	tongue.style.top = mouthY + "px";
	tongue.style.setProperty("--angle", angle + "rad");
	tongue.style.setProperty("--tongue-length", length + "px");
	tongue.style.width = length + "px";

	tongue.classList.add("tongue-out");

	// wait, pull back and unlock
	setTimeout(function () {
		catchFliesAt(clickX, clickY); // the tongue has arrived: did it hit a fly?
		tongue.classList.remove("tongue-out");
		setTimeout(function () {
			tongueBusy = false;
		}, TONGUE_TIME);
	}, TONGUE_TIME);
	changeFrogColor();
}

// ---------- Mouse and touch ----------
pond.addEventListener("click", function (event) {
	if (!playing) return;

	// where the click was, measured from the pond's top left corner
	const pondBox = pond.getBoundingClientRect();
	shootAt(event.clientX - pondBox.left, event.clientY - pondBox.top);
	changeFrogColor();
});

// ---------- Keyboard ----------
// arrow keys move the aim marker, Space or Enter shoots
function moveAim() {
	aim.style.left = aimX + "%";
	aim.style.top = aimY + "%";
}

pond.addEventListener("keydown", function (event) {
	if (!playing) return;

	if (event.key === "ArrowLeft") aimX = Math.max(0, aimX - AIM_STEP);
	else if (event.key === "ArrowRight") aimX = Math.min(100, aimX + AIM_STEP);
	else if (event.key === "ArrowUp") aimY = Math.max(0, aimY - AIM_STEP);
	else if (event.key === "ArrowDown") aimY = Math.min(100, aimY + AIM_STEP);
	else if (event.key === " " || event.key === "Enter") {
		shootAt((aimX / 100) * pond.clientWidth, (aimY / 100) * pond.clientHeight);
	} else {
		return; // any other key: let the browser handle it (like Tab)
	}

	event.preventDefault(); // stop arrow keys and Space from scrolling the page
	moveAim();
	changeFrogColor();
});

// ---------- Frog color ----------
function changeFrogColor() {
	if (score >= 5 && score < 15) {
		frog.src = "images/frog_blue.svg";
	} else if (score >= 15 && score < 20) {
		frog.src = "images/frog_pink.svg";
	} else if (score >= 20 && score < 25) {
		frog.src = "images/frog_yellow.svg";
	} else if (score >= 25 && score < 30) {
		frog.src = "images/frog_diamond.svg";
	} else if (score >= 30 && score < 50) {
		frog.src = "images/frog_gold.svg";
	} else if (score >= 50) {
		frog.src = "images/frog_holographic.svg";
	} else {
		frog.src = "images/frog.svg";
	}
}

// ---------- When the page opens ----------
moveAim();
