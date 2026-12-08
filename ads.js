// Ads and simple usage counting. One place decides where ads come from:
//  - "google": Google H5 Games Ads (Ad Placement API), once ADSENSE_CLIENT_ID is filled in and the player has answered the consent pop-up.
//  - "test":   a fake ad on localhost so the flow can be tested without a real ad account.
//  - "none":   no ads at all (the game simply continues).
// Later a "crazygames" provider can be added here without touching the game code.

const ADSENSE_CLIENT_ID = ""; // TODO: "ca-pub-…" from AdSense, once the site is approved.
const ADSENSE_TEST_MODE = true; // Google shows test ads while this is true. Set to false when going live.
const TEST_AD_SECONDS = 5;
const AD_UNLOCK_STORAGE_KEY = "excuseme_all_characters";

const isLocalDevelopment = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname) ||
	/^192\.168\./.test(window.location.hostname);

const adProvider = ADSENSE_CLIENT_ID ? "google" : isLocalDevelopment ? "test" : "none";

window.adsbygoogle = window.adsbygoogle || [];
const adBreak = (options) => window.adsbygoogle.push(options);
const adConfig = (options) => window.adsbygoogle.push(options);

function loadGoogleAds() {
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`;
	script.crossOrigin = "anonymous";
	script.dataset.adFrequencyHint = "60s";
	if (ADSENSE_TEST_MODE) script.dataset.adbreakTest = "on";
	document.head.append(script);
	adConfig({ preloadAdBreaks: "on", sound: "on" });
}

if (adProvider === "google") loadGoogleAds();

/* ---------- Counting (for the A/B test) ---------- */
// Counts events like "match started" without cookies or personal data.
// TODO: connect a cookie-free counter (GoatCounter or Umami) here once the site has its own domain.
function trackEvent(name, details = {}) {
	if (isLocalDevelopment) console.info("[track]", name, details);
	if (window.goatcounter?.count) {
		const suffix = Object.entries(details).map(([key, value]) => `${key}-${value}`).join("/");
		window.goatcounter.count({ path: `event/${name}${suffix ? `/${suffix}` : ""}`, title: name, event: true });
	}
}

/* ---------- Fake ad for local testing ---------- */
function showTestAd(kind) {
	return new Promise((resolve) => {
		const overlay = document.createElement("div");
		overlay.className = "test-ad";
		overlay.innerHTML = `<div class="test-ad-box"><p class="test-ad-label">Test ad · ${kind === "reward" ? "rewarded" : "break"}</p>
			<p class="test-ad-text">A real ad from Google will play here.</p>
			<button class="button play-button test-ad-close" type="button" disabled>Wait ${TEST_AD_SECONDS}s</button>
			${kind === "reward" ? '<button class="button ghost test-ad-skip" type="button">Close without reward</button>' : ""}</div>`;
		document.body.append(overlay);
		const close = overlay.querySelector(".test-ad-close");
		let secondsLeft = TEST_AD_SECONDS;
		const interval = window.setInterval(() => {
			secondsLeft -= 1;
			close.textContent = secondsLeft > 0 ? `Wait ${secondsLeft}s` : kind === "reward" ? "Claim reward" : "Continue";
			if (secondsLeft <= 0) {
				window.clearInterval(interval);
				close.disabled = false;
			}
		}, 1000);
		const finish = (viewed) => {
			window.clearInterval(interval);
			overlay.remove();
			resolve(viewed);
		};
		close.addEventListener("click", () => finish(true));
		overlay.querySelector(".test-ad-skip")?.addEventListener("click", () => finish(false));
	});
}

/* ---------- What the game calls ---------- */

// A break ad between parts of the match. Always resolves, even when no ad is shown.
function showBreakAd(placement) {
	trackEvent("ad-break", { placement });
	if (adProvider === "test") return showTestAd("break");
	if (adProvider !== "google") return Promise.resolve();
	return new Promise((resolve) => {
		adBreak({
			type: placement === "start" ? "start" : "next",
			name: `match-${placement}`,
			beforeAd: () => document.documentElement.classList.add("is-showing-ad"),
			afterAd: () => document.documentElement.classList.remove("is-showing-ad"),
			adBreakDone: () => resolve()
		});
	});
}

// A rewarded ad the player chose to watch. Resolves true when the reward should be given.
// If no ad is available the player gets the reward anyway: they were willing to watch.
function showRewardedAd(name) {
	trackEvent("reward-offer", { name });
	if (adProvider === "test") return showTestAd("reward");
	if (adProvider !== "google") return Promise.resolve(true);
	return new Promise((resolve) => {
		let decided = false;
		const decide = (value) => {
			if (decided) return;
			decided = true;
			resolve(value);
		};
		adBreak({
			type: "reward",
			name,
			beforeAd: () => document.documentElement.classList.add("is-showing-ad"),
			afterAd: () => document.documentElement.classList.remove("is-showing-ad"),
			beforeReward: (showAdFn) => showAdFn(),
			adDismissed: () => decide(false),
			adViewed: () => decide(true),
			adBreakDone: (info) => decide(info?.breakStatus !== "dismissed" && info?.breakStatus !== "ignored")
		});
	});
}
