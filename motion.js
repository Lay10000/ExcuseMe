// Decides whether the game plays animations. Runs in <head> so the page never flashes the wrong mode.
// A saved choice wins. Without one, the device's "reduce motion" setting decides until the player answers
// the question in main.js.
const MOTION_STORAGE_KEY = "excuseme_motion";
const MOTION_CHOICES = ["full", "reduced"];
const reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

function readSavedMotionChoice() {
	const cookie = document.cookie.match(new RegExp(`(?:^|;\\s*)${MOTION_STORAGE_KEY}=(full|reduced)`));
	if (cookie) return cookie[1];
	try {
		const stored = window.localStorage.getItem(MOTION_STORAGE_KEY);
		if (MOTION_CHOICES.includes(stored)) return stored;
	} catch (error) {
		console.warn("Could not read the saved animation choice:", error);
	}
	return null;
}

function deviceWantsReducedMotion() {
	return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
}

function applyMotionChoice(choice) {
	document.documentElement.dataset.motion = choice;
	window.dispatchEvent(new Event("motionchange"));
}

function saveMotionChoice(choice) {
	if (!MOTION_CHOICES.includes(choice)) return;
	document.cookie = `${MOTION_STORAGE_KEY}=${choice}; max-age=31536000; path=/; SameSite=Lax`;
	try {
		window.localStorage.setItem(MOTION_STORAGE_KEY, choice);
	} catch (error) {
		console.warn("Could not save the animation choice:", error);
	}
	applyMotionChoice(choice);
}

function needsMotionQuestion() {
	return !readSavedMotionChoice() && deviceWantsReducedMotion();
}

function followDeviceMotionSetting() {
	if (!readSavedMotionChoice()) applyMotionChoice(deviceWantsReducedMotion() ? "reduced" : "full");
}

applyMotionChoice(readSavedMotionChoice() || (deviceWantsReducedMotion() ? "reduced" : "full"));
if (reducedMotionQuery) {
	if (reducedMotionQuery.addEventListener) reducedMotionQuery.addEventListener("change", followDeviceMotionSetting);
	else reducedMotionQuery.addListener(followDeviceMotionSetting);
}
