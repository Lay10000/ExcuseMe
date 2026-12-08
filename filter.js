// Keeps the game clean for everyone: swear words and slurs in names, situations and excuses
// are replaced with comic-book symbols (#$%&!). Covers English, German and French.
// Each entry matches a whole word; entries ending in "*" also match longer words that start with it.
// Repeated letters ("fuuuck"), accents ("enculé") and simple number swaps ("sh1t") are caught too.
const BLOCKED_WORDS = [
	// English
	"fuck*", "fck*", "fuk*", "fux*", "phuck*", "motherf*", "shit*", "sht", "bitch*", "biatch*", "cunt*", "dick", "dicks", "dickhead*",
	"cock", "cocks", "cocksuck*", "pussy", "pussies", "whore*", "slut*", "bastard*", "wank*", "twat*", "ass", "asses", "asshole*",
	"arse", "arsehole*", "jackass*", "dumbass*", "tits", "titties", "boob", "boobs", "cum", "cumming", "sex", "porn*", "penis*",
	"vagina*", "dildo*", "blowjob*", "handjob*", "horny", "rape*", "rapist*", "nigg*", "niga*", "nigger*", "fag", "fags", "faggot*",
	"retard*", "tranny*", "nazi*", "hitler*", "kys", "kms", "stfu", "wtf", "milf*", "hoe", "hoes", "thot*", "simp",
	// German
	"scheiss*", "scheis*", "fotze*", "hure*", "huren*", "wichs*", "arsch*", "schlampe*", "missgeburt*", "schwuchtel*", "spast*",
	"behindert*", "fick*", "ficken*", "titten*", "pimmel*", "schwanz", "nutte*", "vollidiot*",
	// French
	"putain*", "pute*", "merde*", "connard*", "connasse*", "salope*", "encul*", "batard*", "couille*", "nique*", "niquer*", "ntm",
	"pd", "bordel", "chier*", "fdp", "teub*"
];

const LEET_SWAPS = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };
const GRAWLIX = "#$%&!@*";

function simplifyWord(word) {
	return word
		.toLowerCase()
		.replace(/ß/g, "ss")
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.replace(/[0-9@$!]/g, (character) => LEET_SWAPS[character] || character);
}

// "fuck*" becomes /^f+u+c+k+.*$/ so stretched spellings match but "as" never matches "ass".
const BLOCKED_PATTERNS = BLOCKED_WORDS.map((entry) => {
	const isPrefix = entry.endsWith("*");
	const letters = [...entry.replace("*", "")].map((letter) => `${letter}+`).join("");
	return new RegExp(`^${letters}${isPrefix ? "[a-z]*" : ""}$`);
});

function isBlockedWord(word) {
	const simplified = simplifyWord(word);
	return BLOCKED_PATTERNS.some((pattern) => pattern.test(simplified));
}

function maskWord(word) {
	return Array.from({ length: Math.max(3, Math.min(word.length, 7)) }, (_, index) => GRAWLIX[index % GRAWLIX.length]).join("");
}

function filterProfanity(text) {
	return String(text || "").replace(/[\p{L}\p{N}@$!]+/gu, (word) => {
		const core = word.replace(/!+$/, "");
		if (!core || !isBlockedWord(core)) return word;
		return maskWord(core) + word.slice(core.length);
	});
}
