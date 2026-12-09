/* ==========================================
   flies.js: the flies
   - Slower flies for people who turned on "reduce motion"
   - Creating the flies and their random flight paths
   - Catching flies near the tongue tip (+1 point)
   ========================================== */

// people who asked their device for less motion get slower flies
const reduceMotion = window.matchMedia(
	"(prefers-reduced-motion: reduce)"
).matches;

//create one fly and adjust how it moves across the screen
function randomPercent() {
	return `${Math.floor(Math.random() * 49) + 4}%`;
}

function createFly() {
	const fly = document.createElement("img");
	fly.classList.add("fly");
	fly.src = "images/fly.svg";
	fly.alt = "";

	fly.style.setProperty("--start-y", randomPercent());
	fly.style.setProperty("--middle-y", randomPercent());
	fly.style.setProperty("--centre-y", randomPercent());
	fly.style.setProperty("--near-end-y", randomPercent());
	fly.style.setProperty("--end-y", randomPercent());
	const slowDown = reduceMotion ? 2 : 1; // twice as slow with reduced motion
	fly.style.setProperty("--duration", `${(Math.random() * 3 + 3) * slowDown}s`);
	fly.style.setProperty("--delay", `-${Math.random() * 4}s`);

	pond.appendChild(fly);
}

//create number of flies
const FLY_COUNT = 7;

function createAllFlies() {
	for (let i = 0; i < FLY_COUNT; i++) {
		createFly();
	}
}

createAllFlies();

//NEW 1: settings for catching flies
const CATCH_RADIUS = 40; // how close (in px) the tongue tip must be to a fly

//NEW 2: check every fly and catch the ones near the tongue tip
// x and y = where the tip of the tongue is, inside the pond
function catchFliesAt(x, y) {
	const pondBox = pond.getBoundingClientRect();
	const allFlies = pond.querySelectorAll(".fly");

	allFlies.forEach(function (fly) {
		if (fly.dataset.caught) return;

		// ask the browser where this fly is right now (CSS is moving it)
		const box = fly.getBoundingClientRect();
		const flyX = box.left - pondBox.left + box.width / 2;
		const flyY = box.top - pondBox.top + box.height / 2;

		// straight-line distance from the fly to the tongue tip
		const distance = Math.hypot(flyX - x, flyY - y);

		if (distance < CATCH_RADIUS) {
			fly.dataset.caught = "true";
			score++; // +1 point
			scoreEl.textContent = score; // show it on the page
			announce("Caught one! " + score + (score === 1 ? " fly." : " flies."));
			fly.src = "images/plus1.png";

			setTimeout(() => {
				fly.src = "images/plus1.png";

				setTimeout(() => {
					fly.remove(); // the fly is gone
					createFly(); // a new fly arrives
				}, 200);
			}, 200);
		}
	});
}
