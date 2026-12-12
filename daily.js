/* Excuse of the Day: everybody gets the same situation, once a day, without a server.
   The date picks the situation. The streak lives only in this browser (localStorage).
   Uses the helpers from main.js, so it has to load after it. */

const DAILY_STORAGE_KEY = "excuseme_daily";
const DAY_MS = 86400000;
const DAILY_FIRST_DAY = Date.UTC(2026, 11, 12) / DAY_MS;

// These days always get their own situation (month-day).
const DAILY_SPECIALS = {
	"12-24": "I opened all the presents last night. All of them. Even yours.",
	"12-25": "Santa left a note. He says he is not coming back to our house.",
	"12-31": "I started the midnight countdown four minutes too early and everyone already hugged.",
	"01-01": "I broke my New Year's resolution and it is 9 AM.",
	"02-14": "I sent the same Valentine's card to eleven people and they are all in one group chat.",
	"04-01": "I did an April Fools' prank and the fire department is here.",
	"10-31": "I ate all the Halloween candy before the first kid rang the bell."
};

// Played in this order, one per day, then from the start again. Only add new ones at the end.
const DAILY_SITUATIONS = [
	"I told the bus driver I love him instead of thank you.",
	"My neighbor found my drone in his bathtub.",
	"I said I would bring a cake. I brought one slice.",
	"The class hamster is now the size of a dog and I was the one feeding it.",
	"I was caught arguing with a statue. The statue was winning.",
	"I used the fancy towels.",
	"I answered the door dressed as a banana and it was my new boss.",
	"I have been in the wrong group chat for two months and they made me admin.",
	"I told my date I can cook. The fire alarm is now singing along.",
	"I returned a library book nine years late. It is wet.",
	"I clapped when the movie ended. I was the only one. It was a documentary.",
	"I trained the parrot to say my sister's passwords.",
	"I went to the gym, took one selfie and left.",
	"I painted my room at night and it turns out that was not the blue.",
	"I got locked in a supermarket and redecorated the cereal aisle.",
	"I told the dentist the truth.",
	"I fell asleep on a stranger's shoulder on the train and I drooled.",
	"I joined a marathon by accident and now I am in third place.",
	"I printed 600 pages at school. It was one picture of a frog.",
	"I told my little cousin that the moon is closed on Mondays and he told his teacher.",
	"I ate the decoration. It was not food.",
	"I sneezed during the wedding vows and they took it as an objection.",
	"I promised to water the plants. The plants have moved out.",
	"I got stuck in a baby swing and the fire fighters took a photo.",
	"I corrected my teacher's spelling on the board. She was right.",
	"I have been waving at a scarecrow every morning for a year.",
	"I glued my hand to the school project and I have to present it.",
	"I entered my dog in a cat show and he won.",
	"I told everyone the test was on Friday. It was today.",
	"I rang my own doorbell to get out of a conversation.",
	"I put salt in the sugar jar as a joke and then forgot about it.",
	"I gave a tour of a museum I had never been in and twelve people followed me.",
	"I wore my shirt inside out on photo day, every year.",
	"I said 'no offense' to the mayor.",
	"My robot vacuum left the house and I have not told anyone.",
	"I sat in the wrong car and buckled up.",
	"I built a snowman in the freezer and now there is no space for dinner.",
	"I told my friends I was famous in Belgium and we are going to Belgium.",
	"I got lost in my own street.",
	"I let a five year old cut my hair because he said he had experience.",
	"I shouted 'bingo' just to feel something.",
	"I replaced the family photos with photos of a duck and it took them three weeks to notice.",
	"I was the substitute teacher for ten minutes before anyone asked who I was.",
	"I microwaved a spoon. The microwave did not like the spoon.",
	"I sent 'on my way' from my bed, with a photo of the bed.",
	"I high-fived someone who was asking a question in class.",
	"I told a seagull a secret and now they all look at me.",
	"I said I was allergic to homework and they called a doctor.",
	"I tried to pet a garden statue and then apologized to it.",
	"I wrote 'see you tomorrow' on my goodbye card for someone who is moving to Australia.",
	"I ordered for the whole table with a French accent. I am not French.",
	"I lost a staring contest against a painting and demanded a rematch.",
	"I used my mom's good scissors on cardboard.",
	"I rode the elevator for an hour because someone said hi and I panicked.",
	"I thanked the automatic door and it closed on me.",
	"I brought my own chair to a cinema.",
	"I told my class I have a pet tiger and today is bring-your-pet day.",
	"I have been mispronouncing my own street to every delivery driver.",
	"I ate soup in a moving car with no lid.",
	"I finished the puzzle and hid the last piece. Nobody is laughing."
];

const dailyInput = $("#daily-input");
let dailyDay = 0;
let dailyPicture = null;

// Days are counted by the player's own calendar, so a new situation starts at their midnight.
function currentDay() {
	const now = new Date();
	return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS;
}

function dailySituation(day) {
	const special = DAILY_SPECIALS[new Date(day * DAY_MS).toISOString().slice(5, 10)];
	if (special) return special;
	const count = DAILY_SITUATIONS.length;
	return DAILY_SITUATIONS[(((day - DAILY_FIRST_DAY) % count) + count) % count];
}

function readDailyEntry() {
	try {
		const entry = JSON.parse(readStoredValue(DAILY_STORAGE_KEY));
		if (!entry || !Number.isInteger(entry.day) || !Number.isInteger(entry.streak) || entry.streak < 1 || typeof entry.excuse !== "string") return null;
		return {
			day: entry.day,
			streak: entry.streak,
			excuse: cleanPlayerText(entry.excuse, EXCUSE_MAX_LENGTH),
			name: cleanPlayerText(entry.name || "", 18),
			avatar: ALL_AVATARS.includes(entry.avatar) ? entry.avatar : AVATARS[0]
		};
	} catch (error) {
		return null;
	}
}

// done: today's excuse is written. streak: days in a row that still count today.
function dailyStatus(day = currentDay()) {
	const entry = readDailyEntry();
	const age = entry ? day - entry.day : Infinity;
	// One day "in the future" happens when someone travels west, so that still counts as done.
	const done = age === 0 || age === -1;
	return { entry, done, streak: done || age === 1 ? entry.streak : 0 };
}

function renderDailyButton() {
	const { done, streak } = dailyStatus();
	$("#daily-button").classList.toggle("is-waiting", !done);
	$("#daily-button-streak").hidden = streak === 0;
	$("#daily-button-count").textContent = streak;
	$("#daily-button").setAttribute("aria-label", streak ? `Excuse of the Day, ${streak} day streak` : "Excuse of the Day");
}

function openDaily() {
	showView("daily");
	renderDaily();
}

function renderDaily(justLocked = false) {
	const { entry, done, streak } = dailyStatus();
	dailyDay = done ? entry.day : currentDay();
	$("#daily-situation").textContent = dailySituation(dailyDay);
	$("#daily-streak").hidden = streak === 0;
	$("#daily-streak-text").textContent = streak === 1 ? "Day 1" : `${streak} days`;
	$("#daily-writer").hidden = done;
	$("#daily-done").hidden = !done;
	$("#daily-view").classList.toggle("is-celebrating", justLocked);
	if (done) {
		dailyInput.blur();
		updateKeyboardLayout();
		$("#daily-excuse").textContent = entry.excuse;
		$("#daily-author").textContent = `— ${entry.avatar} ${entry.name}`;
		$("#daily-reward-hint").hidden = charactersUnlocked;
		renderDailyClock();
		dailyPicture = createSharePicture("daily", {
			situation: dailySituation(entry.day),
			excuse: entry.excuse,
			authorName: entry.name,
			authorAvatar: entry.avatar,
			streak: entry.streak,
			url: SHARE_SITE_URL.replace(/^https?:\/\//, ""),
			tone: SHARE_CARD_TONE
		}, "excuse-of-the-day.png");
	} else {
		setCardInput(dailyInput, "");
		focusCardInput(dailyInput);
	}
	window.requestAnimationFrame(refitVisibleCards);
}

function lockDailyExcuse() {
	const excuse = cleanPlayerText(dailyInput.value, EXCUSE_MAX_LENGTH);
	if (!excuse) {
		showToast("Write an excuse before locking it in.", "error");
		dailyInput.focus({ preventScroll: true });
		return;
	}
	const { done, streak } = dailyStatus(dailyDay);
	if (done) return;
	nickname = getNickname();
	storeValue(DAILY_STORAGE_KEY, JSON.stringify({ day: dailyDay, streak: streak + 1, excuse, name: nickname, avatar: selectedAvatar }));
	// Private windows can refuse to save. Say so instead of silently showing an empty card again.
	if (!readDailyEntry()) {
		showToast("This browser doesn't let the game save your excuse. Try a normal window!", "error");
		return;
	}
	trackEvent("daily", { streak: Math.min(streak + 1, 30) });
	renderDaily(true);
}

function renderDailyClock() {
	const now = new Date();
	const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
	const minutes = Math.max(1, Math.ceil((midnight - now) / 60000));
	const hours = Math.floor(minutes / 60);
	$("#daily-next").textContent = `New situation in ${hours ? `${hours} h ` : ""}${minutes % 60} min`;
}

// Keeps the countdown right and brings in the new situation at midnight, but never while someone is typing.
function tickDaily() {
	if (currentView === "home") renderDailyButton();
	if (currentView !== "daily") return;
	if (!dailyStatus().done && dailyDay !== currentDay() && !dailyInput.value.trim()) renderDaily();
	else if (!$("#daily-done").hidden) {
		if (dailyStatus().done) renderDailyClock();
		else renderDaily();
	}
}

async function shareDaily() {
	const { entry, done } = dailyStatus();
	if (!done || !dailyPicture) return;
	const streakText = entry.streak > 1 ? ` 🔥 ${entry.streak} days in a row!` : "";
	const message = `My Excuse of the Day.${streakText} Can you beat it?\n${SHARE_SITE_URL}/?daily`;
	await sharePictureWithMessage($("#daily-share-button"), dailyPicture, message, "share-daily");
	$("#daily-reward-hint").hidden = charactersUnlocked;
}

$("#daily-button").addEventListener("click", openDaily);
$("#daily-lock-button").addEventListener("click", lockDailyExcuse);
$("#daily-share-button").addEventListener("click", shareDaily);
$("#daily-play-button").addEventListener("click", continueToMode);
dailyInput.addEventListener("input", () => {
	updateCardCount(dailyInput);
	fitCardText(dailyInput);
});
dailyInput.addEventListener("keydown", (event) => {
	if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
	event.preventDefault();
	lockDailyExcuse();
});
dailyInput.addEventListener("focus", updateKeyboardLayout);
dailyInput.addEventListener("blur", updateKeyboardLayout);
document.addEventListener("visibilitychange", () => { if (!document.hidden) tickDaily(); });
window.setInterval(tickDaily, 20000);

renderDailyButton();
// Links from shared pictures open the Excuse of the Day directly.
if (new URLSearchParams(window.location.search).has("daily") && currentView === "home") openDaily();
