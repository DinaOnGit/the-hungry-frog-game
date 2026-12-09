/* ==========================================
   frog.js: the frog
   - Shooting the tongue with a click or tap
   - Keyboard play: arrow keys aim, Space or Enter shoots
   - The frog's color, which changes as the score goes up
   ========================================== */

//click to shoot the tongue
const TONGUE_TIME = 250;
let tongueBusy = false;

//what should happen when we click?
pond.addEventListener("click", function (event) {
	if (!playing) return;

	//pond location
	const pondBox = pond.getBoundingClientRect();
	shootAt(event.clientX - pondBox.left, event.clientY - pondBox.top);
	changeFrogColor();
});

//Keyboard play: arrow keys move the aim marker, Space or Enter shoots
let aimX = 50; // aim position in % of the pond width
let aimY = 40; // aim position in % of the pond height
const AIM_STEP = 5; // how far one arrow key press moves the aim (%)

function moveAim() {
	aim.style.left = aimX + "%";
	aim.style.top = aimY + "%";
}
moveAim();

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

//shoot the tongue at a point inside the pond (works for clicks and keys)
function shootAt(clickX, clickY) {
	if (tongueBusy) return;
	tongueBusy = true;

	// frog's mouth
	const mouthX = frog.offsetLeft + frog.offsetWidth / 2;
	// mouth sits ~60% down the frog image, so it works at any frog size
	const mouthY = frog.offsetTop + frog.offsetHeight * 0.6;

	//lets calculate which way and how far?
	const dx = clickX - mouthX;
	const dy = clickY - mouthY;
	const length = Math.hypot(dx, dy);
	const angle = Math.atan2(dy, dx);

	//setup the tongue
	tongue.style.left = mouthX + "px";
	tongue.style.top = mouthY + "px";
	tongue.style.setProperty("--angle", angle + "rad");
	tongue.style.setProperty("--tongue-length", length + "px");
	tongue.style.width = length + "px";

	//shoot it
	tongue.classList.add("tongue-out");

	//wait, pull back and unlock
	setTimeout(function () {
		catchFliesAt(clickX, clickY); //NEW 3: the tongue has arrived, did it hit a fly?
		tongue.classList.remove("tongue-out");
		setTimeout(function () {
			tongueBusy = false;
		}, TONGUE_TIME);
	}, TONGUE_TIME);
	changeFrogColor();
}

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
