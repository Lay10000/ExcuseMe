const loadingOverlayDelay = 180;
let loadingComplete = false;
let loadingTimer = window.setTimeout(() => {
	if (!loadingComplete) {
		const overlay = document.querySelector("#loading-overlay");
		if (overlay) overlay.hidden = false;
	}
}, loadingOverlayDelay);

function finishInitialLoading() {
	loadingComplete = true;
	window.clearTimeout(loadingTimer);
	const overlay = document.querySelector("#loading-overlay");
	if (overlay) overlay.hidden = true;
}

window.addEventListener("load", () => {
	const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
	fontsReady.then(finishInitialLoading).catch((error) => {
		console.warn("Could not wait for the page fonts to finish loading:", error);
		finishInitialLoading();
	});
}, { once: true });
