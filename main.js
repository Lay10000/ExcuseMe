const ROOM_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const ROOM_CODE_LENGTH = 6;
const MAX_PLAYERS = 10;
const MAX_ROUNDS = 15;
const GAME_MODES = ["storyteller", "random"];
const VOTE_TYPES = ["down", "meh", "up"];
const VOTE_POINTS = { up: 100, meh: 30, down: 0 };
const STORYTELLER_UP_MULTIPLIER = 2;
const EMPTY_SITUATION_PENALTY = 100;
const MAX_SCORE = MAX_ROUNDS * MAX_PLAYERS * VOTE_POINTS.up * STORYTELLER_UP_MULTIPLIER;
const MIN_SCORE = -MAX_ROUNDS * EMPTY_SITUATION_PENALTY;
const SITUATION_MAX_LENGTH = 160;
const EXCUSE_MAX_LENGTH = 150;
const DEFAULT_PROMPT_SECONDS = 70;
const DEFAULT_WRITING_SECONDS = 45;
const MIN_PHASE_SECONDS = 15;
const MAX_PHASE_SECONDS = 120;
const PHASE_SECONDS_STEP = 5;
const CARD_VOTE_SECONDS = 12;
const CARD_READ_DELAY_MS = 1500;
const PANEL_TRANSITION_DURATION_MS = 260;
// The host waits at most this long for everyone to finish their ad, so a stuck ad never blocks the match.
const AD_BREAK_MAX_MS = 45000;
// A/B test: half the matches show the ad before round 1, the other half before the podium.
const AD_SLOTS = ["start", "podium"];
const CARD_STAMP_MS = 1900;
const BOT_WRITING_GAP_MS = 1800;
const BOT_WRITING_MAX_MS = 8000;
const LAST_LOCK_PAUSE_MS = 800;
const REACTION_EMOJIS = ["😂", "💀", "🔥", "👏", "😬", "🤡"];
const REACTION_COOLDOWN_MS = 2500;
const STAMP_LABELS = { approved: "Approved", meh: "Meh", busted: "Busted" };
// Everyone starts as a random free character. Watching one rewarded ad unlocks the full list on this device.
const AVATARS = ["🦊", "🐸", "🦄", "🐙", "🦁", "🐼", "🐨", "🐯", "🐵", "🐲", "🐧", "🦉"];
const BONUS_AVATARS = ["🦖", "🐢", "🦈", "🦩", "🐳", "🦔", "🦦", "🐝", "🐷", "🐮", "🦥", "👽", "🤖", "👻", "🤠", "🥸"];
const ALL_AVATARS = [...AVATARS, ...BONUS_AVATARS];
const CHARACTER_STORAGE_KEY = "excuseme_character";
const RANDOM_PLAYER_NAMES = ["Mischief Mouse", "Captain Pickle", "Noodle Wizard", "Sneaky Squirrel", "Bouncy Bean", "Jellybean Knight", "Dizzy Dragon", "Mystery Goose"];
const BOT_NAMES = ["Mildly Suspicious", "The Excuse Intern", "Captain Alibi", "Definitely Busy", "Calendar Duck", "Plausible-ish"]; // was "Straight-ish"
const PEER_OPTIONS = {
	host: "0.peerjs.com",
	port: 443,
	path: "/",
	secure: true,
	debug: 1,
	config: {
		iceTransportPolicy: "relay",
		iceServers: [
			{
				urls: [
					"turn:free.expressturn.com:3478?transport=udp",
					"turn:free.expressturn.com:3478?transport=tcp"
				],
				username: "000000002112206943",
				credential: "i6hXAGMqczlYtpBu/HFR01ul7uA="
			}
		]
	}
};

const SCENARIOS = [
	// Switched off to keep the game clean for AdSense and CrazyGames. Remove the // to bring one back.
	// "I told two different friends I was gay.",
	// "I forgot my phone in a naughty club.",
	// "I am three hours late to a make-out session.",
	// "I accidentally sent everyone a photo of my willy billy :(",
	// "I promised to look after a very gay parrot for the weekend.",
	// "I told my dentist I kiss daily and now they want to see my technique.",
	// "I like men",
	// "My sister thinks I'm cheating on her",
	// "I had a dream I made out with my cousin",
	"I told two different friends I was their only friend, and now they've met.",
	"I forgot my phone at the enemy's house during a heist.",
	"I am three hours late to a party I said I was already at.",
	"I accidentally sent everyone a photo of my foot. With a caption.",
	"I promised to look after a very judgmental parrot and now it knows everything.",
	"I told my dentist I floss daily and now they want to see my technique.",
	"I told everyone I have a twin and now they want to meet both of us.",
	"My sister found out I've been charging her friends to enter our house.",
	"I forgot my mom's birthday and she is already on her way over.",
	"I accidentally sent my boss a voice note of me practicing my villain laugh.",
	"Someone keeps clapping in the middle of the night.",
	"I was late to a pizza party.",
	"My shoes are squeaking",
	"I ate the clearly labeled office cake before the birthday person arrived.",
	"I'M LATE, AND I AM STILL IN A TOWEL.",
	"I accidentally joined a secret society.",
	"I have been kissing a self-checkout machine for twenty minutes.",
	"I'M A BLUE GOLDFISH AAAAAAAAAAA",
	"I don't get paid enough >:(",
	"My wife caught me flirting with my car.",
	"My wife bought me a bikini",
	"I saw a Fredric Footbar",
	"I said 'you too' when the waiter told me to enjoy my meal, so I moved to another country.",
	"My little brother is live streaming and I just walked past in my dinosaur pajamas.",
	"I waved back at someone who was waving at the person behind me.",
	"The teacher asked who was humming. It was me. I was the whole orchestra.",
	"I told everyone I can do a backflip and now there is a crowd.",
	"I liked a photo from 2014 while stalking my crush's cousin's dog.",
	"My mic was on during the entire online class.",
	"I told my grandma I love her soup and now she makes it every single day.",
	"I got caught practicing my award speech in the school toilet.",
	"I pretended to be on the phone and then it rang.",
	"There is a goat in the living room and my parents are home in five minutes.",
	"I called my teacher 'mom' and she said 'yes, sweetie?'",
	"I bet my friend's bike in a game of rock paper scissors.",
	"I said I speak fluent Japanese and now I have to translate at a wedding.",
	"My homework was clearly written by a robot and it even says 'as an AI' in it.",
	"I walked into the wrong classroom and stayed for the whole lesson.",
	"I laughed at a joke I didn't hear and it was not a joke.",
	"I accidentally adopted 14 pigeons.",
	"I set the kitchen on fire making cereal.",
	"I posted 'happy birthday' to my friend. It's their dog's funeral.",
	"My alarm sound is me screaming and it just went off on the bus.",
	"I fell asleep in the museum and people started taking photos of me.",
	"I have been calling my neighbor the wrong name for six years.",
	"I ordered one banana online and received four hundred.",
	"The whole family saw my search history at dinner.",
	"I cut my own hair at 3 AM and school starts in an hour.",
	"I got banned from the zoo by a penguin.",
	"I brought a spoon to a snowball fight.",
	"My group project is due in ten minutes and I thought we were the group that finished.",
	"I rated my own sandwich one star and the manager wants to talk."
];

// Bots answer from the group whose keywords match the situation, mixed with general excuses.
// The last group (no keywords) is the general pool. Keep everything clean: the game is for everyone.
const BOT_EXCUSE_LIBRARY = [
	{
		keywords: ["boss", "office", "work", "shift", "meeting", "coworker", "late", "cake", "manager", "building"],
		excuses: [
			"My calendar invited itself to a different meeting.",
			"My printer and the paper are going through a breakup and needed space.",
			"The office plant looked unwell, so I gave it my coffee.",
			"My alarm clock gave birth.",
			"Idk bro",
			"My Tesla was rizzing me up",
			"I was talking to my AI girlfriend",
			"I don't get paid enough.",
			"The cake had my name on it. Spiritually.",
			"I was practicing my villain laugh for the next meeting."
		]
	},
	{
		keywords: ["date", "tinder", "babe", "crush", "romantic", "anniversary", "dinner", "formal"],
		excuses: [
			"I was rizzing up my mirror and accidentally scheduled a date",
			"My imaginary boyfriend had a scheduling conflict, and I refuse to make this kind of decision alone.",
			"Yeah you might be cooked ngl",
			"No no no no NO NO NO DON'T DO THAT",
			"It's called fashion, look it up.",
			"My left shoe is a rescue animal and it squeaks when it's scared."
		]
	},
	{
		keywords: ["party", "drinks", "hangout", "hang", "friends", "club", "chat", "towel", "way"],
		excuses: [
			"Water.",
			"My social battery needs an update.",
			"I am on the way. Spiritually.",
			"My towel is my outfit now. It's a statement.",
			"I was stuck in a loading screen IRL.",
			"I left on read by accident, then on purpose."
		]
	},
	{
		keywords: ["mom", "mom's", "mother", "dad", "dad's", "father", "family", "birthday", "parents"],
		excuses: [
			"I got assigned to supervise the dessert table",
			"Look we've all been there",
			"Your present is so big it's still being delivered. By a snail.",
			"I wrote you a song but my voice is shy.",
			"I thought birthdays were yearly subscriptions and mine expired."
		]
	},
	{
		keywords: ["school", "schools", "class", "teacher", "homework", "exam", "college", "lecture", "reply", "replied"],
		excuses: [
			"My dog ate my homework",
			"My sister ate my homework.",
			"I used my homework as a napkin. It was a very messy sandwich.",
			"My Wi-Fi only works on weekends.",
			"I do not get paid enough",
			"I was doing research. On the couch. With my eyes closed."
		]
	},
	{
		keywords: ["move", "moving", "boxes", "apartment", "house", "neighbor", "neighborhood", "gnome", "committee", "treasurer", "finances"],
		excuses: [
			"Yh bro",
			"I was arguing with my mirror and losing.",
			"I found one more box, and it appears to contain a kazoo.",
			"There was a cockroach in the box of anime figures",
			"I do not get paid enough x 10",
			"The gnome has a better credit score than me, honestly."
		]
	},
	{
		keywords: ["doctor", "dentist", "appointment", "health", "clinic", "floss"],
		excuses: [
			"I had to kiss my houseplant goodnight",
			"My goldfish drowned.",
			"I floss emotionally.",
			"My teeth are on a self-care retreat.",
			"I accidentally made a dramatic monologue in the waiting room."
		]
	},
	{
		keywords: ["travel", "flight", "airport", "train", "bus", "trip", "vacation", "door", "revolving"],
		excuses: [
			"I followed the airport signs with complete confidence and arrived at a very convincing storage closet.",
			"I was hungry",
			"My suitcase is going to Miami without me :(",
			"The door started it.",
			"I was speedrunning the revolving door. New world record."
		]
	},
	{
		keywords: ["dog", "cat", "pet", "vet", "puppy", "kitten", "parrot"],
		excuses: [
			"My cat has hidden the keys again and is insisting that this is a recreational activity.",
			"The parrot started the argument, I just finished it.",
			"My pet sitter sent me a photo of a monkey and I had to investigate.",
			"The dog filed a complaint about me."
		]
	},
	{
		keywords: ["goat", "pigeons", "penguin", "zoo", "bananas", "banana", "goldfish", "animal"],
		excuses: [
			"He followed me home and he already has a toothbrush here.",
			"We made eye contact, and now we are legally family.",
			"He said he was with me. I panicked and said yes.",
			"It's an emotional support animal. The emotion is fear.",
			"In my defense, he started it and he bites."
		]
	},
	{
		keywords: ["crush", "photo", "liked", "stalking", "posted", "streaming", "mic", "search", "history", "online"],
		excuses: [
			"My thumb acts alone. We are not a team.",
			"I got hacked by someone with my exact personality.",
			"That was my cat. She's going through something.",
			"It was a social experiment and you all failed.",
			"I was holding the phone for a friend. The friend is me."
		]
	},
	{
		keywords: ["fire", "kitchen", "cereal", "soup", "sandwich", "pizza", "spoon", "meal", "waiter"],
		excuses: [
			"The recipe said 'until golden'. It never said where to stop.",
			"It's called smoky flavor and people pay extra for it.",
			"I was following a tutorial at double speed.",
			"The fire was already there, I just introduced it to the cereal.",
			"I'm not a bad cook, I'm an early volcano."
		]
	},
	{
		keywords: ["hair", "pajamas", "shoes", "squeaking", "wearing", "backflip", "scream", "screaming", "humming"],
		excuses: [
			"It's a limited edition look and you're just not ready.",
			"I lost a bet against myself.",
			"That's how they do it in Paris. Probably.",
			"I pulled a muscle just thinking about it, so it counts.",
			"It's method acting. I can't tell you for which role."
		]
	},
	{
		keywords: ["phone", "fridge", "milk", "backpack", "checkout", "machine"],
		excuses: [
			"My phone was overheating, so I gave it a little vacation.",
			"The milk wanted to see the world.",
			"The self-checkout said 'unexpected item in bagging area' and that item was me.",
			"I was teaching the machine some manners."
		]
	},
	{
		keywords: [],
		excuses: [
			"I saw a pigeon",
			"Wow that's crazy",
			"Do you even need an excuse for that? I do it all the time.",
			"I do NOT get paid enough",
			"Once upon a time, in a magical world far away... Okay my imagination ran out",
			"I need an eye surgery after that one ngl",
			"BUDDY YEAH OH NAAHHHH",
			"Hurhurhurhurhur",
			"I was asking girls for their LinkedIn",
			"I was downloading GTA7",
			"No hablo English bro sorry",
			"Wait what did you say? I was busy",
			"Blub blub blub I am a fish",
			"I had to go wash my goldfish",
			"A mosquito bit me so I bit him back",
			"My mom said I'm too handsome for that",
			"A seagull stole my sandwich and my dignity",
			"I was busy barking at stray dogs to assert dominance",
			"My horoscope said not to.",
			"I was in the shower having an argument I won 3 years ago.",
			"My brain has too many tabs open.",
			"I blame the government.",
			"It was like that when I got here.",
			"Mercury is in retrograde, so legally it's not my fault.",
			"My lawyer is nine years old and he told me to say nothing.",
			"I thought this was the tutorial level.",
			"I was raised by very confident geese.",
			"That wasn't me, that was the free trial version of me.",
			"I tripped and it all just happened on the way down.",
			"I did it for the plot.",
			"A wizard did it. I can't say more, he knows where I live.",
			"I only have two brain cells and they were on lunch break.",
			"I was told there would be snacks.",
			"The voices said no, but the group chat said yes.",
			"I closed my eyes, so technically I wasn't there.",
			"I have the confidence of a toddler with scissors."
		]
	}
];

const $ = (selector) => document.querySelector(selector);
const expandablePanelAnimations = new WeakMap();
const homeView = $("#home-view");
const inviteView = $("#invite-view");
const modeView = $("#mode-view");
const hostModeView = $("#host-mode-view");
const joinView = $("#join-view");
const lobbyView = $("#lobby-view");
const gameView = $("#game-view");
const dailyView = $("#daily-view");
const mainView = $("main");
const backNavigation = $("#back-navigation");
const connectionLabel = $("#connection-label");
const connectionDot = $("#connection-dot");
const connectionBadge = connectionLabel.closest(".connection");
const reconnectButton = $("#reconnect-button");
const backButton = $("#back-button");
const toast = $("#toast");
const roomCodeInput = $("#room-code-input");
const nicknameInput = $("#nickname");
const inviteNicknameInput = $("#invite-nickname");
const playerAvatar = $("#player-avatar");
const randomizeAvatarButton = $("#randomize-avatar-button");
const brandMark = $(".brand-mark");

let peer = null;
let localConnection = null;
let myPeerId = "";
let hostPeerId = "";
let roomCode = "";
let inviteRoomCode = "";
let nickname = "";
let charactersUnlocked = readStoredValue(AD_UNLOCK_STORAGE_KEY) === "yes";
let selectedAvatar = charactersUnlocked && ALL_AVATARS.includes(readStoredValue(CHARACTER_STORAGE_KEY))
	? readStoredValue(CHARACTER_STORAGE_KEY)
	: randomItem(AVATARS);
let isHost = false;
let currentView = "home";
let roomReturnView = "mode";
let game = createGameState();
let peerConnections = new Map();
let inputPhaseKey = "";
let timerInterval = null;
let timerProgressKey = "";
let lastTimerSeconds = null;
let toastTimeout = null;
let leavingRoom = false;
let peerStage = "idle";
let currentCardId = null;
let cardReadyAt = 0;
let cardReadyTimeout = null;
let cardStepTimeout = null;
let adBreakTimeout = null;
let botWritingTimeouts = [];
let latestBestExcuse = null;
let shownAdBreakKey = "";
let leaderboardKey = "";
let leaderboardTimeouts = [];
let podiumTimeouts = [];
let pileRoundKey = "";
let lastShownNotice = "";
let lastReactionAt = new Map();

function initializeAmbientDots() {
	const canvas = $("#ambient-dots");
	const context = canvas.getContext("2d", { alpha: true });
	if (!context) {
		console.error("The ambient halftone background is unavailable in this browser.");
		canvas.hidden = true;
		return;
	}

	let width = 0;
	let height = 0;
	let spacing = 24;
	let pixelRatio = 1;
	let offsetX = 0;
	let offsetY = 0;
	let lastFrame = 0;
	let frameId = 0;

	function smoothstep(edge0, edge1, value) {
		const progress = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
		return progress * progress * (3 - 2 * progress);
	}

	function drawDots() {
		context.clearRect(0, 0, width, height);
		const columns = Math.ceil(width / spacing) + 2;
		const rows = Math.ceil(height / spacing) + 2;
		for (let row = -1; row < rows; row += 1) {
			const y = row * spacing + offsetY;
			for (let column = -1; column < columns; column += 1) {
				const x = column * spacing + offsetX;
				const topLeftDistance = Math.hypot(x / (width * 0.67), y / (height * 0.72));
				const bottomRightDistance = Math.hypot((width - x) / (width * 0.67), (height - y) / (height * 0.72));
				const topLeftStrength = 1 - smoothstep(0.08, 1.08, topLeftDistance);
				const bottomRightStrength = 1 - smoothstep(0.08, 1.08, bottomRightDistance);
				const cornerStrength = Math.max(topLeftStrength, bottomRightStrength);
				if (cornerStrength < 0.015) continue;

				const radius = 0.7 + Math.pow(cornerStrength, 1.35) * (spacing * 0.46 - 0.7);
				context.beginPath();
				context.fillStyle = `rgba(128, 79, 12, ${0.035 + topLeftStrength * 0.15 + bottomRightStrength * 0.22})`;
				context.arc(x, y, radius, 0, Math.PI * 2);
				context.fill();
			}
		}
	}

	function resizeCanvas() {
		const box = canvas.getBoundingClientRect();
		width = Math.max(1, Math.round(box.width || window.innerWidth));
		height = Math.max(1, Math.round(box.height || window.innerHeight));
		spacing = Math.max(21, Math.min(34, Math.min(width, height) * 0.038));
		pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
		canvas.width = Math.round(width * pixelRatio);
		canvas.height = Math.round(height * pixelRatio);
		context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
		drawDots();
	}

	function animate(timestamp) {
		frameId = 0;
		if (document.hidden) return;
		if (timestamp - lastFrame >= 1000 / 30) {
			const elapsed = lastFrame ? Math.min(timestamp - lastFrame, 100) : 0;
			offsetX = (offsetX + elapsed * 0.009) % spacing;
			offsetY = (offsetY - elapsed * 0.008 + spacing) % spacing;
			drawDots();
			lastFrame = timestamp;
		}
		if (!prefersReducedMotion()) frameId = window.requestAnimationFrame(animate);
	}

	function startAnimation() {
		window.cancelAnimationFrame(frameId);
		frameId = 0;
		lastFrame = 0;
		if (!document.hidden) {
			drawDots();
			if (!prefersReducedMotion()) frameId = window.requestAnimationFrame(animate);
		}
	}

	window.addEventListener("resize", resizeCanvas, { passive: true });
	window.addEventListener("orientationchange", () => window.setTimeout(resizeCanvas, 250), { passive: true });
	if (window.ResizeObserver) new ResizeObserver(resizeCanvas).observe(canvas);
	document.addEventListener("visibilitychange", startAnimation);
	window.addEventListener("motionchange", startAnimation);
	resizeCanvas();
	startAnimation();
}

function createGameState() {
	return {
		phase: "lobby",
		mode: "storyteller",
		round: 1,
		totalRounds: 3,
		promptSeconds: DEFAULT_PROMPT_SECONDS,
		writingSeconds: DEFAULT_WRITING_SECONDS,
		storytellerId: null,
		storytellerQueue: [],
		scenarioDeck: [],
		prompt: "",
		players: {},
		submissions: [],
		drafts: {},
		cardIndex: -1,
		cardStage: "voting",
		cardVotes: {},
		decoyVotes: {},
		cardResults: {},
		roundStartScores: {},
		skippedRound: false,
		bestExcuse: null,
		adSlot: "start",
		adBreakNext: null,
		adWaiting: [],
		adBreakId: 0,
		notice: "",
		deadline: null,
		secondsLeft: null
	};
}

function setConnectionStatus(message, kind = "waiting") {
	connectionLabel.textContent = message;
	connectionDot.className = `connection-dot ${kind === "online" ? "online" : kind === "error" ? "error" : ""}`;
	connectionBadge.hidden = kind === "online" || message === "Not connected";
}

function showView(view) {
	currentView = view;
	homeView.hidden = view !== "home";
	inviteView.hidden = view !== "invite";
	modeView.hidden = view !== "mode";
	hostModeView.hidden = view !== "host-mode";
	joinView.hidden = view !== "join";
	lobbyView.hidden = view !== "lobby";
	gameView.hidden = view !== "game";
	dailyView.hidden = view !== "daily";
	// daily.js loads after this file, so it may not be there yet.
	if (view === "home" && typeof renderDailyButton === "function") renderDailyButton();
	backNavigation.hidden = view === "home";
	backButton.hidden = view === "home";
	const quitMode = view === "game";
	backButton.classList.toggle("quit-mode", quitMode);
	backButton.querySelector("span").textContent = quitMode ? "QUIT" : "BACK";
	mainView.classList.toggle("is-room-screen", view === "lobby" || view === "game" || view === "daily");
	const focusTarget = view === "mode"
		? $("#mode-view h1")
		: view === "host-mode"
			? $("#host-mode-view h1")
		: view === "invite"
			? inviteNicknameInput
			: view === "join"
				? roomCodeInput
				: view === "lobby"
					? $("#copy-invite-button")
					: view === "home"
						? nicknameInput
						: null;
	if (focusTarget) window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
}

function showToast(message, kind = "") {
	toast.textContent = message;
	toast.className = `toast show${kind ? ` ${kind}` : ""}`;
	window.clearTimeout(toastTimeout);
	toastTimeout = window.setTimeout(() => {
		toast.classList.remove("show");
	}, 3200);
}

function cleanText(value, limit) {
	return String(value || "")
		.replace(/[\u0000-\u001f\u007f]/g, " ")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, limit);
}

// Everything a player types goes through the swear filter (filter.js) before other players see it.
function cleanPlayerText(value, limit) {
	return cleanText(filterProfanity(cleanText(value, limit)), limit);
}

function getNickname() {
	return cleanPlayerText(nicknameInput.value, 18) || nickname || randomItem(RANDOM_PLAYER_NAMES);
}

function continueToMode() {
	nickname = cleanPlayerText(nicknameInput.value, 18) || randomItem(RANDOM_PLAYER_NAMES);
	nicknameInput.value = nickname;
	$("#player-summary").textContent = `${selectedAvatar} ${nickname}`;
	showView("mode");
}

function readStoredValue(key) {
	try {
		return window.localStorage.getItem(key);
	} catch (error) {
		return null;
	}
}

function storeValue(key, value) {
	try {
		window.localStorage.setItem(key, value);
	} catch (error) {
		console.warn("Could not save to this browser:", error);
	}
}

function setPlayerAvatar(avatar) {
	selectedAvatar = avatar;
	playerAvatar.textContent = selectedAvatar;
	playerAvatar.setAttribute("aria-label", `Your character: ${selectedAvatar}`);
	randomizeAvatarButton.classList.remove("is-shuffling");
	void randomizeAvatarButton.offsetWidth;
	randomizeAvatarButton.classList.add("is-shuffling");
	playerAvatar.classList.remove("avatar-changing");
	window.requestAnimationFrame(() => playerAvatar.classList.add("avatar-changing"));
}

function updateCharacterButton() {
	randomizeAvatarButton.querySelector("span").textContent = charactersUnlocked ? "✎" : "🔒";
	const label = charactersUnlocked ? "Choose your character" : "Unlock all characters";
	randomizeAvatarButton.setAttribute("aria-label", label);
	randomizeAvatarButton.title = label;
}

function openCharacterDialog() {
	$("#character-unlock").hidden = charactersUnlocked;
	$("#character-picker").hidden = !charactersUnlocked;
	if (charactersUnlocked) renderCharacterGrid();
	$("#character-dialog").showModal();
}

function renderCharacterGrid() {
	const grid = $("#character-grid");
	grid.replaceChildren(...ALL_AVATARS.map((avatar) => {
		const option = document.createElement("button");
		option.type = "button";
		option.className = "character-option";
		option.textContent = avatar;
		option.setAttribute("aria-pressed", String(avatar === selectedAvatar));
		option.addEventListener("click", () => {
			setPlayerAvatar(avatar);
			storeValue(CHARACTER_STORAGE_KEY, avatar);
			$("#character-dialog").close();
		});
		return option;
	}));
}

async function unlockCharacters() {
	const button = $("#character-watch-ad-button");
	button.disabled = true;
	$("#character-dialog").close();
	const rewarded = await showRewardedAd("unlock-characters");
	button.disabled = false;
	if (!rewarded) {
		showToast("No worries! You can unlock them any time.");
		return;
	}
	charactersUnlocked = true;
	storeValue(AD_UNLOCK_STORAGE_KEY, "yes");
	trackEvent("characters-unlocked");
	updateCharacterButton();
	openCharacterDialog();
}

function activePlayerIds() {
	return Object.values(game.players)
		.filter((player) => player.connected && !player.isBot)
		.sort((a, b) => a.order - b.order)
		.map((player) => player.id);
}

function activeRoomPlayers() {
	return Object.values(game.players)
		.filter((player) => player.connected)
		.sort((a, b) => a.order - b.order);
}

function currentPlayerCount() {
	return activeRoomPlayers().length;
}

function currentHumanCount() {
	return activePlayerIds().length;
}

// A match needs at least two players, and they can be bots: you can play alone against bots.
function hasEnoughPlayers() {
	return currentHumanCount() >= 1 && currentPlayerCount() >= 2;
}

function randomRoomCode() {
	if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
		throw new Error("Secure random number generation is unavailable.");
	}
	let code = "";
	const limit = Math.floor(256 / ROOM_ALPHABET.length) * ROOM_ALPHABET.length;
	while (code.length < ROOM_CODE_LENGTH) {
		const bytes = new Uint8Array(ROOM_CODE_LENGTH);
		window.crypto.getRandomValues(bytes);
		for (const byte of bytes) {
			if (byte < limit) code += ROOM_ALPHABET[byte % ROOM_ALPHABET.length];
			if (code.length === ROOM_CODE_LENGTH) break;
		}
	}
	return code;
}

function randomItem(items) {
	return items[Math.floor(Math.random() * items.length)];
}

function makeId() {
	if (window.crypto && typeof window.crypto.randomUUID === "function") {
		return window.crypto.randomUUID();
	}
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function handlePeerError(error) {
	console.error("PeerJS error:", error);
	const descriptions = {
		"browser-incompatible": "This browser does not support the WebRTC features the game needs. Try current Safari on iPadOS.",
		network: peerStage === "signaling"
			? "Could not reach PeerJS signaling over HTTPS/WebSocket. The device network or a management filter may block it."
			: "The PeerJS signaling connection was lost. Check the device network or management filter.",
		"socket-error": "The PeerJS signaling WebSocket failed. Check device restrictions or ask school IT whether 0.peerjs.com is allowed.",
		"socket-closed": "The signaling connection closed. A network filter or unstable connection may be responsible.",
		"server-error": "PeerJS signaling could not be reached. Check the device's network and filtering settings.",
		webrtc: peerStage === "signaling"
			? "The WebRTC data channel failed before signaling completed. Check browser support and the device's network policy."
			: "PeerJS signaling worked, but the relayed WebRTC data channel failed. Check whether the network allows TURN traffic to free.expressturn.com:3478."
	};
	const message = error.type === "peer-unavailable"
		? "That room code isn't online. Check the code and try again."
		: error.type === "unavailable-id"
			? "That room code is already in use. Leave and create another room."
			: error.type === "webrtc"
				? "PeerJS signaling worked, but the relayed connection to the other player failed. Check whether TURN traffic to free.expressturn.com:3478 is allowed."
				: descriptions[error.type] || `Peer connection failed (${error.type || "unknown error"}). Check the device network and browser restrictions.`;
	setConnectionStatus(error.type === "peer-unavailable" ? "Room not found" : "Connection problem", "error");
	showToast(message, "error");
}

function attachPeerEvents(instance) {
	instance.on("error", handlePeerError);
	instance.on("disconnected", () => {
		if (leavingRoom) return;
		setConnectionStatus("Signaling disconnected", "error");
		if (reconnectButton) reconnectButton.hidden = false;
	});
}

function retrySignaling() {
	if (!peer || peer.destroyed) {
		showToast("There is no active peer connection to retry.", "error");
		return;
	}
	try {
		peer.reconnect();
		setConnectionStatus("Reconnecting to signaling…");
	} catch (error) {
		console.error("Could not reconnect to PeerJS signaling:", error);
		showToast("Could not reconnect. Leave the room and try again.", "error");
	}
}

function setupHost(mode = "storyteller") {
	roomReturnView = "host-mode";
	if (typeof window.Peer !== "function") {
		setConnectionStatus("PeerJS could not load", "error");
		showToast("PeerJS did not load. Check your internet connection and reload.", "error");
		return;
	}

	isHost = true;
	leavingRoom = false;
	nickname = getNickname();
	try {
		roomCode = randomRoomCode();
	} catch (error) {
		setConnectionStatus("Could not create room", "error");
		showToast(error.message, "error");
		console.error("Could not configure a secure room:", error);
		return;
	}
	hostPeerId = `excusegpt-${roomCode}`;
	game = createGameState();
	game.mode = GAME_MODES.includes(mode) ? mode : "storyteller";
	setConnectionStatus("Opening room…");

	try {
		peer = new window.Peer(hostPeerId, PEER_OPTIONS);
	} catch (error) {
		console.error("Could not create host peer:", error);
		setConnectionStatus("Could not create room", "error");
		showToast("Could not create a peer connection. Please try again.", "error");
		return;
	}

	attachPeerEvents(peer);
	peer.on("connection", acceptIncomingConnection);
	peer.on("open", (id) => {
		if (myPeerId) {
			setConnectionStatus("Connected", "online");
			if (reconnectButton) reconnectButton.hidden = true;
			return;
		}
		myPeerId = id;
		game.players[id] = {
			id,
			name: nickname,
			avatar: selectedAvatar,
			score: 0,
			connected: true,
			host: true,
			isBot: false,
			order: 0
		};
		setConnectionStatus("Connected", "online");
		if (reconnectButton) reconnectButton.hidden = true;
		if (backButton) backButton.hidden = false;
		$("#room-code").textContent = roomCode;
		showView("lobby");
		renderLobby();
		showToast("Room created. Invite your players!", "success");
	});
}

function setupGuest(code, guestName = getNickname()) {
	if (typeof window.Peer !== "function") {
		setConnectionStatus("PeerJS could not load", "error");
		showToast("PeerJS did not load. Check your internet connection and reload.", "error");
		return;
	}
	const RTCPeerConnectionClass = window.RTCPeerConnection || window.webkitRTCPeerConnection;
	if (typeof RTCPeerConnectionClass !== "function") {
		setConnectionStatus("WebRTC unavailable", "error");
		showToast("This browser does not expose WebRTC. Try current Safari on iPadOS or ask the device administrator.", "error");
		return;
	}

	isHost = false;
	leavingRoom = false;
	nickname = cleanText(guestName, 18) || randomItem(RANDOM_PLAYER_NAMES);
	roomCode = code;
	hostPeerId = `excusegpt-${code}`;
	peerStage = "signaling";
	setConnectionStatus("Connecting to host…");

	try {
		peer = new window.Peer(undefined, PEER_OPTIONS);
	} catch (error) {
		console.error("Could not create guest peer:", error);
		setConnectionStatus("Could not join room", "error");
		showToast("Could not create a peer connection. Please try again.", "error");
		return;
	}

	attachPeerEvents(peer);
	peer.on("open", (id) => {
		if (localConnection) {
			setConnectionStatus(`Connected · ${roomCode}`, "online");
			if (reconnectButton) reconnectButton.hidden = true;
			return;
		}
		myPeerId = id;
		peerStage = "webrtc";
		const connection = peer.connect(hostPeerId, { reliable: true });
		localConnection = connection;
		connection.on("open", () => {
			peerStage = "connected";
			connection.send({ type: "hello", name: nickname, avatar: selectedAvatar });
			setConnectionStatus("Waiting for host…");
		});
		connection.on("data", handleGuestPacket);
		connection.on("close", handleHostConnectionClosed);
		connection.on("error", (error) => {
			console.error("Peer connection error:", error);
			handlePeerError(error);
		});
	});
}

function acceptIncomingConnection(connection) {
	connection.on("data", (packet) => {
		try {
			if (!packet || typeof packet !== "object" || JSON.stringify(packet).length > 8192) {
				throw new Error("Invalid or oversized peer message.");
			}
		} catch (error) {
			console.warn(`Rejected invalid peer data from ${connection.peer}:`, error);
			connection.close();
			return;
		}
		if (packet.type === "hello") {
			acceptGuest(connection, packet.name, packet.avatar);
			return;
		}
		if (packet.type === "action" && typeof packet.action === "string" &&
			isRecord(packet.payload) && peerConnections.get(connection.peer) === connection) {
			handleHostAction(connection.peer, packet.action, packet.payload);
		}
	});
	connection.on("close", () => handlePlayerDisconnect(connection.peer));
	connection.on("error", (error) => {
		console.error(`Connection error for ${connection.peer}:`, error);
		handlePlayerDisconnect(connection.peer);
	});
}

function acceptGuest(connection, submittedName, submittedAvatar) {
	const id = connection.peer;
	if (game.phase !== "lobby") {
		safeSend(connection, { type: "rejected", message: "This game has already started." });
		connection.close();
		return;
	}
	if (game.players[id] && game.players[id].connected) {
		safeSend(connection, { type: "rejected", message: "You are already connected to this room." });
		connection.close();
		return;
	}
	if (currentPlayerCount() >= MAX_PLAYERS) {
		safeSend(connection, { type: "rejected", message: "This room already has ten players or bots." });
		connection.close();
		return;
	}

	const previous = game.players[id];
	const occupiedOrders = new Set(activeRoomPlayers().map((player) => player.order));
	game.players[id] = {
		id,
		name: cleanPlayerText(submittedName, 18) || "Mystery Guest",
		avatar: previous ? previous.avatar : ALL_AVATARS.includes(submittedAvatar) ? submittedAvatar : randomItem(AVATARS),
		score: previous ? previous.score : 0,
		connected: true,
		host: false,
		isBot: false,
		order: previous && !occupiedOrders.has(previous.order) ? previous.order : nextPlayerOrder()
	};
	peerConnections.set(id, connection);
	safeSend(connection, { type: "accepted", state: makeSnapshot(id) });
	game.notice = `${game.players[id].name} joined the room.`;
	broadcastState();
	showToast(`${game.players[id].name} joined!`, "success");
}

function safeSend(connection, packet) {
	if (!connection || !connection.open) return false;
	try {
		connection.send(packet);
		return true;
	} catch (error) {
		console.error(`Could not send to ${connection.peer}:`, error);
		return false;
	}
}

function handleGuestPacket(packet) {
	if (!packet || typeof packet !== "object") return;
	try {
		if (JSON.stringify(packet).length > 16000) {
			throw new Error("The host sent an oversized message.");
		}
	} catch (error) {
		console.error("Rejected an invalid message from the host:", error);
		setConnectionStatus("Invalid room data", "error");
		showToast("This room sent data the game could not safely read.", "error");
		leaveRoom(false);
		return;
	}
	if (packet.type === "rejected") {
		showToast(packet.message || "The host rejected this connection.", "error");
		setConnectionStatus("Room unavailable", "error");
		leaveRoom(false);
		return;
	}
	if (packet.type === "accepted" || packet.type === "state") {
		if (!applySnapshot(packet.state)) return;
		setConnectionStatus(`Connected · ${roomCode}`, "online");
		if (reconnectButton) reconnectButton.hidden = true;
		return;
	}
	if (packet.type === "tick" && Number.isFinite(packet.secondsLeft)) {
		game.secondsLeft = packet.secondsLeft;
		renderTimer(packet.secondsLeft);
	}
	if (packet.type === "reaction" && REACTION_EMOJIS.includes(packet.emoji)) {
		showReaction(packet.emoji);
	}
	if (packet.type === "host-closed") {
		handleHostConnectionClosed();
	}
}

function handleHostConnectionClosed() {
	if (leavingRoom || !peer) return;
	setConnectionStatus("Host connection closed", "error");
	showToast("The host left the room. You can start or join another game.", "error");
	window.setTimeout(() => leaveRoom(false), 900);
}

function currentCard() {
	return game.phase === "table" ? game.submissions[game.cardIndex] || null : null;
}

function expectedCardVoters(card) {
	if (!card) return [];
	return activePlayerIds().filter((id) => id !== card.authorId);
}

function writerIds() {
	return activeRoomPlayers().map((player) => player.id).filter((id) => id !== game.storytellerId);
}

function makeSnapshot(recipientId) {
	const players = {};
	for (const [id, player] of Object.entries(game.players)) {
		players[id] = {
			id,
			name: player.name,
			avatar: player.avatar,
			score: player.score,
			roundStartScore: Number.isInteger(game.roundStartScores[id]) ? game.roundStartScores[id] : player.score,
			connected: player.connected,
			host: player.host,
			isBot: Boolean(player.isBot),
			order: player.order
		};
	}
	const card = currentCard();
	const revealed = game.phase === "table" ? game.submissions.slice(0, game.cardIndex + 1) : [];
	const voters = expectedCardVoters(card);
	return {
		phase: game.phase,
		mode: game.mode,
		round: game.round,
		totalRounds: game.totalRounds,
		promptSeconds: game.promptSeconds,
		writingSeconds: game.writingSeconds,
		storytellerId: game.storytellerId,
		prompt: game.prompt,
		players,
		cards: revealed.map((submission) => ({
			id: submission.id,
			text: submission.text,
			result: game.cardResults[submission.id] || null
		})),
		totalCards: game.phase === "table" ? game.submissions.length : 0,
		cardStage: game.cardStage,
		lockedCount: game.phase === "writing" ? game.submissions.length : 0,
		writersExpected: game.phase === "writing" ? writerIds().length : 0,
		iSubmitted: game.phase === "writing" && game.submissions.some((submission) => submission.authorId === recipientId),
		myCardVote: card
			? game.cardVotes[card.id]?.[recipientId] || game.decoyVotes[card.id]?.[recipientId] || null
			: null,
		votesIn: card ? voters.filter((id) => game.cardVotes[card.id]?.[id]).length : 0,
		votesExpected: voters.length,
		skippedRound: game.skippedRound,
		bestExcuse: game.phase === "final" && game.bestExcuse
			? {
				situation: game.bestExcuse.situation, excuse: game.bestExcuse.excuse,
				up: game.bestExcuse.up, meh: game.bestExcuse.meh, down: game.bestExcuse.down,
				authorName: game.bestExcuse.authorName, authorAvatar: game.bestExcuse.authorAvatar
			}
			: null,
		adBreakId: game.adBreakId,
		adBreakNext: game.phase === "adBreak" ? game.adBreakNext : null,
		adWaitingCount: game.phase === "adBreak" ? game.adWaiting.length : 0,
		notice: game.notice,
		secondsLeft: game.secondsLeft
	};
}

function applySnapshot(snapshot) {
	try {
		game = normalizeSnapshot(snapshot);
	} catch (error) {
		console.error("Rejected invalid game state from the host:", error);
		setConnectionStatus("Invalid room data", "error");
		showToast("This room sent invalid game data. Disconnecting for safety.", "error");
		leaveRoom(false);
		return false;
	}
	renderGame();
	return true;
}

function isRecord(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

function boundedString(value, maxLength, fieldName, allowEmpty = true) {
	if (typeof value !== "string" || value.length > maxLength || (!allowEmpty && value.length === 0)) {
		throw new Error(`Invalid ${fieldName}.`);
	}
	return value;
}

function isIntegerBetween(value, min, max) {
	return Number.isInteger(value) && value >= min && value <= max;
}

function normalizeSnapshot(snapshot) {
	const phases = ["lobby", "adBreak", "prompt", "writing", "table", "roundEnd", "final"];
	if (!isRecord(snapshot) || !phases.includes(snapshot.phase)) throw new Error("Invalid phase.");
	if (!GAME_MODES.includes(snapshot.mode)) throw new Error("Invalid game mode.");
	if (!isIntegerBetween(snapshot.totalRounds, 1, MAX_ROUNDS)) throw new Error("Invalid round limit.");
	if (!isIntegerBetween(snapshot.promptSeconds, MIN_PHASE_SECONDS, MAX_PHASE_SECONDS) ||
		!isIntegerBetween(snapshot.writingSeconds, MIN_PHASE_SECONDS, MAX_PHASE_SECONDS)) {
		throw new Error("Invalid phase timer settings.");
	}
	if (!isIntegerBetween(snapshot.round, 1, snapshot.totalRounds)) throw new Error("Invalid round number.");
	if (!isRecord(snapshot.players) || Object.keys(snapshot.players).length > 32) throw new Error("Invalid player list.");

	const players = Object.create(null);
	for (const [id, player] of Object.entries(snapshot.players)) {
		if (!id || id.length > 128 || !isRecord(player) || player.id !== id ||
			typeof player.connected !== "boolean" || typeof player.host !== "boolean" ||
			typeof player.isBot !== "boolean" ||
			!isIntegerBetween(player.score, MIN_SCORE, MAX_SCORE) ||
			!isIntegerBetween(player.roundStartScore, MIN_SCORE, MAX_SCORE) ||
			!isIntegerBetween(player.order, 0, MAX_PLAYERS - 1)) {
			throw new Error("Invalid player data.");
		}
		players[id] = {
			id,
			name: boundedString(player.name, 18, "player name"),
			avatar: boundedString(player.avatar, 8, "player avatar", false),
			score: player.score,
			roundStartScore: player.roundStartScore,
			connected: player.connected,
			host: player.host,
			isBot: player.isBot,
			order: player.order
		};
	}

	if (snapshot.storytellerId !== null && (typeof snapshot.storytellerId !== "string" ||
		!Object.prototype.hasOwnProperty.call(players, snapshot.storytellerId))) {
		throw new Error("Invalid storyteller.");
	}
	if (!Array.isArray(snapshot.cards) || snapshot.cards.length > MAX_PLAYERS ||
		!isIntegerBetween(snapshot.totalCards, 0, MAX_PLAYERS) || snapshot.cards.length > snapshot.totalCards) {
		throw new Error("Invalid cards.");
	}
	const cardIds = new Set();
	const cards = snapshot.cards.map((card) => {
		if (!isRecord(card) || typeof card.id !== "string" || !card.id || card.id.length > 128 || cardIds.has(card.id)) {
			throw new Error("Invalid card.");
		}
		cardIds.add(card.id);
		let result = null;
		if (card.result !== null) {
			const value = card.result;
			if (!isRecord(value) || !Object.prototype.hasOwnProperty.call(STAMP_LABELS, value.stamp) ||
				!VOTE_TYPES.every((type) => isIntegerBetween(value[type], 0, MAX_PLAYERS))) {
				throw new Error("Invalid card result.");
			}
			result = { up: value.up, meh: value.meh, down: value.down, stamp: value.stamp };
		}
		return { id: card.id, text: boundedString(card.text, EXCUSE_MAX_LENGTH, "excuse"), result };
	});

	if (!["voting", "stamped"].includes(snapshot.cardStage) ||
		!isIntegerBetween(snapshot.lockedCount, 0, MAX_PLAYERS) ||
		!isIntegerBetween(snapshot.writersExpected, 0, MAX_PLAYERS) ||
		!isIntegerBetween(snapshot.votesIn, 0, MAX_PLAYERS) ||
		!isIntegerBetween(snapshot.votesExpected, 0, MAX_PLAYERS) ||
		typeof snapshot.iSubmitted !== "boolean" || typeof snapshot.skippedRound !== "boolean" ||
		(snapshot.myCardVote !== null && !VOTE_TYPES.includes(snapshot.myCardVote))) {
		throw new Error("Invalid game status.");
	}
	let bestExcuse = null;
	if (snapshot.bestExcuse !== null) {
		const best = snapshot.bestExcuse;
		if (!isRecord(best) || !VOTE_TYPES.every((type) => isIntegerBetween(best[type], 0, MAX_PLAYERS))) throw new Error("Invalid best excuse.");
		bestExcuse = {
			situation: boundedString(best.situation, SITUATION_MAX_LENGTH, "best situation"),
			excuse: boundedString(best.excuse, EXCUSE_MAX_LENGTH, "best excuse", false),
			up: best.up, meh: best.meh, down: best.down,
			authorName: boundedString(best.authorName, 18, "best excuse author"),
			authorAvatar: boundedString(best.authorAvatar, 8, "best excuse avatar")
		};
	}
	if (![null, "round", "final"].includes(snapshot.adBreakNext) || !isIntegerBetween(snapshot.adBreakId, 0, 1000000) || !isIntegerBetween(snapshot.adWaitingCount, 0, MAX_PLAYERS)) {
		throw new Error("Invalid ad break.");
	}
	if (snapshot.secondsLeft !== null && !isIntegerBetween(snapshot.secondsLeft, 0, MAX_PHASE_SECONDS)) {
		throw new Error("Invalid timer.");
	}

	return {
		...createGameState(),
		phase: snapshot.phase,
		mode: snapshot.mode,
		round: snapshot.round,
		totalRounds: snapshot.totalRounds,
		promptSeconds: snapshot.promptSeconds,
		writingSeconds: snapshot.writingSeconds,
		storytellerId: snapshot.storytellerId,
		prompt: boundedString(snapshot.prompt, SITUATION_MAX_LENGTH, "situation"),
		players,
		cards,
		totalCards: snapshot.totalCards,
		cardStage: snapshot.cardStage,
		lockedCount: snapshot.lockedCount,
		writersExpected: snapshot.writersExpected,
		iSubmitted: snapshot.iSubmitted,
		myCardVote: snapshot.myCardVote,
		votesIn: snapshot.votesIn,
		votesExpected: snapshot.votesExpected,
		skippedRound: snapshot.skippedRound,
		bestExcuse,
		adBreakId: snapshot.adBreakId,
		adBreakNext: snapshot.adBreakNext,
		adWaitingCount: snapshot.adWaitingCount,
		notice: boundedString(snapshot.notice, 180, "status message"),
		secondsLeft: snapshot.secondsLeft,
		deadline: null
	};
}

function broadcastState() {
	if (!isHost) return;
	renderGame();
	for (const [id, connection] of peerConnections) {
		if (!game.players[id]?.connected) continue;
		safeSend(connection, { type: "state", state: makeSnapshot(id) });
	}
}

function broadcastTick() {
	const secondsLeft = Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000));
	game.secondsLeft = secondsLeft;
	renderTimer(secondsLeft);
	for (const connection of peerConnections.values()) {
		safeSend(connection, { type: "tick", secondsLeft });
	}
}

function startCountdown(seconds, onExpire) {
	stopCountdown();
	game.deadline = Date.now() + seconds * 1000;
	game.secondsLeft = seconds;
	timerProgressKey = "";
	lastTimerSeconds = null;
	renderTimer(seconds);
	timerInterval = window.setInterval(() => {
		if (!game.deadline) return;
		const remaining = Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000));
		if (remaining !== game.secondsLeft) broadcastTick();
		if (remaining <= 0) {
			stopCountdown();
			onExpire();
		}
	}, 250);
}

function stopCountdown() {
	window.clearInterval(timerInterval);
	timerInterval = null;
	game.deadline = null;
	game.secondsLeft = null;
}

function renderTimer(seconds) {
	const timer = $("#timer");
	const timerBar = $("#round-timer-bar");
	const timerFill = $("#timer-fill");
	if (seconds === null || seconds === undefined) {
		timer.textContent = "—";
		timerFill.style.transition = "none";
		timerFill.style.width = "0%";
		timerBar.classList.remove("urgent");
		timerProgressKey = "";
		lastTimerSeconds = null;
		return;
	}
	const remaining = Math.max(0, seconds);
	const duration = game.phase === "prompt"
		? game.promptSeconds
		: game.phase === "writing"
			? game.writingSeconds
			: game.phase === "table"
				? CARD_VOTE_SECONDS
				: remaining;
	const progress = duration > 0 ? Math.max(0, Math.min(1, remaining / duration)) : 0;
	const progressKey = `${game.phase}:${duration}`;
	if (!timerBar.getClientRects().length) {
		timerFill.style.transition = "none";
		timerFill.style.width = `${progress * 100}%`;
		timerProgressKey = "";
	} else {
		if (progressKey !== timerProgressKey || lastTimerSeconds === null || remaining > lastTimerSeconds + 1) {
			timerFill.style.transition = "none";
			timerFill.style.width = `${progress * 100}%`;
			timerFill.getBoundingClientRect();
		}
		timerFill.style.transition = "width 1s linear, background-color 220ms ease";
		timerFill.style.width = `${progress * 100}%`;
		timerProgressKey = progressKey;
	}
	lastTimerSeconds = remaining;
	timer.textContent = `${remaining}s`;
	timerBar.classList.toggle("urgent", remaining <= 5);
}

function renderLobby() {
	$("#room-settings-button").hidden = !isHost;
	if (!isHost) setExpandablePanel("room-settings-panel", "room-settings-button", false, true);
	$("#room-code").textContent = roomCode || "----";
	const storytellerMode = game.mode === "storyteller";
	for (const [buttonId, active] of [["mode-storyteller-setting", storytellerMode], ["mode-random-setting", !storytellerMode]]) {
		const button = $(`#${buttonId}`);
		button.setAttribute("aria-pressed", String(active));
		button.disabled = !isHost;
	}
	$("#situation-time-setting-row").hidden = !storytellerMode;
	$("#round-count-display").textContent = game.totalRounds;
	$("#decrease-rounds-button").disabled = !isHost || game.totalRounds <= 1;
	$("#increase-rounds-button").disabled = !isHost || game.totalRounds >= MAX_ROUNDS;
	$("#prompt-seconds-display").textContent = game.promptSeconds;
	$("#decrease-prompt-seconds-button").disabled = !isHost || game.promptSeconds <= MIN_PHASE_SECONDS;
	$("#increase-prompt-seconds-button").disabled = !isHost || game.promptSeconds >= MAX_PHASE_SECONDS;
	$("#writing-seconds-display").textContent = game.writingSeconds;
	$("#decrease-writing-seconds-button").disabled = !isHost || game.writingSeconds <= MIN_PHASE_SECONDS;
	$("#increase-writing-seconds-button").disabled = !isHost || game.writingSeconds >= MAX_PHASE_SECONDS;
	const players = activeRoomPlayers();
	const list = $("#lobby-players");
	list.replaceChildren();
	for (const player of players) {
		const item = document.createElement("li");
		item.className = "player";
		const avatar = document.createElement("span");
		avatar.className = "player-avatar";
		avatar.textContent = player.avatar;
		const name = document.createElement("span");
		name.className = "player-name";
		name.textContent = player.name;
		const meta = document.createElement("span");
		meta.className = player.isBot ? "player-meta player-meta--bot" : "player-meta";
		meta.textContent = player.isBot ? "BOT" : player.host ? "HOST" : "";
		item.append(avatar, name, meta);
		list.append(item);
	}
	const bots = players.filter((player) => player.isBot);
	const maxBotCount = Math.max(0, MAX_PLAYERS - currentHumanCount());
	$("#bot-count-display").textContent = `${bots.length} / ${maxBotCount}`;
	$("#decrease-bots-button").disabled = !isHost || bots.length === 0 || game.phase !== "lobby";
	$("#increase-bots-button").disabled = !isHost || bots.length >= maxBotCount || game.phase !== "lobby";
	const canStart = isHost && hasEnoughPlayers() && game.phase === "lobby";
	$("#start-game-button").disabled = !canStart;
	const modeLabel = storytellerMode
		? `Storyteller mode · ${game.totalRounds} ${game.totalRounds === 1 ? "round" : "rounds"}`
		: `Random situations · ${game.totalRounds} ${game.totalRounds === 1 ? "round" : "rounds"}`;
	$("#lobby-hint").textContent = !hasEnoughPlayers()
		? `${modeLabel}. Invite a friend or add a bot to start.`
		: `${modeLabel} · ${players.length} of ${MAX_PLAYERS} places used.`;
}

function showNoticeToast(notice) {
	if (!notice || notice === lastShownNotice) return;
	lastShownNotice = notice;
	showToast(notice);
}

function viewState() {
	return isHost ? makeSnapshot(myPeerId) : game;
}

function prefersReducedMotion() {
	return document.documentElement.dataset.motion === "reduced";
}

function renderGame() {
	if (!isHost && !myPeerId) return;
	if (game.phase === "lobby") {
		resetFinalPodium();
		resetTable();
		inputPhaseKey = "";
		leaderboardKey = "";
		shownAdBreakKey = "";
		setCardInput($("#situation-input"), "");
		setCardInput($("#excuse-input"), "");
		showView("lobby");
		renderLobby();
		renderReactionDock(null);
		showNoticeToast(game.notice);
		return;
	}
	const state = viewState();
	showView("game");
	const nextInputPhaseKey = `${state.round}:${state.phase}:${state.storytellerId || ""}`;
	const phaseChanged = nextInputPhaseKey !== inputPhaseKey;
	if (phaseChanged) {
		inputPhaseKey = nextInputPhaseKey;
		if (state.phase === "prompt") setCardInput($("#situation-input"), "");
		if (state.phase === "writing") setCardInput($("#excuse-input"), "");
	}
	const isFinal = state.phase === "final";
	gameView.classList.toggle("victory-reveal", isFinal);
	gameView.dataset.phase = state.phase;
	backNavigation.hidden = isFinal;
	backButton.hidden = isFinal;
	$("#round-timer-bar").hidden = state.phase === "roundEnd" || state.phase === "adBreak" || isFinal;
	$("#round-label").textContent = `Round ${state.round}/${state.totalRounds}`;
	renderTimer(state.secondsLeft);
	showNoticeToast(state.notice);

	const stages = {
		"prompt-stage": state.phase === "prompt",
		"writing-stage": state.phase === "writing",
		"table-stage": state.phase === "table",
		"leaderboard-stage": state.phase === "roundEnd",
		"ad-break-stage": state.phase === "adBreak",
		"podium-stage": isFinal
	};
	for (const [id, visible] of Object.entries(stages)) {
		$(`#${id}`).hidden = !visible;
	}
	if (!isFinal) resetFinalPodium();
	if (state.phase !== "table") resetTable();

	if (state.phase === "prompt") renderPromptStage(state, phaseChanged);
	if (state.phase === "writing") renderWritingStage(state, phaseChanged);
	if (state.phase === "table") renderTableStage(state);
	if (state.phase === "roundEnd") renderLeaderboardStage(state);
	if (isFinal) renderFinalPodium(state);
	if (state.phase === "adBreak") renderAdBreakStage(state);
	renderReactionDock(state);
}

/* ---------- Ad break ---------- */

// Every player watches their own ad, then tells the host they're ready.
function renderAdBreakStage(state) {
	const waiting = state.adWaitingCount;
	$("#ad-break-hint").textContent = waiting > 0
		? `Waiting for ${waiting} player${waiting === 1 ? "" : "s"}…`
		: "Here we go!";
	const key = String(state.adBreakId);
	if (shownAdBreakKey === key) return;
	shownAdBreakKey = key;
	const placement = state.adBreakNext === "final" ? "podium" : "start";
	showBreakAd(placement).then(() => sendAction("adDone", { id: state.adBreakId }));
}

/* ---------- Cards you write on ---------- */

function setCardInput(textarea, value) {
	textarea.value = value;
	updateCardCount(textarea);
	fitCardText(textarea);
}

function updateCardCount(textarea) {
	const counter = textarea.parentElement.querySelector(".card-count");
	if (!counter) return;
	const remaining = textarea.maxLength - textarea.value.length;
	counter.textContent = remaining <= 30 ? String(remaining) : "";
}

function fitCardText(element) {
	if (!element || !element.getClientRects().length) return;
	const card = element.closest(".play-card");
	const maxSize = Math.max(15, Math.min(44, Math.round((card?.clientWidth || 260) / 10.5)));
	const minSize = 12;
	let size = maxSize;
	element.style.fontSize = `${size}px`;
	while (size > minSize && element.scrollHeight > element.clientHeight + 1) {
		size -= 1;
		element.style.fontSize = `${size}px`;
	}
}

function refitVisibleCards() {
	document.querySelectorAll(".card-text").forEach((element) => fitCardText(element));
}

function focusCardInput(textarea) {
	window.requestAnimationFrame(() => {
		fitCardText(textarea);
		if (!textarea.disabled && textarea.getClientRects().length) textarea.focus({ preventScroll: true });
	});
}

function renderPromptStage(state, phaseChanged) {
	const isStoryteller = myPeerId === state.storytellerId;
	$("#prompt-form").hidden = !isStoryteller;
	$("#prompt-waiting").hidden = isStoryteller;
	if (isStoryteller) {
		if (phaseChanged) focusCardInput($("#situation-input"));
		else window.requestAnimationFrame(() => fitCardText($("#situation-input")));
		return;
	}
	const storyteller = state.players[state.storytellerId];
	$("#prompt-waiting-text").textContent = storyteller
		? `${storyteller.avatar} ${storyteller.name} is writing the situation…`
		: "Waiting for the situation…";
}

function renderWritingStage(state, phaseChanged) {
	$("#writing-prompt").textContent = state.prompt;
	const isWriter = myPeerId !== state.storytellerId;
	$("#writer-controls").hidden = !isWriter;
	$("#storyteller-watch").hidden = isWriter;
	const remaining = Math.max(0, state.writersExpected - state.lockedCount);
	if (isWriter) {
		const locked = state.iSubmitted;
		$("#excuse-flip").classList.toggle("is-locked", locked);
		$("#excuse-input").disabled = locked;
		$("#submit-excuse-button").hidden = locked;
		$("#writing-locked").hidden = !locked;
		$("#writing-locked").textContent = remaining
			? `Locked in. Waiting for ${remaining} more…`
			: "Locked in!";
		if (!locked && phaseChanged) focusCardInput($("#excuse-input"));
		else if (!locked) window.requestAnimationFrame(() => fitCardText($("#excuse-input")));
		return;
	}
	renderLockedStack(state.lockedCount, state.writersExpected);
	$("#writing-waiting").textContent = `${state.lockedCount} of ${state.writersExpected} excuses locked in`;
}

/* One slot per writer: a see-through card with typing dots while they write,
   swapped for a dealt blue card the moment they lock in. */
function renderLockedStack(count, total) {
	const stack = $("#locked-stack");
	const slots = Math.max(count, total);
	stack.classList.toggle("is-crowded", slots > 4);
	while (stack.children.length > slots) stack.lastElementChild.remove();
	while (stack.children.length < slots) {
		const index = stack.children.length;
		const slot = document.createElement("div");
		slot.className = "locked-slot";
		slot.style.setProperty("--stack-index", String(index));
		slot.style.setProperty("--card-rotate", `${((index * 37) % 13) - 6}deg`);
		stack.append(slot);
	}
	[...stack.children].forEach((slot, index) => {
		const locked = index < count;
		if (slot.classList.contains("is-locked") === locked && slot.firstElementChild) return;
		slot.classList.toggle("is-locked", locked);
		const card = document.createElement("div");
		if (locked) {
			card.className = "play-card card-back locked-card";
			const mark = document.createElement("span");
			mark.className = "card-back-mark";
			mark.textContent = "!";
			card.append(mark);
		} else {
			card.className = "ghost-card";
			for (let dot = 0; dot < 3; dot += 1) card.append(document.createElement("i"));
		}
		slot.replaceChildren(card);
	});
}

/* ---------- The table ---------- */

function resetTable() {
	currentCardId = null;
	pileRoundKey = "";
	window.clearTimeout(cardReadyTimeout);
	cardReadyTimeout = null;
	$("#card-pile").replaceChildren();
}

function hashString(value) {
	let hash = 2166136261;
	for (let index = 0; index < value.length; index += 1) {
		hash ^= value.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
}

function cardPlacement(id, index) {
	const hash = hashString(id);
	const spread = index === 0 ? 0.35 : 1;
	return {
		rotate: ((hash % 1500) / 100 - 7.5) * spread,
		x: (((hash >>> 11) % 25) - 12) * spread,
		y: (((hash >>> 19) % 17) - 8) * spread
	};
}

function createPileCard(card, index) {
	const element = document.createElement("article");
	element.className = "play-card excuse-card pile-card";
	element.dataset.cardId = card.id;
	const placement = cardPlacement(card.id, index);
	element.style.setProperty("--card-rotate", `${placement.rotate}deg`);
	element.style.setProperty("--card-x", `${placement.x}px`);
	element.style.setProperty("--card-y", `${placement.y}px`);
	element.style.zIndex = String(index + 1);
	for (const position of ["tl", "br"]) {
		const corner = document.createElement("span");
		corner.className = `card-corner card-corner--${position}`;
		corner.setAttribute("aria-hidden", "true");
		corner.textContent = "!";
		element.append(corner);
	}
	const label = document.createElement("span");
	label.className = "play-card-label";
	label.textContent = "Excuse";
	const text = document.createElement("p");
	text.className = "card-text";
	text.textContent = card.text;
	element.append(label, text);
	return element;
}

function slamCard(element) {
	element.classList.add("is-slamming");
	element.addEventListener("animationend", () => element.classList.remove("is-slamming"), { once: true });
	const table = $("#table");
	table.classList.remove("is-shaking");
	void table.offsetWidth;
	table.classList.add("is-shaking");
	try {
		if (navigator.vibrate && !prefersReducedMotion()) navigator.vibrate(30);
	} catch (error) {
		console.warn("Vibration is unavailable:", error);
	}
}

function applyCardResult(element, result) {
	if (!result || element.querySelector(".card-stamp")) return;
	element.classList.add(`is-${result.stamp}`);
	const stamp = document.createElement("span");
	stamp.className = `card-stamp card-stamp--${result.stamp}`;
	stamp.textContent = STAMP_LABELS[result.stamp];
	element.append(stamp);
}

function renderTableStage(state) {
	$("#table-prompt").textContent = state.prompt;
	const pile = $("#card-pile");
	const roundKey = String(state.round);
	if (pileRoundKey !== roundKey) {
		pile.replaceChildren();
		pileRoundKey = roundKey;
		currentCardId = null;
	}
	state.cards.forEach((card, index) => {
		let element = pile.querySelector(`[data-card-id="${CSS.escape(card.id)}"]`);
		if (!element) {
			element = createPileCard(card, index);
			pile.append(element);
			fitCardText(element.querySelector(".card-text"));
			if (index === state.cards.length - 1) slamCard(element);
		}
		applyCardResult(element, card.result);
	});
	const top = state.cards[state.cards.length - 1] || null;
	if (top && top.id !== currentCardId) {
		currentCardId = top.id;
		cardReadyAt = Date.now() + (prefersReducedMotion() ? 600 : CARD_READ_DELAY_MS);
		window.clearTimeout(cardReadyTimeout);
		cardReadyTimeout = window.setTimeout(() => {
			if (currentView === "game" && game.phase === "table") renderVoteBar(viewState());
		}, cardReadyAt - Date.now() + 20);
	}
	$("#table-count").textContent = state.totalCards ? `${state.cards.length} / ${state.totalCards}` : "";
	renderVoteBar(state);
}

function renderVoteBar(state) {
	const voting = state.phase === "table" && state.cardStage === "voting";
	const ready = Date.now() >= cardReadyAt;
	const myVote = state.myCardVote;
	document.querySelectorAll(".vote-button").forEach((button) => {
		const chosen = myVote === button.dataset.vote;
		button.disabled = !voting || !ready || Boolean(myVote);
		button.classList.toggle("is-chosen", chosen);
		button.setAttribute("aria-pressed", String(chosen));
	});
	$(".vote-bar").classList.toggle("is-reading", voting && !ready);
	$(".vote-bar").classList.toggle("has-vote", Boolean(myVote));
	const top = state.cards[state.cards.length - 1];
	let status = "";
	if (!voting && top?.result) {
		status = `👍 ${top.result.up}  ·  😐 ${top.result.meh}  ·  👎 ${top.result.down}`;
	} else if (voting && myVote) {
		status = `${state.votesIn} of ${state.votesExpected} voted`;
	} else if (voting && myPeerId === state.storytellerId) {
		status = "Your 👍 counts double";
	}
	$("#vote-status").textContent = status;
}

function castVote(vote) {
	if (!VOTE_TYPES.includes(vote) || Date.now() < cardReadyAt) return;
	if (game.phase !== "table") return;
	if (!isHost) {
		if (game.myCardVote || game.cardStage !== "voting") return;
		game.myCardVote = vote;
		renderVoteBar(game);
	}
	sendAction("vote", { vote });
}

/* ---------- Leaderboard between rounds ---------- */

function renderLeaderboardStage(state) {
	const players = Object.values(state.players);
	const ranked = [...players].sort((a, b) => b.score - a.score || a.order - b.order);
	const previous = [...players].sort((a, b) => b.roundStartScore - a.roundStartScore || a.order - b.order);
	const storyteller = state.players[state.storytellerId];
	$("#leaderboard-kicker").textContent = state.skippedRound && storyteller
		? `${storyteller.name} wrote nothing · −${EMPTY_SITUATION_PENALTY}`
		: `After round ${state.round} of ${state.totalRounds}`;
	$("#advance-button").hidden = !isHost;
	$("#advance-hint").hidden = isHost;
	$("#advance-hint").textContent = "Waiting for the host to start the next round…";

	const key = `${state.round}:${ranked.map((player) => `${player.id}:${player.score}`).join("|")}`;
	if (key === leaderboardKey) return;
	leaderboardKey = key;
	leaderboardTimeouts.forEach((timeout) => window.clearTimeout(timeout));
	leaderboardTimeouts = [];

	const list = $("#leaderboard");
	list.replaceChildren();
	list.style.setProperty("--rows", String(Math.max(players.length, 1)));
	const rows = new Map();
	previous.forEach((player, index) => {
		const row = document.createElement("li");
		row.className = "leaderboard-row";
		row.classList.toggle("is-me", player.id === myPeerId);
		row.classList.toggle("is-away", !player.connected);
		row.style.setProperty("--pos", String(index));
		const rank = document.createElement("span");
		rank.className = "leaderboard-rank";
		rank.textContent = String(index + 1);
		const avatar = document.createElement("span");
		avatar.className = "leaderboard-avatar";
		avatar.setAttribute("aria-hidden", "true");
		avatar.textContent = player.avatar;
		const name = document.createElement("span");
		name.className = "leaderboard-name";
		name.textContent = player.name;
		const gain = document.createElement("span");
		const delta = player.score - player.roundStartScore;
		gain.className = `leaderboard-gain${delta < 0 ? " is-negative" : ""}`;
		gain.textContent = delta === 0 ? "" : `${delta > 0 ? "+" : "−"}${Math.abs(delta)}`;
		const score = document.createElement("span");
		score.className = "leaderboard-score";
		score.textContent = player.roundStartScore.toLocaleString();
		row.append(rank, avatar, name);
		if (player.id === myPeerId) {
			const you = document.createElement("span");
			you.className = "leaderboard-you";
			you.textContent = "YOU";
			row.append(you);
		}
		row.append(gain, score);
		list.append(row);
		rows.set(player.id, { row, rank, score, player });
	});

	const settle = () => {
		ranked.forEach((player, index) => {
			const entry = rows.get(player.id);
			entry.row.style.setProperty("--pos", String(index));
			entry.rank.textContent = String(index + 1);
			entry.row.classList.add("is-settled");
			entry.row.classList.toggle("is-gold", index === 0);
			entry.row.classList.toggle("is-silver", index === 1);
			entry.row.classList.toggle("is-bronze", index === 2);
			countUp(entry.score, player.roundStartScore, player.score, 750);
		});
	};
	if (prefersReducedMotion()) settle();
	else leaderboardTimeouts.push(window.setTimeout(settle, 700));
}

function countUp(element, from, to, duration) {
	if (from === to || prefersReducedMotion()) {
		element.textContent = to.toLocaleString();
		return;
	}
	const start = performance.now();
	const step = (now) => {
		const progress = Math.min(1, (now - start) / duration);
		const eased = 1 - Math.pow(1 - progress, 3);
		element.textContent = Math.round(from + (to - from) * eased).toLocaleString();
		if (progress < 1 && element.isConnected) window.requestAnimationFrame(step);
	};
	window.requestAnimationFrame(step);
}

/* ---------- Final podium ---------- */

function resetFinalPodium() {
	podiumTimeouts.forEach((timeout) => window.clearTimeout(timeout));
	podiumTimeouts = [];
	gameView.classList.remove("victory-reveal");
	const podium = $("#final-podium");
	if (!podium.dataset.key) return;
	podium.dataset.key = "";
	podium.className = "final-podium";
	podium.replaceChildren();
	$("#podium-confetti").replaceChildren();
	$("#podium-actions").hidden = true;
	$("#podium-hint").hidden = true;
	$("#podium-you").hidden = true;
	$("#podium-title").textContent = "Final results";
}

function launchVictoryConfetti(layer) {
	const colors = ["#f5c928", "#fff8df", "#20b8eb", "#ed8b72", "#8fe0bb"];
	const count = window.matchMedia("(max-width: 640px)").matches ? 36 : 60;
	for (let index = 0; index < count; index += 1) {
		const piece = document.createElement("span");
		piece.className = "victory-confetti-piece";
		piece.style.left = `${Math.random() * 100}%`;
		piece.style.backgroundColor = colors[index % colors.length];
		piece.style.animationDelay = `${Math.random() * 420}ms`;
		piece.style.setProperty("--confetti-drift", `${Math.round(Math.random() * 180 - 90)}px`);
		piece.style.setProperty("--confetti-spin", `${Math.round(Math.random() * 720 + 360)}deg`);
		piece.addEventListener("animationend", () => piece.remove(), { once: true });
		layer.append(piece);
	}
}

function renderFinalPodium(state) {
	if (state.bestExcuse !== latestBestExcuse) {
		latestBestExcuse = state.bestExcuse;
		prepareSharePicture();
	}
	const podium = $("#final-podium");
	const ranked = Object.values(state.players).sort((a, b) => b.score - a.score || a.order - b.order);
	$("#play-again-button").hidden = !isHost;
	$("#podium-hint").textContent = "Waiting for the host to play again…";
	const key = `${state.round}:${ranked.map((player) => `${player.id}:${player.score}`).join("|")}`;
	if (podium.dataset.key === key) return;
	resetFinalPodium();
	gameView.classList.add("victory-reveal");
	podium.dataset.key = key;

	for (const place of [2, 1, 3]) {
		const player = ranked[place - 1];
		const column = document.createElement("div");
		column.className = `podium-column podium-column--${place}`;
		column.setAttribute("role", "listitem");
		if (!player) {
			column.classList.add("is-empty");
			podium.append(column);
			continue;
		}
		column.setAttribute("aria-label", `Place ${place}: ${player.name}, ${player.score} points`);
		const person = document.createElement("div");
		person.className = "podium-person";
		if (place === 1) {
			const crown = document.createElement("span");
			crown.className = "podium-crown";
			crown.setAttribute("aria-hidden", "true");
			crown.textContent = "👑";
			person.append(crown);
		}
		const avatar = document.createElement("span");
		avatar.className = "podium-avatar";
		avatar.setAttribute("aria-hidden", "true");
		avatar.textContent = player.avatar;
		const name = document.createElement("span");
		name.className = "podium-name";
		name.textContent = player.name;
		const points = document.createElement("span");
		points.className = "podium-points";
		points.textContent = `${player.score.toLocaleString()} pts`;
		person.append(avatar, name, points);
		const block = document.createElement("div");
		block.className = "podium-block";
		const number = document.createElement("span");
		number.className = "podium-block-number";
		number.textContent = String(place);
		block.append(number);
		column.append(person, block);
		podium.append(column);
	}

	const winner = ranked[0];
	const myIndex = ranked.findIndex((player) => player.id === myPeerId);
	const steps = [
		["show-3", 700],
		["show-2", 2100],
		["drumroll", 3500],
		["show-1", 5100],
		["done", 6300]
	];
	const runStep = (step) => {
		podium.classList.add(step);
		if (step === "drumroll") $("#podium-title").textContent = "And the winner is…";
		if (step === "show-1" && winner) {
			$("#podium-title").textContent = `${winner.name} wins!`;
			if (!prefersReducedMotion()) launchVictoryConfetti($("#podium-confetti"));
		}
		if (step === "done") {
			$("#share-button").hidden = !state.bestExcuse;
			$("#share-reward-hint").hidden = charactersUnlocked;
			$("#podium-actions").hidden = false;
			$("#podium-hint").hidden = isHost;
			if (myIndex >= 3) {
				$("#podium-you").textContent = `You finished #${myIndex + 1} of ${ranked.length} · ${ranked[myIndex].score.toLocaleString()} pts`;
				$("#podium-you").hidden = false;
			}
		}
	};
	if (prefersReducedMotion()) {
		steps.forEach(([step]) => runStep(step));
		return;
	}
	for (const [step, delay] of steps) {
		podiumTimeouts.push(window.setTimeout(() => runStep(step), delay));
	}
}

/* ---------- Sharing the best excuse ---------- */

// The address printed on the picture and sent with the message.
const SHARE_SITE_URL = "https://playexcuseme.com";
// Colour of the situation card on the share picture: "dark" or "gold" (see share-image.js).
const SHARE_CARD_TONE = "dark";

let sharePicture = null;

/* The picture is drawn as soon as the podium shows. Phones only open the share menu
   right after a tap, so the tap must not wait for the drawing. */
function prepareSharePicture() {
	sharePicture = latestBestExcuse && createSharePicture("square", {
		...latestBestExcuse,
		url: SHARE_SITE_URL.replace(/^https?:\/\//, ""),
		tone: SHARE_CARD_TONE
	}, "best-excuse.png");
}

// Starts drawing at once. "job" is the promise; "file" and "blob" appear when the picture is ready.
function createSharePicture(design, data, fileName) {
	const picture = { fileName };
	picture.job = renderShareImage(design, data)
		.then((canvas) => new Promise((resolve) => canvas.toBlob(resolve, "image/png")))
		.then((blob) => {
			if (!blob) throw new Error("The share picture could not be drawn.");
			picture.blob = blob;
			picture.file = new File([blob], fileName, { type: "image/png" });
		});
	picture.job.catch((error) => console.warn("Share picture failed:", error));
	return picture;
}

async function shareBestExcuse() {
	if (!latestBestExcuse) return;
	if (!sharePicture) prepareSharePicture();
	const message = `Best excuse of the match.😂 Think you can do better?\n${SHARE_SITE_URL}`;
	await sharePictureWithMessage($("#share-button"), sharePicture, message, "share");
}

async function sharePictureWithMessage(button, picture, message, eventName) {
	button.disabled = true;
	try {
		// Use the ready picture at once; only wait if it is still being drawn.
		if (!picture.file) await picture.job;
		const canShareFile = Boolean(navigator.canShare?.({ files: [picture.file] }));
		if (canShareFile) {
			await navigator.share({ files: [picture.file], text: message });
		} else if (navigator.share && isPhoneLike()) {
			// Some phone browsers (like Firefox) can only share text. Open the share menu first,
			// and save the picture only after it closes, so two popups never fight.
			await navigator.share({ text: message });
			downloadBlob(picture.blob, picture.fileName);
			showToast("This browser can't share pictures, so we saved it for you. Add it to your chat!", "success");
		} else {
			// Computers usually can't share pictures: save it and copy the message instead.
			downloadBlob(picture.blob, picture.fileName);
			await copyText(message);
			showToast("Picture saved and message copied. Paste it in any chat!", "success");
		}
		trackEvent(eventName, { unlocked: charactersUnlocked ? "before" : "now", files: canShareFile ? "yes" : "no" });
		rewardSharing();
	} catch (error) {
		if (error?.name !== "AbortError") {
			console.warn("Sharing failed:", error);
			showToast("Sharing didn't work on this device. Try a screenshot instead!", "error");
		}
	} finally {
		button.disabled = false;
	}
}

function isPhoneLike() {
	return window.matchMedia?.("(pointer: coarse)").matches ?? false;
}

function downloadBlob(blob, name) {
	const link = document.createElement("a");
	link.href = URL.createObjectURL(blob);
	link.download = name;
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(link.href), 4000);
}

// Sharing is the other way to unlock all characters (besides watching an ad).
function rewardSharing() {
	if (charactersUnlocked) return;
	charactersUnlocked = true;
	storeValue(AD_UNLOCK_STORAGE_KEY, "yes");
	updateCharacterButton();
	$("#share-reward-hint").hidden = true;
	window.setTimeout(() => showToast("🎉 Thanks for sharing! All characters are unlocked.", "success"), 600);
}

/* ---------- Emoji reactions ---------- */

function renderReactionDock(state) {
	// A locked or hidden text field never reports that it lost focus, so check the keyboard layout here too.
	const field = document.activeElement;
	if (field?.matches?.("textarea.card-text") && (field.disabled || !field.getClientRects().length)) field.blur();
	if (document.documentElement.classList.contains("keyboard-open")) updateKeyboardLayout();
	const writingNow = state && (
		(state.phase === "prompt" && myPeerId === state.storytellerId) ||
		(state.phase === "writing" && myPeerId !== state.storytellerId && !state.iSubmitted)
	);
	const visible = Boolean(state) && currentView === "game" && !writingNow;
	$("#reaction-dock").hidden = !visible;
	if (!visible) setReactionPicker(false);
}

let reactionCooldownTimeout = null;

/* After a reaction the button is off for a moment; a ring around it fills back up. */
function startReactionCooldown() {
	const toggle = $("#reaction-toggle");
	toggle.style.setProperty("--cooldown-ms", `${REACTION_COOLDOWN_MS}ms`);
	toggle.classList.remove("is-cooling");
	void toggle.offsetWidth;
	toggle.classList.add("is-cooling");
	toggle.disabled = true;
	window.clearTimeout(reactionCooldownTimeout);
	reactionCooldownTimeout = window.setTimeout(() => {
		reactionCooldownTimeout = null;
		toggle.classList.remove("is-cooling");
		toggle.disabled = false;
	}, REACTION_COOLDOWN_MS);
}

function setReactionPicker(open) {
	$("#reaction-picker").hidden = !open;
	$("#reaction-toggle").setAttribute("aria-expanded", String(open));
}

function showReaction(emoji) {
	const layer = $("#reaction-layer");
	if (layer.childElementCount > 40 || prefersReducedMotion()) return;
	const bubble = document.createElement("span");
	bubble.className = "flying-reaction";
	bubble.textContent = emoji;
	bubble.style.left = `${6 + Math.random() * 88}%`;
	bubble.style.setProperty("--sway", `${Math.round(Math.random() * 60 - 30)}px`);
	bubble.style.setProperty("--spin", `${Math.round(Math.random() * 40 - 20)}deg`);
	bubble.addEventListener("animationend", () => bubble.remove(), { once: true });
	layer.append(bubble);
}

function broadcastReaction(emoji) {
	showReaction(emoji);
	for (const [id, connection] of peerConnections) {
		if (game.players[id]?.connected) safeSend(connection, { type: "reaction", emoji });
	}
}

/* ---------- Host: game flow ---------- */

function clearHostTimers() {
	stopCountdown();
	window.clearTimeout(cardStepTimeout);
	window.clearTimeout(adBreakTimeout);
	botWritingTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
	botWritingTimeouts = [];
	cardStepTimeout = null;
	adBreakTimeout = null;
}

function drawScenario() {
	const scenario = game.scenarioDeck.pop();
	if (!scenario) throw new Error("The scenario deck ran out before the match ended.");
	return scenario;
}

function resetRoundState() {
	clearHostTimers();
	game.prompt = "";
	game.submissions = [];
	game.drafts = {};
	game.cardIndex = -1;
	game.cardStage = "voting";
	game.cardVotes = {};
	game.decoyVotes = {};
	game.cardResults = {};
	game.skippedRound = false;
	game.notice = "";
	game.roundStartScores = Object.fromEntries(Object.values(game.players).map((player) => [player.id, player.score]));
}

function startGame() {
	if (!isHost || game.phase !== "lobby") return;
	if (!hasEnoughPlayers()) {
		showToast("Invite a friend or add a bot to start.", "error");
		return;
	}
	for (const [id, player] of Object.entries(game.players)) {
		if (!player.connected) delete game.players[id];
		else player.score = 0;
	}
	game.scenarioDeck = shuffle(SCENARIOS);
	if (game.mode === "storyteller") {
		const storytellers = activeRoomPlayers()
			.filter((player) => !player.isBot)
			.map((player) => player.id);
		game.storytellerQueue = buildStorytellerQueue(storytellers, game.totalRounds);
	} else {
		game.storytellerQueue = [];
	}
	game.round = 1;
	game.bestExcuse = null;
	game.adSlot = randomItem(AD_SLOTS);
	trackEvent("match-start", { ad: game.adSlot, mode: game.mode });
	if (game.adSlot === "start") startAdBreak("round");
	else startRound();
}

// Pauses the match while every human player watches one ad, then continues with `next` ("round" or "final").
function startAdBreak(next) {
	clearHostTimers();
	game.phase = "adBreak";
	game.adBreakNext = next;
	game.adBreakId += 1;
	game.adWaiting = activePlayerIds().filter((id) => !game.players[id].isBot);
	game.notice = "";
	adBreakTimeout = window.setTimeout(endAdBreak, AD_BREAK_MAX_MS);
	broadcastState();
}

function markAdDone(playerId, breakId) {
	if (game.phase !== "adBreak" || breakId !== game.adBreakId) return;
	game.adWaiting = game.adWaiting.filter((id) => id !== playerId);
	if (game.adWaiting.length === 0) endAdBreak();
	else broadcastState();
}

function endAdBreak() {
	if (game.phase !== "adBreak") return;
	clearHostTimers();
	game.adWaiting = [];
	if (game.adBreakNext === "final") showFinalResults();
	else startRound();
}

function startRound() {
	resetRoundState();
	// Playing alone, you would tell every situation and never get to write an excuse or score.
	// So solo players answer a surprise situation in every other round.
	const soloExcuseRound = currentHumanCount() === 1 && game.round % 2 === 1;
	if (game.mode === "storyteller" && game.round > game.totalRounds) {
		finishMatch();
		return;
	}
	if (game.mode === "storyteller" && !soloExcuseRound) {
		const storytellerId = game.storytellerQueue[game.round - 1];
		if (!game.players[storytellerId]?.connected || game.players[storytellerId]?.isBot) {
			const availableStorytellers = activeRoomPlayers()
				.filter((player) => !player.isBot)
				.map((player) => player.id);
			if (!availableStorytellers.length) {
				finishMatch();
				return;
			}
			const previousStorytellerId = game.storytellerQueue[game.round - 2];
			const alternatives = availableStorytellers.filter((id) => id !== previousStorytellerId);
			game.storytellerQueue[game.round - 1] = randomItem(alternatives.length ? alternatives : availableStorytellers);
		}
		game.storytellerId = game.storytellerQueue[game.round - 1];
		game.phase = "prompt";
		startPromptTimer();
	} else {
		game.storytellerId = null;
		game.prompt = drawScenario();
		beginWriting();
	}
	broadcastState();
}

function startPromptTimer() {
	startCountdown(game.promptSeconds, () => {
		if (game.phase !== "prompt" || !game.storytellerId) return;
		const draft = cleanPlayerText(game.drafts[game.storytellerId]?.prompt, SITUATION_MAX_LENGTH);
		if (draft) submitPrompt(game.storytellerId, draft);
		else skipRound();
	});
}

function submitPrompt(playerId, prompt) {
	if (game.phase !== "prompt" || playerId !== game.storytellerId) return;
	const cleaned = cleanPlayerText(prompt, SITUATION_MAX_LENGTH);
	if (!cleaned) return;
	clearHostTimers();
	game.prompt = cleaned;
	game.drafts = {};
	game.notice = "";
	beginWriting();
	broadcastState();
}

function skipRound() {
	clearHostTimers();
	const storyteller = game.players[game.storytellerId];
	if (storyteller) {
		storyteller.score = Math.max(MIN_SCORE, storyteller.score - EMPTY_SITUATION_PENALTY);
	}
	game.skippedRound = true;
	goToLeaderboard();
}

function beginWriting() {
	game.phase = "writing";
	game.submissions = [];
	game.drafts = {};
	scheduleBotSubmissions();
	startCountdown(game.writingSeconds, finishWritingPhase);
}

function createBotExcuse(prompt, usedExcuses) {
	const promptWords = new Set(prompt.toLowerCase().match(/[a-z']+/g) || []);
	const generalGroup = BOT_EXCUSE_LIBRARY[BOT_EXCUSE_LIBRARY.length - 1];
	const matchingExcuses = BOT_EXCUSE_LIBRARY
		.filter((entry) => entry.keywords.some((keyword) => promptWords.has(keyword)))
		.flatMap((entry) => entry.excuses);
	// Mostly answer on topic, sometimes with a general excuse so the bots don't feel predictable.
	const pool = matchingExcuses.length && Math.random() < 0.7 ? matchingExcuses : generalGroup.excuses;
	let availableExcuses = pool.filter((excuse) => !usedExcuses.has(excuse));
	if (availableExcuses.length === 0) {
		availableExcuses = [...new Set(BOT_EXCUSE_LIBRARY.flatMap((entry) => entry.excuses))]
			.filter((excuse) => !usedExcuses.has(excuse));
	}
	const excuse = randomItem(availableExcuses);
	if (!excuse) throw new Error("No unused bot excuses remain.");
	usedExcuses.add(excuse);
	return excuse;
}

/* Bots lock in one after another, like real players, so the waiting screen has something to show. */
function scheduleBotSubmissions() {
	const usedExcuses = new Set();
	const bots = shuffle(activeRoomPlayers().filter((player) => player.isBot && player.id !== game.storytellerId));
	const gap = Math.min(BOT_WRITING_GAP_MS, BOT_WRITING_MAX_MS / Math.max(1, bots.length));
	bots.forEach((bot, index) => {
		const excuse = createBotExcuse(game.prompt, usedExcuses);
		botWritingTimeouts.push(window.setTimeout(() => submitExcuse(bot.id, excuse), gap * (index + 0.6 + Math.random() * 0.6)));
	});
}

function allWritersSubmitted() {
	const writers = writerIds();
	return writers.length > 0 && writers.every((id) => game.submissions.some((submission) => submission.authorId === id));
}

function submitExcuse(playerId, text) {
	if (game.phase !== "writing" || playerId === game.storytellerId || !game.players[playerId]?.connected) return;
	if (game.submissions.some((submission) => submission.authorId === playerId)) return;
	const cleaned = cleanPlayerText(text, EXCUSE_MAX_LENGTH);
	if (!cleaned) return;
	delete game.drafts[playerId];
	game.submissions.push({ id: makeId(), authorId: playerId, text: cleaned });
	game.notice = "";
	broadcastState();
	// A short pause, so everyone sees the last card lock in before the table opens.
	if (allWritersSubmitted()) cardStepTimeout = window.setTimeout(beginTable, LAST_LOCK_PAUSE_MS);
}

function finishWritingPhase() {
	if (game.phase !== "writing") return;
	for (const playerId of activePlayerIds()) {
		if (playerId === game.storytellerId ||
			game.submissions.some((submission) => submission.authorId === playerId)) continue;
		const cleaned = cleanPlayerText(game.drafts[playerId]?.excuse, EXCUSE_MAX_LENGTH);
		if (!cleaned) continue;
		game.submissions.push({ id: makeId(), authorId: playerId, text: cleaned });
	}
	beginTable();
}

function beginTable() {
	if (game.phase !== "writing") return;
	clearHostTimers();
	if (game.submissions.length === 0) {
		game.notice = "Nobody wrote an excuse this round.";
		goToLeaderboard();
		return;
	}
	game.submissions = shuffle(game.submissions);
	game.phase = "table";
	game.cardIndex = -1;
	slamNextCard();
}

function slamNextCard() {
	if (game.phase !== "table") return;
	cardStepTimeout = null;
	game.cardIndex += 1;
	const card = currentCard();
	if (!card) {
		goToLeaderboard();
		return;
	}
	game.cardStage = "voting";
	game.cardVotes[card.id] = {};
	game.decoyVotes[card.id] = {};
	startCountdown(CARD_VOTE_SECONDS, finishCard);
	broadcastState();
}

function recordVote(playerId, vote) {
	const card = currentCard();
	if (!card || game.cardStage !== "voting" || !VOTE_TYPES.includes(vote)) return;
	if (game.players[playerId]?.isBot) return;
	if (card.authorId === playerId) {
		if (!game.decoyVotes[card.id][playerId]) {
			game.decoyVotes[card.id][playerId] = vote;
			broadcastState();
			// Playing alone with bots: nobody else has to vote on your own card, so don't make you wait.
			if (expectedCardVoters(card).length === 0) finishCard();
		}
		return;
	}
	if (game.cardVotes[card.id][playerId]) return;
	game.cardVotes[card.id][playerId] = vote;
	broadcastState();
	if (expectedCardVoters(card).every((id) => game.cardVotes[card.id][id])) finishCard();
}

function addBotVotes(card) {
	const values = { up: 1, meh: 0.5, down: 0 };
	const humanVotes = Object.values(game.cardVotes[card.id]);
	const mean = humanVotes.length
		? humanVotes.reduce((sum, vote) => sum + values[vote], 0) / humanVotes.length
		: 0.5;
	for (const bot of activeRoomPlayers().filter((player) => player.isBot && player.id !== card.authorId)) {
		const target = mean + (Math.random() + Math.random() - 1) * 0.45;
		game.cardVotes[card.id][bot.id] = target > 0.7 ? "up" : target < 0.3 ? "down" : "meh";
	}
}

function finishCard() {
	const card = currentCard();
	if (!card || game.cardStage !== "voting") return;
	stopCountdown();
	addBotVotes(card);
	const tally = { up: 0, meh: 0, down: 0 };
	let points = 0;
	for (const [voterId, vote] of Object.entries(game.cardVotes[card.id])) {
		tally[vote] += 1;
		const multiplier = vote === "up" && voterId === game.storytellerId ? STORYTELLER_UP_MULTIPLIER : 1;
		points += VOTE_POINTS[vote] * multiplier;
	}
	const author = game.players[card.authorId];
	if (author) author.score = Math.min(MAX_SCORE, author.score + points);
	const total = tally.up + tally.meh + tally.down;
	const stamp = total > 0 && tally.down > total / 2
		? "busted"
		: total > 0 && tally.up >= total / 2
			? "approved"
			: "meh";
	game.cardResults[card.id] = { ...tally, stamp };
	rememberBestExcuse(card, tally, points);
	game.cardStage = "stamped";
	broadcastState();
	cardStepTimeout = window.setTimeout(slamNextCard, CARD_STAMP_MS);
}

// The best excuse of the match goes on the share picture at the end, signed with its author's name.
// During the match authors stay anonymous; only the winning excuse is revealed, on the podium.
function rememberBestExcuse(card, tally, points) {
	const author = game.players[card.authorId];
	const byHuman = !author?.isBot;
	const best = game.bestExcuse;
	if (best && (points < best.points || (points === best.points && (best.byHuman || !byHuman)))) return;
	game.bestExcuse = {
		situation: game.prompt, excuse: card.text, up: tally.up, meh: tally.meh, down: tally.down, points, byHuman,
		authorName: author?.name || "", authorAvatar: author?.avatar || ""
	};
}

function goToLeaderboard() {
	clearHostTimers();
	if (game.round >= game.totalRounds) {
		finishMatch();
		return;
	}
	game.phase = "roundEnd";
	broadcastState();
}

function finishMatch() {
	clearHostTimers();
	game.round = Math.min(game.round, game.totalRounds);
	trackEvent("match-finish", { ad: game.adSlot, mode: game.mode });
	if (game.adSlot === "podium") {
		startAdBreak("final");
		return;
	}
	showFinalResults();
}

function showFinalResults() {
	clearHostTimers();
	game.phase = "final";
	game.notice = "";
	broadcastState();
}

function advanceMatch() {
	if (!isHost) return;
	if (game.phase === "final") {
		trackEvent("play-again", { ad: game.adSlot, mode: game.mode });
		game.phase = "lobby";
		startGame();
		if (game.phase === "lobby") broadcastState();
		return;
	}
	if (game.phase !== "roundEnd") return;
	game.round += 1;
	startRound();
}

function updateDraft(playerId, kind, value) {
	if (typeof value !== "string" || value.length > 1000) return;
	if (kind === "prompt" && game.phase === "prompt" && playerId === game.storytellerId) {
		game.drafts[playerId] = { prompt: cleanText(value, SITUATION_MAX_LENGTH) };
	} else if (kind === "excuse" && game.phase === "writing" && playerId !== game.storytellerId) {
		game.drafts[playerId] = { excuse: cleanText(value, EXCUSE_MAX_LENGTH) };
	}
}

function handleHostAction(playerId, action, payload) {
	if (!game.players[playerId]?.connected) return;
	switch (action) {
		case "draft":
			updateDraft(playerId, payload.kind, payload.text);
			break;
		case "prompt":
			if (typeof payload.prompt === "string") submitPrompt(playerId, payload.prompt);
			break;
		case "excuse":
			if (typeof payload.text === "string") submitExcuse(playerId, payload.text);
			break;
		case "vote":
			if (game.phase === "table") recordVote(playerId, payload.vote);
			break;
		case "adDone":
			markAdDone(playerId, payload.id);
			break;
		case "react": {
			if (!REACTION_EMOJIS.includes(payload.emoji) || game.phase === "lobby") return;
			const now = Date.now();
			// A little slack so network jitter never eats a reaction the sender's button allowed.
			if (now - (lastReactionAt.get(playerId) || 0) < REACTION_COOLDOWN_MS - 300) return;
			lastReactionAt.set(playerId, now);
			broadcastReaction(payload.emoji);
			break;
		}
		default:
			console.warn("Ignored unknown game action:", action);
	}
}

function sendAction(action, payload) {
	if (isHost) {
		handleHostAction(myPeerId, action, payload);
		return;
	}
	if (!localConnection || !localConnection.open) {
		showToast("You are not connected to the host.", "error");
		return;
	}
	safeSend(localConnection, { type: "action", action, payload });
}

function sendDraft(kind, text) {
	const payload = { kind, text };
	if (isHost) {
		handleHostAction(myPeerId, "draft", payload);
	} else if (localConnection?.open) {
		safeSend(localConnection, { type: "action", action: "draft", payload });
	}
}

function handlePlayerDisconnect(id) {
	const player = game.players[id];
	if (!player || !player.connected || !isHost) return;
	player.connected = false;
	peerConnections.delete(id);
	delete game.drafts[id];
	const name = player.name;

	if (game.phase === "lobby") {
		game.notice = `${name} left the room.`;
		broadcastState();
		return;
	}
	if (!hasEnoughPlayers()) {
		resetRoundState();
		game.phase = "lobby";
		game.round = 1;
		game.storytellerId = null;
		game.notice = `${name} left, so you're back in the lobby. Invite a friend or add a bot to keep playing.`;
		broadcastState();
		return;
	}
	game.notice = `${name} left the game.`;

	if ((game.phase === "prompt" || game.phase === "writing") && game.storytellerId === id) {
		const notice = `${name} left, so their turn is skipped.`;
		startRound();
		if (game.phase !== "final") {
			game.notice = notice;
			broadcastState();
		}
		return;
	}

	if (game.phase === "adBreak") {
		markAdDone(id, game.adBreakId);
		return;
	}

	if (game.phase === "writing") {
		broadcastState();
		if (allWritersSubmitted()) beginTable();
		return;
	}

	if (game.phase === "table" && game.cardStage === "voting") {
		const card = currentCard();
		if (card) delete game.cardVotes[card.id][id];
		broadcastState();
		if (card && expectedCardVoters(card).every((voterId) => game.cardVotes[card.id][voterId])) finishCard();
		return;
	}

	broadcastState();
}

function shuffle(items) {
	const shuffled = [...items];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const other = Math.floor(Math.random() * (index + 1));
		[shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
	}
	return shuffled;
}

function buildStorytellerQueue(playerIds, rounds) {
	if (!playerIds.length) return [];
	const queue = [];
	while (queue.length < rounds) {
		const cycle = shuffle(playerIds);
		if (cycle.length > 1 && queue.length && cycle[0] === queue[queue.length - 1]) {
			const swapIndex = cycle.findIndex((id) => id !== cycle[0]);
			[cycle[0], cycle[swapIndex]] = [cycle[swapIndex], cycle[0]];
		}
		queue.push(...cycle);
	}
	return queue.slice(0, rounds);
}

function copyText(text) {
	if (navigator.clipboard && window.isSecureContext) {
		return navigator.clipboard.writeText(text).catch((error) => {
			console.warn("Clipboard API unavailable; trying a browser fallback.", error);
			return copyUsingFallback(text);
		});
	}
	return copyUsingFallback(text);
}

function copyUsingFallback(text) {
	const temporary = document.createElement("textarea");
	temporary.value = text;
	temporary.setAttribute("readonly", "");
	temporary.style.position = "fixed";
	temporary.style.opacity = "0";
	document.body.append(temporary);
	temporary.select();
	let success = false;
	try {
		success = document.execCommand("copy");
	} finally {
		temporary.remove();
	}
	return success ? Promise.resolve() : Promise.reject(new Error("Clipboard access was denied."));
}

async function copyWithFeedback(text, successMessage) {
	try {
		await copyText(text);
		showToast(successMessage, "success");
	} catch (error) {
		console.error("Could not copy text:", error);
		showToast("Copy failed. Select and copy the text manually.", "error");
	}
}

function inviteText() {
	if (window.location.protocol === "file:") {
		return `ExcuseGPT room ${roomCode} — open the game on an HTTPS static website and enter this code.`;
	}
	const invite = new URL(window.location.href);
	invite.searchParams.set("room", roomCode);
	return invite.toString();
}

function showInviteQr() {
	if (window.location.protocol === "file:") {
		showToast("QR invites are available after the game is published on HTTPS.", "error");
		return;
	}
	if (typeof window.QRCode !== "function") {
		showToast("The QR code could not load. Check your connection and try again.", "error");
		return;
	}
	const invite = inviteText();
	const dialog = $("#invite-dialog");
	const qrContainer = $("#invite-qr");
	qrContainer.replaceChildren();
	$("#invite-link-text").textContent = invite;
	try {
		new window.QRCode(qrContainer, {
			text: invite,
			width: 220,
			height: 220,
			colorDark: "#292d29",
			colorLight: "#ffffff",
			correctLevel: window.QRCode.CorrectLevel.M
		});
		dialog.showModal();
	} catch (error) {
		console.error("Could not display the room QR code:", error);
		showToast("Could not display the QR code. Copy the invite link instead.", "error");
	}
}


function setExpandablePanel(panelId, buttonId, open, immediate = false) {
	const panel = $(`#${panelId}`);
	const button = $(`#${buttonId}`);
	if (panel.dataset.transitioning === "true") {
		if (!immediate) return;
		expandablePanelAnimations.get(panel)?.cancel();
		expandablePanelAnimations.delete(panel);
		delete panel.dataset.transitioning;
		panel.style.removeProperty("overflow");
		button.disabled = false;
	}

	const isOpen = button.getAttribute("aria-expanded") === "true";
	if (isOpen === open && panel.hidden === !open) return;

	button.setAttribute("aria-expanded", String(open));
	panel.setAttribute("aria-hidden", String(!open));
	if (panelId === "room-settings-panel") button.textContent = open ? "Close settings" : "Room settings";
	if (immediate || prefersReducedMotion() || typeof panel.animate !== "function") {
		panel.hidden = !open;
		return;
	}

	button.disabled = true;
	panel.dataset.transitioning = "true";
	panel.hidden = false;
	const height = panel.getBoundingClientRect().height;
	const style = window.getComputedStyle(panel);
	panel.style.overflow = "hidden";
	const expandedFrame = {
		height: `${height}px`,
		opacity: 1,
		transform: "translateY(0)",
		paddingTop: style.paddingTop,
		paddingBottom: style.paddingBottom,
		marginTop: style.marginTop,
		marginBottom: style.marginBottom,
		borderTopWidth: style.borderTopWidth,
		borderBottomWidth: style.borderBottomWidth
	};
	const collapsedFrame = {
		height: "0px",
		opacity: 0,
		transform: "translateY(-8px)",
		paddingTop: "0px",
		paddingBottom: "0px",
		marginTop: "0px",
		marginBottom: "0px",
		borderTopWidth: "0px",
		borderBottomWidth: "0px"
	};
	const animation = panel.animate(
		open
			? [collapsedFrame, expandedFrame]
			: [expandedFrame, collapsedFrame],
		{
			duration: PANEL_TRANSITION_DURATION_MS,
			easing: open ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.4, 0, 1, 1)"
		}
	);
	expandablePanelAnimations.set(panel, animation);
	animation.onfinish = () => {
		panel.hidden = !open;
		panel.style.removeProperty("overflow");
		expandablePanelAnimations.delete(panel);
		delete panel.dataset.transitioning;
		button.disabled = false;
		animation.cancel();
	};
}

function toggleHomeHelp(event) {
	event.preventDefault();
	const details = $("#home-help");
	const summary = $("#home-help-summary");
	const content = $("#home-help-content");
	if (details.dataset.transitioning === "true") return;

	const open = !details.open;
	summary.setAttribute("aria-expanded", String(open));
	details.dataset.transitioning = "true";
	if (prefersReducedMotion() || typeof content.animate !== "function") {
		details.open = open;
		delete details.dataset.transitioning;
		return;
	}

	if (open) details.open = true;
	const height = content.getBoundingClientRect().height;
	content.style.overflow = "hidden";
	const expandedFrame = { height: `${height}px`, opacity: 1, transform: "translateY(0)" };
	const collapsedFrame = { height: "0px", opacity: 0, transform: "translateY(-8px)" };
	const animation = content.animate(
		open ? [collapsedFrame, expandedFrame] : [expandedFrame, collapsedFrame],
		{
			duration: PANEL_TRANSITION_DURATION_MS,
			easing: open ? "cubic-bezier(0.22, 1, 0.36, 1)" : "cubic-bezier(0.4, 0, 1, 1)"
		}
	);
	let settled = false;
	const finish = () => {
		if (settled) return;
		settled = true;
		content.style.removeProperty("overflow");
		if (!open) details.open = false;
		delete details.dataset.transitioning;
		animation.cancel();
	};
	animation.onfinish = finish;
	animation.oncancel = finish;
}

function toggleRoomSettings() {
	const open = $("#room-settings-button").getAttribute("aria-expanded") !== "true";
	setExpandablePanel("room-settings-panel", "room-settings-button", open);
}

function nextPlayerOrder() {
	const used = new Set(activeRoomPlayers().map((player) => player.order));
	for (let order = 0; order < MAX_PLAYERS; order += 1) {
		if (!used.has(order)) return order;
	}
	return MAX_PLAYERS - 1;
}

function changeRoundCount(amount) {
	if (!isHost || game.phase !== "lobby") return;
	game.totalRounds = Math.max(1, Math.min(MAX_ROUNDS, game.totalRounds + amount));
	broadcastState();
}

function changeGameMode(mode) {
	if (!isHost || game.phase !== "lobby" || !GAME_MODES.includes(mode) || game.mode === mode) return;
	game.mode = mode;
	broadcastState();
}

function changePhaseDuration(setting, amount) {
	if (!isHost || game.phase !== "lobby") return;
	if (setting === "promptSeconds") {
		game.promptSeconds = Math.max(MIN_PHASE_SECONDS,
			Math.min(MAX_PHASE_SECONDS, game.promptSeconds + amount * PHASE_SECONDS_STEP));
	} else if (setting === "writingSeconds") {
		game.writingSeconds = Math.max(MIN_PHASE_SECONDS,
			Math.min(MAX_PHASE_SECONDS, game.writingSeconds + amount * PHASE_SECONDS_STEP));
	} else {
		return;
	}
	broadcastState();
}

function addBot() {
	const botCount = activeRoomPlayers().filter((player) => player.isBot).length;
	const maxBotCount = Math.max(0, MAX_PLAYERS - currentHumanCount());
	if (!isHost || game.phase !== "lobby" || currentPlayerCount() >= MAX_PLAYERS || botCount >= maxBotCount) return;
	const existingNames = new Set(Object.values(game.players).map((player) => player.name));
	const availableNames = BOT_NAMES.filter((name) => !existingNames.has(name));
	const baseName = availableNames.length ? randomItem(availableNames) : `Excuse Bot ${currentPlayerCount()}`;
	const usedAvatars = new Set(activeRoomPlayers().map((player) => player.avatar));
	const freeAvatars = ALL_AVATARS.filter((avatar) => !usedAvatars.has(avatar));
	const id = `bot-${makeId()}`;
	game.players[id] = {
		id,
		name: baseName,
		avatar: randomItem(freeAvatars.length ? freeAvatars : AVATARS),
		score: 0,
		connected: true,
		host: false,
		isBot: true,
		order: nextPlayerOrder()
	};
	game.notice = `${baseName} joined the room.`;
	broadcastState();
}

function removeBot(id) {
	const bot = game.players[id];
	if (!isHost || game.phase !== "lobby" || !bot?.isBot) return;
	delete game.players[id];
	game.notice = `${bot.name} left the room.`;
	broadcastState();
}

function removeLastBot() {
	const lastBot = activeRoomPlayers()
		.filter((player) => player.isBot)
		.sort((a, b) => b.order - a.order)[0];
	if (lastBot) removeBot(lastBot.id);
}

function leaveRoom(showMessage = true) {
	leavingRoom = true;
	clearHostTimers();
	resetTable();
	resetFinalPodium();
	leaderboardTimeouts.forEach((timeout) => window.clearTimeout(timeout));
	leaderboardTimeouts = [];
	leaderboardKey = "";
	inputPhaseKey = "";
	lastShownNotice = "";
	lastReactionAt.clear();
	renderReactionDock(null);
	setExpandablePanel("room-settings-panel", "room-settings-button", false, true);
	for (const connection of peerConnections.values()) {
		try {
			connection.close();
		} catch (error) {
			console.warn("Could not close peer connection:", error);
		}
	}
	peerConnections.clear();
	if (localConnection) {
		try {
			localConnection.close();
		} catch (error) {
			console.warn("Could not close host connection:", error);
		}
		localConnection = null;
	}
	if (peer) {
		try {
			peer.destroy();
		} catch (error) {
			console.warn("Could not destroy peer:", error);
		}
		peer = null;
	}
	myPeerId = "";
	hostPeerId = "";
	roomCode = "";
	isHost = false;
	game = createGameState();
	showView("home");
	setConnectionStatus("Not connected");
	if (reconnectButton) reconnectButton.hidden = true;
	if (backButton) backButton.hidden = true;
	if (showMessage) showToast("You left the room.");
	window.setTimeout(() => {
		leavingRoom = false;
	}, 0);
}

function navigateBack() {
	toast.classList.remove("show");
	toast.textContent = "";
	window.clearTimeout(toastTimeout);
	if (currentView === "game") {
		const quitDialog = $("#quit-dialog");
		if (!quitDialog.open) quitDialog.showModal();
		return;
	}
	if (currentView === "mode") {
		if (peer) leaveRoom(false);
		else showView("home");
		return;
	}
	if (currentView === "host-mode") {
		showView("mode");
		return;
	}
	if (currentView === "invite" || currentView === "daily") {
		showView("home");
		return;
	}
	if (currentView === "join") {
		if (peer) leaveRoom(false);
		showView("mode");
		return;
	}
	if (currentView === "lobby") {
		const destination = roomReturnView;
		leaveRoom(false);
		showView(destination);
	}
}

function submitCardForm(textarea, action, payloadKey, emptyMessage, limit) {
	const text = cleanText(textarea.value, limit);
	if (!text) {
		showToast(emptyMessage, "error");
		textarea.focus({ preventScroll: true });
		return;
	}
	sendAction(action, { [payloadKey]: text });
}

playerAvatar.textContent = selectedAvatar;
initializeAmbientDots();
playerAvatar.addEventListener("animationend", (event) => {
	if (event.animationName === "avatar-change") playerAvatar.classList.remove("avatar-changing");
});
randomizeAvatarButton.addEventListener("animationend", (event) => {
	if (event.animationName === "shuffle-turn") randomizeAvatarButton.classList.remove("is-shuffling");
});
brandMark.addEventListener("click", () => {
	brandMark.classList.remove("brand-mark-tapping");
	void brandMark.offsetWidth;
	brandMark.classList.add("brand-mark-tapping");
});
brandMark.addEventListener("animationend", (event) => {
	if (event.animationName === "brand-mark-tap") brandMark.classList.remove("brand-mark-tapping");
});
if (window.location.protocol === "file:") $("#show-qr-button").hidden = true;
$("#play-button").addEventListener("click", continueToMode);
$("#nickname").addEventListener("keydown", (event) => {
	if (event.key === "Enter") {
		event.preventDefault();
		continueToMode();
	}
});
$("#randomize-avatar-button").addEventListener("click", openCharacterDialog);
$("#character-watch-ad-button").addEventListener("click", unlockCharacters);
$("#share-button").addEventListener("click", shareBestExcuse);
$("#character-later-button").addEventListener("click", () => $("#character-dialog").close());
$("#character-close-button").addEventListener("click", () => $("#character-dialog").close());
updateCharacterButton();
backButton.addEventListener("click", navigateBack);
$("#host-button").addEventListener("click", () => showView("host-mode"));
$("#storyteller-mode-button").addEventListener("click", () => setupHost("storyteller"));
$("#random-mode-button").addEventListener("click", () => setupHost("random"));
$("#choose-join-button").addEventListener("click", () => showView("join"));
$("#join-form").addEventListener("submit", (event) => {
	event.preventDefault();
	const code = cleanText(roomCodeInput.value, ROOM_CODE_LENGTH).toUpperCase();
	if (!new RegExp(`^[A-Z]{${ROOM_CODE_LENGTH}}$`).test(code)) {
		showToast("Enter the six-letter room code.", "error");
		return;
	}
	roomReturnView = "join";
	setupGuest(code);
});
$("#invite-join-form").addEventListener("submit", (event) => {
	event.preventDefault();
	if (!inviteRoomCode) {
		showToast("This invite link does not contain a valid room code.", "error");
		return;
	}
	roomReturnView = "invite";
	setupGuest(inviteRoomCode, inviteNicknameInput.value);
});
$("#start-game-button").addEventListener("click", startGame);
$("#copy-room-code-button").addEventListener("click", () => {
	copyWithFeedback(roomCode, "Room code copied.");
});
$("#copy-invite-button").addEventListener("click", () => {
	const message = window.location.protocol === "file:"
		? "Invite instructions copied. For other devices, publish this page on HTTPS first."
		: "Invite link copied.";
	copyWithFeedback(inviteText(), message);
});
$("#show-qr-button").addEventListener("click", showInviteQr);
$("#close-invite-dialog-button").addEventListener("click", () => $("#invite-dialog").close());
$("#invite-dialog").addEventListener("click", (event) => {
	if (event.target === $("#invite-dialog")) $("#invite-dialog").close();
});
$("#cancel-quit-button").addEventListener("click", () => $("#quit-dialog").close());
$("#confirm-quit-button").addEventListener("click", () => {
	$("#quit-dialog").close();
	leaveRoom(false);
});
$("#room-settings-button").addEventListener("click", toggleRoomSettings);
$("#home-help-summary").addEventListener("click", toggleHomeHelp);
$("#mode-storyteller-setting").addEventListener("click", () => changeGameMode("storyteller"));
$("#mode-random-setting").addEventListener("click", () => changeGameMode("random"));
$("#decrease-bots-button").addEventListener("click", removeLastBot);
$("#increase-bots-button").addEventListener("click", addBot);
$("#decrease-rounds-button").addEventListener("click", () => changeRoundCount(-1));
$("#increase-rounds-button").addEventListener("click", () => changeRoundCount(1));
$("#decrease-prompt-seconds-button").addEventListener("click", () => changePhaseDuration("promptSeconds", -1));
$("#increase-prompt-seconds-button").addEventListener("click", () => changePhaseDuration("promptSeconds", 1));
$("#decrease-writing-seconds-button").addEventListener("click", () => changePhaseDuration("writingSeconds", -1));
$("#increase-writing-seconds-button").addEventListener("click", () => changePhaseDuration("writingSeconds", 1));

const situationInput = $("#situation-input");
const excuseInput = $("#excuse-input");
$("#prompt-form").addEventListener("submit", (event) => {
	event.preventDefault();
	submitCardForm(situationInput, "prompt", "prompt", "Write a situation before sending it.", SITUATION_MAX_LENGTH);
});
$("#submit-excuse-button").addEventListener("click", () => {
	submitCardForm(excuseInput, "excuse", "text", "Write an excuse before locking it in.", EXCUSE_MAX_LENGTH);
});
for (const [textarea, kind] of [[situationInput, "prompt"], [excuseInput, "excuse"]]) {
	textarea.addEventListener("input", () => {
		updateCardCount(textarea);
		fitCardText(textarea);
		sendDraft(kind, textarea.value);
	});
	textarea.addEventListener("keydown", (event) => {
		if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
		event.preventDefault();
		if (kind === "prompt") $("#prompt-form").requestSubmit();
		else $("#submit-excuse-button").click();
	});
}
/* Phones and iPads lay the keyboard over the page without resizing it. While it is open,
   the game panel shrinks to the part of the screen that is still visible. */
function applyKeyboardLayout(visibleHeight, offsetTop) {
	const root = document.documentElement;
	const field = document.activeElement;
	const typingOnCard = field?.matches?.("textarea.card-text") && !field.disabled && field.getClientRects().length > 0;
	const open = Boolean(typingOnCard) && window.innerHeight - visibleHeight > 140;
	root.classList.toggle("keyboard-open", open);
	root.classList.toggle("keyboard-tight", open && visibleHeight < 620);
	if (open) {
		root.style.setProperty("--visible-height", `${Math.round(visibleHeight)}px`);
		root.style.setProperty("--visible-top", `${Math.round(offsetTop)}px`);
	}
	window.requestAnimationFrame(refitVisibleCards);
}
function updateKeyboardLayout() {
	if (window.visualViewport) applyKeyboardLayout(window.visualViewport.height, window.visualViewport.offsetTop);
}
if (window.visualViewport) {
	window.visualViewport.addEventListener("resize", updateKeyboardLayout);
	window.visualViewport.addEventListener("scroll", updateKeyboardLayout);
	for (const textarea of [situationInput, excuseInput]) {
		textarea.addEventListener("focus", updateKeyboardLayout);
		textarea.addEventListener("blur", updateKeyboardLayout);
	}
}

document.querySelectorAll(".vote-button").forEach((button) => {
	button.addEventListener("click", () => castVote(button.dataset.vote));
});

for (const emoji of REACTION_EMOJIS) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = "reaction-option";
	button.textContent = emoji;
	button.setAttribute("aria-label", `Send ${emoji}`);
	button.addEventListener("click", () => {
		if (reactionCooldownTimeout) return;
		sendAction("react", { emoji });
		setReactionPicker(false);
		startReactionCooldown();
	});
	$("#reaction-picker").append(button);
}
$("#reaction-toggle").addEventListener("click", () => {
	setReactionPicker($("#reaction-picker").hidden);
});
document.addEventListener("pointerdown", (event) => {
	if (!$("#reaction-dock").contains(event.target)) setReactionPicker(false);
});

$("#advance-button").addEventListener("click", advanceMatch);
$("#exit-room-button").addEventListener("click", () => leaveRoom());
$("#play-again-button").addEventListener("click", advanceMatch);
if (reconnectButton) reconnectButton.addEventListener("click", retrySignaling);
let refitTimeout = null;
window.addEventListener("resize", () => {
	window.clearTimeout(refitTimeout);
	refitTimeout = window.setTimeout(refitVisibleCards, 120);
}, { passive: true });

function answerMotionQuestion(choice) {
	saveMotionChoice(choice);
	$("#motion-dialog").close();
}
$("#motion-on-button").addEventListener("click", () => answerMotionQuestion("full"));
$("#motion-off-button").addEventListener("click", () => answerMotionQuestion("reduced"));
if (needsMotionQuestion()) $("#motion-dialog").showModal();

const roomFromUrl = new URLSearchParams(window.location.search).get("room");
if (roomFromUrl && new RegExp(`^[A-Za-z]{${ROOM_CODE_LENGTH}}$`).test(roomFromUrl)) {
	inviteRoomCode = roomFromUrl.toUpperCase();
	$("#invite-room-code").textContent = inviteRoomCode;
	showView("invite");
}
