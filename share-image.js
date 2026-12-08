// Draws the shareable picture of the best excuse of a match.
// Everything is drawn on a <canvas>, so the picture looks the same on every device and can be shared as a PNG.
// Each design is a function (ctx, data) that draws on a canvas of the size listed in SHARE_DESIGNS.

const SHARE_COLORS = {
	yellow: "#f5c928",
	yellowLight: "#ffe979",
	yellowDeep: "#ffc93c",
	paper: "#fff8df",
	white: "#fffefa",
	ink: "#152a4a",
	inkSoft: "#2c4472",
	muted: "#696f69",
	green: "#2f7d4f",
	red: "#b5432f",
	table: "#2f5a45",
	tableDark: "#1f3f30"
};

const SHARE_STAMPS = {
	approved: { label: "APPROVED", color: "#2f7d4f" },
	meh: { label: "MEH", color: "#8a6d12" },
	busted: { label: "BUSTED", color: "#b5432f" }
};

function shareFont(size, weight = 800) {
	return `${weight} ${Math.round(size)}px "DM Sans", ui-sans-serif, system-ui, sans-serif`;
}

function stampFor(data) {
	const total = data.up + data.meh + data.down;
	if (total > 0 && data.down > total / 2) return "busted";
	if (total > 0 && data.up >= total / 2) return "approved";
	return "meh";
}

/* ---------- Drawing helpers ---------- */

function roundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r);
}

// Splits text into lines and shrinks the font until it fits the box.
function fitText(ctx, text, maxWidth, maxHeight, maxSize, minSize, weight = 800, lineHeight = 1.18) {
	for (let size = maxSize; size >= minSize; size -= 2) {
		ctx.font = shareFont(size, weight);
		const lines = wrapLines(ctx, text, maxWidth);
		if (lines.length * size * lineHeight <= maxHeight) return { lines, size, lineHeight };
	}
	ctx.font = shareFont(minSize, weight);
	const lines = wrapLines(ctx, text, maxWidth);
	const maxLines = Math.max(1, Math.floor(maxHeight / (minSize * lineHeight)));
	if (lines.length > maxLines) {
		lines.length = maxLines;
		lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s+\S*$/, "")}…`;
	}
	return { lines, size: minSize, lineHeight };
}

function wrapLines(ctx, text, maxWidth) {
	const words = String(text).split(/\s+/).filter(Boolean);
	const lines = [];
	let line = "";
	for (const word of words) {
		const attempt = line ? `${line} ${word}` : word;
		if (ctx.measureText(attempt).width <= maxWidth || !line) {
			line = attempt;
		} else {
			lines.push(line);
			line = word;
		}
	}
	if (line) lines.push(line);
	return lines;
}

function drawLines(ctx, fitted, x, y, color, align = "left", weight = 800) {
	ctx.font = shareFont(fitted.size, weight);
	ctx.fillStyle = color;
	ctx.textAlign = align;
	ctx.textBaseline = "top";
	fitted.lines.forEach((line, index) => ctx.fillText(line, x, y + index * fitted.size * fitted.lineHeight));
	return fitted.lines.length * fitted.size * fitted.lineHeight;
}

// Halftone dots that grow toward a corner, like the site background.
function drawHalftone(ctx, x, y, w, h, color, cornerX, cornerY, step, reach) {
	ctx.save();
	ctx.fillStyle = color;
	for (let dy = step / 2; dy < h; dy += step) {
		for (let dx = step / 2; dx < w; dx += step) {
			const distance = Math.hypot(x + dx - cornerX, y + dy - cornerY);
			const radius = (step * 0.42) * Math.max(0, 1 - distance / reach);
			if (radius < 0.6) continue;
			ctx.beginPath();
			ctx.arc(x + dx, y + dy, radius, 0, Math.PI * 2);
			ctx.fill();
		}
	}
	ctx.restore();
}

function drawBubble(ctx, cx, cy, size, fill, rotation, flip = false) {
	ctx.save();
	ctx.translate(cx, cy);
	ctx.rotate(rotation);
	const r = size / 2;
	const shape = () => {
		ctx.beginPath();
		// Speech-bubble: round with one sharper corner.
		const tail = r * 0.28;
		if (!flip) ctx.roundRect(-r, -r, size, size, [r, r, r, tail]);
		else ctx.roundRect(-r, -r, size, size, [r, tail, r, r]);
	};
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.translate(size * 0.07, size * 0.08);
	shape();
	ctx.fill();
	ctx.translate(-size * 0.07, -size * 0.08);
	shape();
	ctx.fillStyle = fill;
	ctx.fill();
	ctx.lineWidth = Math.max(2, size * 0.06);
	ctx.strokeStyle = SHARE_COLORS.ink;
	ctx.stroke();
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.font = shareFont(size * 0.62, 900);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText("!", 0, size * 0.03);
	ctx.restore();
}

// A playing card like the ones in the game (5:7, corner bubbles, halftone corners).
function drawPlayCard(ctx, { x, y, w, rotation = 0, kind = "excuse", label, text, stamp = null, maxTextSize }) {
	const h = w * 1.4;
	const isSituation = kind === "situation";
	ctx.save();
	ctx.translate(x + w / 2, y + h / 2);
	ctx.rotate(rotation);
	ctx.translate(-w / 2, -h / 2);

	ctx.save();
	ctx.shadowColor = "rgb(10 18 36 / 38%)";
	ctx.shadowBlur = w * 0.08;
	ctx.shadowOffsetY = w * 0.04;
	roundedRect(ctx, 0, 0, w, h, w * 0.065);
	if (isSituation) {
		const gradient = ctx.createLinearGradient(0, 0, w * 0.6, h);
		gradient.addColorStop(0, SHARE_COLORS.yellowLight);
		gradient.addColorStop(0.55, "#ffd84a");
		gradient.addColorStop(1, SHARE_COLORS.yellowDeep);
		ctx.fillStyle = gradient;
	} else {
		ctx.fillStyle = SHARE_COLORS.white;
	}
	ctx.fill();
	ctx.restore();

	ctx.save();
	roundedRect(ctx, 0, 0, w, h, w * 0.065);
	ctx.clip();
	const dot = isSituation ? "rgb(255 255 255 / 80%)" : "rgb(245 201 40 / 90%)";
	drawHalftone(ctx, 0, 0, w, h, dot, 0, 0, w * 0.05, w * 0.48);
	drawHalftone(ctx, 0, 0, w, h, dot, w, h, w * 0.05, w * 0.48);
	if (isSituation) {
		// Warm shine: only white, yellow and a touch of orange.
		const shine = ctx.createLinearGradient(0, 0, w, h);
		shine.addColorStop(0.25, "rgb(255 255 255 / 0%)");
		shine.addColorStop(0.42, "rgb(255 255 255 / 35%)");
		shine.addColorStop(0.5, "rgb(255 240 170 / 30%)");
		shine.addColorStop(0.58, "rgb(255 170 70 / 18%)");
		shine.addColorStop(0.75, "rgb(255 255 255 / 0%)");
		ctx.fillStyle = shine;
		ctx.fillRect(0, 0, w, h);
	} else {
		// Holographic rainbow like the cards in the game: two colour bands plus a bright glint.
		ctx.globalCompositeOperation = "multiply";
		for (const [start, strength] of [[0.08, 0.55], [0.5, 0.42]]) {
			const band = ctx.createLinearGradient(0, h * 0.1, w, h * 0.9);
			band.addColorStop(start, "rgb(255 255 255 / 0%)");
			band.addColorStop(start + 0.08, `rgb(255 120 200 / ${strength})`);
			band.addColorStop(start + 0.16, `rgb(255 220 120 / ${strength * 0.9})`);
			band.addColorStop(start + 0.24, `rgb(120 220 255 / ${strength})`);
			band.addColorStop(start + 0.32, `rgb(140 255 190 / ${strength * 0.85})`);
			band.addColorStop(Math.min(1, start + 0.42), "rgb(255 255 255 / 0%)");
			ctx.fillStyle = band;
			ctx.fillRect(0, 0, w, h);
		}
		ctx.globalCompositeOperation = "source-over";
		const glint = ctx.createLinearGradient(0, 0, w, h);
		glint.addColorStop(0.3, "rgb(255 255 255 / 0%)");
		glint.addColorStop(0.36, "rgb(255 255 255 / 55%)");
		glint.addColorStop(0.42, "rgb(255 255 255 / 0%)");
		ctx.fillStyle = glint;
		ctx.fillRect(0, 0, w, h);
	}
	ctx.restore();

	roundedRect(ctx, 0, 0, w, h, w * 0.065);
	ctx.lineWidth = Math.max(1, w * 0.004);
	ctx.strokeStyle = "rgb(21 42 74 / 18%)";
	ctx.stroke();

	const bubbleFill = isSituation ? "#fffaf0" : SHARE_COLORS.yellow;
	drawBubble(ctx, w * 0.125, w * 0.125, w * 0.15, bubbleFill, -0.14);
	drawBubble(ctx, w * 0.875, h - w * 0.125, w * 0.15, bubbleFill, 0.14, true);

	ctx.font = shareFont(w * 0.046, 900);
	ctx.fillStyle = isSituation ? "rgb(21 42 74 / 70%)" : "#a07a10";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.letterSpacing = `${w * 0.007}px`;
	ctx.fillText(label.toUpperCase(), w * 0.11, w * 0.26);
	ctx.letterSpacing = "0px";

	// Leave room at the bottom for the stamp so it never covers the text.
	const textTop = w * 0.335;
	const textBottom = stamp ? h - w * 0.42 : h - w * 0.22;
	const fitted = fitText(ctx, text, w * 0.78, textBottom - textTop, maxTextSize || w * 0.11, w * 0.05);
	drawLines(ctx, fitted, w * 0.11, textTop, SHARE_COLORS.ink);

	if (stamp) drawStamp(ctx, w * 0.46, h - w * 0.24, w * 0.56, stamp, -0.16);
	ctx.restore();
	return h;
}

function drawStamp(ctx, cx, cy, width, stamp, rotation) {
	const { label, color } = SHARE_STAMPS[stamp];
	ctx.save();
	ctx.translate(cx, cy);
	ctx.rotate(rotation);
	ctx.globalAlpha = 0.88;
	ctx.font = shareFont(width * 0.2, 900);
	ctx.letterSpacing = `${width * 0.012}px`;
	const textWidth = ctx.measureText(label).width;
	const boxW = Math.max(textWidth + width * 0.16, width * 0.5);
	const boxH = width * 0.32;
	roundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, width * 0.04);
	ctx.lineWidth = width * 0.035;
	ctx.strokeStyle = color;
	ctx.stroke();
	ctx.fillStyle = color;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(label, width * 0.006, width * 0.01);
	ctx.restore();
}

function drawLogo(ctx, x, y, size, textColor = SHARE_COLORS.ink, align = "left", text = "Excuse Me!") {
	ctx.save();
	ctx.font = shareFont(size * 0.62, 900);
	const textWidth = ctx.measureText(text).width;
	const total = size + size * 0.3 + textWidth;
	const startX = align === "center" ? x - total / 2 : x;
	ctx.translate(startX, y);
	ctx.fillStyle = SHARE_COLORS.ink;
	roundedRect(ctx, size * 0.06, size * 0.08, size, size, size * 0.26);
	ctx.fill();
	ctx.fillStyle = SHARE_COLORS.yellow;
	roundedRect(ctx, 0, 0, size, size, size * 0.26);
	ctx.fill();
	ctx.lineWidth = size * 0.07;
	ctx.strokeStyle = SHARE_COLORS.ink;
	ctx.stroke();
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.font = shareFont(size * 0.66, 900);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText("!", size / 2, size * 0.53);
	ctx.fillStyle = textColor;
	ctx.font = shareFont(size * 0.62, 900);
	ctx.textAlign = "left";
	ctx.fillText(text, size * 1.3, size * 0.53);
	ctx.restore();
}

function drawVotePills(ctx, cx, y, data, size, dark = false) {
	const items = [["👍", data.up], ["😐", data.meh], ["👎", data.down]];
	ctx.save();
	ctx.font = shareFont(size, 900);
	const pillW = size * 3.1;
	const gap = size * 0.5;
	const totalW = pillW * 3 + gap * 2;
	let x = cx - totalW / 2;
	for (const [emoji, count] of items) {
		roundedRect(ctx, x, y, pillW, size * 1.75, size * 0.9);
		ctx.fillStyle = dark ? "rgb(255 255 255 / 12%)" : SHARE_COLORS.white;
		ctx.fill();
		ctx.lineWidth = size * 0.12;
		ctx.strokeStyle = dark ? "rgb(255 255 255 / 30%)" : SHARE_COLORS.ink;
		ctx.stroke();
		ctx.textBaseline = "middle";
		ctx.textAlign = "center";
		ctx.fillStyle = dark ? SHARE_COLORS.white : SHARE_COLORS.ink;
		ctx.fillText(`${emoji} ${count}`, x + pillW / 2, y + size * 0.92);
		x += pillW + gap;
	}
	ctx.restore();
}

function drawYellowBackground(ctx, w, h) {
	const bg = ctx.createRadialGradient(w * 0.15, 0, 0, w * 0.15, 0, w * 1.1);
	bg.addColorStop(0, "#fff3b0");
	bg.addColorStop(0.45, "#f7d44f");
	bg.addColorStop(1, "#f2ce49");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w, h);
	drawHalftone(ctx, 0, 0, w, h, "rgb(214 168 20 / 55%)", w, h, w * 0.045, w * 0.9);
	drawHalftone(ctx, 0, 0, w, h, "rgb(214 168 20 / 40%)", 0, h * 0.3, w * 0.045, w * 0.45);
}

function drawCallToAction(ctx, cx, y, w, url, dark = false) {
	ctx.save();
	const h = w * 0.2;
	roundedRect(ctx, cx - w / 2 + w * 0.012, y + w * 0.016, w, h, h / 2);
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.fill();
	roundedRect(ctx, cx - w / 2, y, w, h, h / 2);
	ctx.fillStyle = dark ? SHARE_COLORS.yellow : SHARE_COLORS.white;
	ctx.fill();
	ctx.lineWidth = w * 0.012;
	ctx.strokeStyle = SHARE_COLORS.ink;
	ctx.stroke();
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.font = shareFont(h * 0.27, 800);
	ctx.fillText("Think you can do better?", cx, y + h * 0.34);
	ctx.font = shareFont(h * 0.34, 900);
	ctx.fillText(url, cx, y + h * 0.69);
	ctx.restore();
}

/* ---------- Design A: story (9:16, for Instagram / TikTok / WhatsApp status) ---------- */
function drawShareStory(ctx, data) {
	const w = 1080;
	const h = 1920;
	drawYellowBackground(ctx, w, h);
	drawLogo(ctx, w / 2, 90, 92, SHARE_COLORS.ink, "center");

	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.font = shareFont(40, 900);
	ctx.textAlign = "center";
	ctx.letterSpacing = "6px";
	ctx.fillText("🏆 BEST EXCUSE OF THE MATCH", w / 2, 260);
	ctx.letterSpacing = "0px";

	// Situation strip
	const stripY = 320;
	roundedRect(ctx, 80 + 10, stripY + 12, w - 160, 250, 40);
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.fill();
	roundedRect(ctx, 80, stripY, w - 160, 250, 40);
	const strip = ctx.createLinearGradient(0, stripY, 0, stripY + 250);
	strip.addColorStop(0, SHARE_COLORS.yellowLight);
	strip.addColorStop(1, SHARE_COLORS.yellow);
	ctx.fillStyle = strip;
	ctx.fill();
	ctx.lineWidth = 6;
	ctx.strokeStyle = SHARE_COLORS.ink;
	ctx.stroke();
	ctx.fillStyle = "rgb(21 42 74 / 70%)";
	ctx.font = shareFont(30, 900);
	ctx.textAlign = "left";
	ctx.letterSpacing = "5px";
	ctx.fillText("SITUATION", 130, stripY + 52);
	ctx.letterSpacing = "0px";
	const situation = fitText(ctx, data.situation, w - 260, 140, 50, 30);
	drawLines(ctx, situation, 130, stripY + 90, SHARE_COLORS.ink);

	// Table with the card
	const tableY = 640;
	const tableH = 960;
	roundedRect(ctx, 60 + 10, tableY + 12, w - 120, tableH, 56);
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.fill();
	roundedRect(ctx, 60, tableY, w - 120, tableH, 56);
	const felt = ctx.createRadialGradient(w / 2, tableY + tableH / 2, 50, w / 2, tableY + tableH / 2, tableH * 0.75);
	felt.addColorStop(0, "#3c6e55");
	felt.addColorStop(1, SHARE_COLORS.tableDark);
	ctx.fillStyle = felt;
	ctx.fill();
	ctx.lineWidth = 6;
	ctx.stroke();
	const cardW = 600;
	drawPlayCard(ctx, { x: w / 2 - cardW / 2, y: tableY + 58, w: cardW, rotation: -0.05, label: "Excuse", text: data.excuse, stamp: stampFor(data), maxTextSize: 70 });

	drawVotePills(ctx, w / 2, 1640, data, 44);
	drawCallToAction(ctx, w / 2, 1752, 700, data.url);
}

/* ---------- Design B: square (1:1, for chats and posts) ---------- */
// The table felt from the game, or dark navy. Both make the yellow and white cards pop.
function drawDarkBackground(ctx, w, h, style) {
	const center = style === "felt" ? ["#3f7358", "#1c3a2c"] : ["#34436d", "#111a31"];
	const bg = ctx.createRadialGradient(w / 2, h * 0.45, 40, w / 2, h * 0.45, w * 0.8);
	bg.addColorStop(0, center[0]);
	bg.addColorStop(1, center[1]);
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w, h);
	const dots = style === "felt" ? "rgb(0 0 0 / 16%)" : "rgb(245 201 40 / 10%)";
	drawHalftone(ctx, 0, 0, w, h, dots, 0, 0, w * 0.04, w * 0.55);
	drawHalftone(ctx, 0, 0, w, h, dots, w, h, w * 0.04, w * 0.55);
}

// Design B: two cards on the table. Only three things: title, the cards, the logo.
// The link and "Think you can do better?" go in the message text, so they're clickable.
function drawShareSquare(ctx, data, options = {}) {
	const w = 1080;
	const h = 1080;
	const style = options.background || "felt";
	drawDarkBackground(ctx, w, h, style);

	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.font = shareFont(78, 900);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.letterSpacing = "6px";
	ctx.shadowColor = "rgb(0 0 0 / 35%)";
	ctx.shadowOffsetY = 6;
	ctx.fillText("BEST EXCUSE", w / 2, 112);
	ctx.shadowColor = "transparent";
	ctx.letterSpacing = "0px";

	const cardW = 430;
	drawPlayCard(ctx, { x: 85, y: 240, w: cardW, rotation: -0.09, kind: "situation", label: "Situation", text: data.situation, maxTextSize: 48 });
	drawPlayCard(ctx, { x: 560, y: 225, w: cardW, rotation: 0.07, label: "Excuse", text: data.excuse, stamp: stampFor(data), maxTextSize: 54 });

	if (options.brand === "url") {
		drawBrandUrl(ctx, w / 2, 985, 64, data.url);
	} else {
		drawLogo(ctx, w / 2, 950, 70, SHARE_COLORS.white, "center");
	}
}

// "[!] PlayExcuseMe.com": the logo and the address in one, for pictures reposted without the message.
function drawBrandUrl(ctx, cx, cy, size, url) {
	drawLogo(ctx, cx, cy - size / 2, size, SHARE_COLORS.white, "center", url.replace(/^playexcuseme/i, "PlayExcuseMe"));
}

/* ---------- Design C: chat (4:5) — the excuse as a text reply ---------- */

// Turns "I forgot my mom's birthday." into "So you forgot your mom's birthday?!"
function situationAsQuestion(situation) {
	const swaps = [
		[/\bI am\b/g, "you are"], [/\bI'm\b/g, "you're"], [/\bI was\b/g, "you were"], [/\bI have\b/g, "you have"],
		[/\bmyself\b/gi, "yourself"], [/\bmine\b/gi, "yours"], [/\bmy\b/g, "your"], [/\bMy\b/g, "Your"],
		[/\bme\b/g, "you"], [/\bI\b/g, "you"]
	];
	let text = situation.trim().replace(/[.!?]+$/, "");
	for (const [pattern, replacement] of swaps) text = text.replace(pattern, replacement);
	if (/^you\b/.test(text)) text = `So ${text}`;
	return `${text}?!`;
}

function drawShareChat(ctx, data) {
	const w = 1080;
	const h = 1350;
	ctx.fillStyle = "#eef1f6";
	ctx.fillRect(0, 0, w, h);
	drawHalftone(ctx, 0, 0, w, h, "rgb(21 42 74 / 7%)", w, h, 44, 900);

	// Phone-style header
	ctx.fillStyle = SHARE_COLORS.white;
	ctx.fillRect(0, 0, w, 190);
	ctx.fillStyle = "rgb(21 42 74 / 12%)";
	ctx.fillRect(0, 190, w, 3);
	ctx.beginPath();
	ctx.arc(120, 96, 52, 0, Math.PI * 2);
	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.fill();
	ctx.lineWidth = 5;
	ctx.strokeStyle = SHARE_COLORS.ink;
	ctx.stroke();
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.font = shareFont(58, 900);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText("?", 120, 100);
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.textAlign = "left";
	ctx.font = shareFont(44, 900);
	ctx.fillText("Them", 200, 80);
	ctx.fillStyle = SHARE_COLORS.muted;
	ctx.font = shareFont(30, 600);
	ctx.fillText("waiting for an explanation…", 200, 128);

	const bubble = (text, side, y, fill, color, maxW) => {
		const fitted = fitText(ctx, text, maxW - 90, 420, 50, 32, 700, 1.22);
		ctx.font = shareFont(fitted.size, 700);
		const textW = Math.max(...fitted.lines.map((line) => ctx.measureText(line).width));
		const bw = textW + 90;
		const bh = fitted.lines.length * fitted.size * fitted.lineHeight + 66;
		const x = side === "left" ? 60 : w - 60 - bw;
		roundedRect(ctx, x, y, bw, bh, side === "left" ? [44, 44, 44, 10] : [44, 44, 10, 44]);
		ctx.fillStyle = fill;
		ctx.fill();
		drawLines(ctx, fitted, x + 45, y + 36, color, "left", 700);
		return { x, y, bw, bh };
	};

	ctx.fillStyle = SHARE_COLORS.muted;
	ctx.font = shareFont(28, 700);
	ctx.textAlign = "center";
	ctx.fillText("Today", w / 2, 250);
	const first = bubble(situationAsQuestion(data.situation), "left", 300, SHARE_COLORS.white, SHARE_COLORS.ink, 820);
	const second = bubble(data.excuse, "right", first.y + first.bh + 40, "#2f7cf6", "#ffffff", 860);

	// Reactions under the reply
	ctx.font = shareFont(38, 800);
	ctx.textAlign = "right";
	ctx.fillStyle = SHARE_COLORS.ink;
	const reactionY = second.y + second.bh + 18;
	roundedRect(ctx, w - 60 - 330, reactionY, 330, 70, 35);
	ctx.fillStyle = SHARE_COLORS.white;
	ctx.fill();
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.textBaseline = "middle";
	ctx.fillText(`👍 ${data.up}  😐 ${data.meh}  👎 ${data.down}`, w - 90, reactionY + 36);

	// Stamp over the chat
	drawStamp(ctx, w * 0.3, Math.min(reactionY + 160, 1020), 380, stampFor(data), -0.18);

	// Footer
	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.fillRect(0, h - 190, w, 190);
	ctx.fillStyle = SHARE_COLORS.ink;
	ctx.fillRect(0, h - 194, w, 6);
	drawLogo(ctx, 60, h - 142, 92);
	ctx.textAlign = "right";
	ctx.textBaseline = "middle";
	ctx.font = shareFont(30, 800);
	ctx.fillText("Can you top this excuse?", w - 60, h - 118);
	ctx.font = shareFont(40, 900);
	ctx.fillText(data.url, w - 60, h - 70);
}

/* ---------- Design D: award (4:5, dark like the podium screen) ---------- */
function drawShareAward(ctx, data) {
	const w = 1080;
	const h = 1350;
	const bg = ctx.createRadialGradient(w / 2, h * 0.3, 40, w / 2, h * 0.3, h * 0.85);
	bg.addColorStop(0, "#34436d");
	bg.addColorStop(0.55, "#1c2948");
	bg.addColorStop(1, "#111a31");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, w, h);
	// Light rays
	ctx.save();
	ctx.translate(w / 2, 170);
	for (let index = 0; index < 18; index += 1) {
		ctx.rotate((Math.PI * 2) / 18);
		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(-60, -900);
		ctx.lineTo(60, -900);
		ctx.closePath();
		ctx.fillStyle = "rgb(245 201 40 / 6%)";
		ctx.fill();
	}
	ctx.restore();
	// Confetti
	const confettiColors = ["#f5c928", "#20b8eb", "#c85d48", "#ffffff", "#43a36b"];
	for (let index = 0; index < 60; index += 1) {
		const x = (index * 397) % w;
		const y = 20 + ((index * 211) % 260);
		if (Math.abs(x - w / 2) < 150) continue;
		ctx.save();
		ctx.translate(x, y);
		ctx.rotate(index);
		ctx.fillStyle = confettiColors[index % confettiColors.length];
		ctx.globalAlpha = 0.7;
		ctx.fillRect(-9, -4, 18, 8);
		ctx.restore();
	}

	ctx.font = shareFont(130);
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText("🏆", w / 2, 170);
	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.font = shareFont(34, 900);
	ctx.letterSpacing = "8px";
	ctx.fillText("EXCUSE OF THE MATCH", w / 2, 300);
	ctx.letterSpacing = "0px";

	ctx.fillStyle = "rgb(255 248 223 / 70%)";
	const situation = fitText(ctx, data.situation, w - 240, 100, 34, 24, 600);
	ctx.font = shareFont(situation.size, 600);
	const situationHeight = situation.lines.length * situation.size * situation.lineHeight;
	drawLines(ctx, situation, w / 2, 345 + (100 - situationHeight) / 2, "rgb(255 248 223 / 75%)", "center", 600);

	const quoteY = 480;
	const panelH = 400;
	roundedRect(ctx, 90 + 10, quoteY + 12, w - 180, panelH, 44);
	ctx.fillStyle = "#0b1224";
	ctx.fill();
	roundedRect(ctx, 90, quoteY, w - 180, panelH, 44);
	ctx.fillStyle = SHARE_COLORS.paper;
	ctx.fill();
	ctx.save();
	roundedRect(ctx, 90, quoteY, w - 180, panelH, 44);
	ctx.clip();
	drawHalftone(ctx, 90, quoteY, w - 180, panelH, "rgb(245 201 40 / 80%)", 90, quoteY, 26, 260);
	drawHalftone(ctx, 90, quoteY, w - 180, panelH, "rgb(245 201 40 / 80%)", w - 90, quoteY + panelH, 26, 260);
	ctx.restore();
	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.font = shareFont(200, 900);
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("“", 120, quoteY - 30);
	const excuse = fitText(ctx, data.excuse, w - 340, panelH - 150, 64, 34);
	const excuseHeight = excuse.lines.length * excuse.size * excuse.lineHeight;
	drawLines(ctx, excuse, w / 2, quoteY + (panelH - excuseHeight) / 2, SHARE_COLORS.ink, "center");
	drawStamp(ctx, w - 260, quoteY + panelH - 26, 300, stampFor(data), -0.16);

	drawVotePills(ctx, w / 2, quoteY + panelH + 64, data, 36, true);

	drawLogo(ctx, w / 2, 1060, 70, SHARE_COLORS.white, "center");
	ctx.fillStyle = SHARE_COLORS.white;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.font = shareFont(32, 700);
	ctx.fillText("Think you can do better?", w / 2, h - 110);
	ctx.fillStyle = SHARE_COLORS.yellow;
	ctx.font = shareFont(40, 900);
	ctx.fillText(data.url, w / 2, h - 60);
}

const SHARE_DESIGNS = {
	story: { width: 1080, height: 1920, draw: drawShareStory },
	square: { width: 1080, height: 1080, draw: drawShareSquare },
	squareNavy: { width: 1080, height: 1080, draw: (ctx, data) => drawShareSquare(ctx, data, { background: "navy" }) },
	squareUrl: { width: 1080, height: 1080, draw: (ctx, data) => drawShareSquare(ctx, data, { brand: "url" }) },
	chat: { width: 1080, height: 1350, draw: drawShareChat },
	award: { width: 1080, height: 1350, draw: drawShareAward }
};

async function renderShareImage(designName, data) {
	const design = SHARE_DESIGNS[designName];
	if (document.fonts?.load) {
		await Promise.all([document.fonts.load(shareFont(40, 900)), document.fonts.load(shareFont(40, 800)), document.fonts.load(shareFont(40, 600))]);
	}
	const canvas = document.createElement("canvas");
	canvas.width = design.width;
	canvas.height = design.height;
	design.draw(canvas.getContext("2d"), data);
	return canvas;
}
