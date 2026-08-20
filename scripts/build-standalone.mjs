import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "standalone");
const cssDirectory = path.join(root, "dist", "client", "_next", "static", "css");
const cssFile = (await readdir(cssDirectory)).find((file) => file.endsWith(".css"));
if (!cssFile) throw new Error("Production CSS was not found.");

const response = await fetch("http://localhost:3001/");
if (!response.ok) throw new Error(`Unable to render page: ${response.status}`);

const css = (await readFile(path.join(cssDirectory, cssFile), "utf8"))
  .replaceAll(/@font-face\{[^}]+\}/g, "");

const clientScript = String.raw`
const sources = {
  "Busking In the SunLight":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/kdmUgfaajJ783BvFpHmMWgdLMzVmuxhF1PFDFMCl.mp3",
  "Bus Stop":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/y2M3WImUyeD2ygRaNa9IsvcwjzlDPpO57bh90dmP.mp3",
  "Busted AC Unit":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/4BMpQmAdFMCQnZ1fyqZc0ZluDgJ3K59vCQjyJqWX.mp3",
  "Nowhere To Be, Nothing To Do":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/pjBLQLijlgMFGoDGgJKzmZpj93aBbmPXv8QZPYqm.mp3",
  "Day Trips":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/8mlLtuhQCO7ohFxygnQb39fJBNNxM2iTjr6Bdrff.mp3",
  "Studio Apartment":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/u8bPQtcGMxlELVdu3Z44EBzVTB3rxJ9LJO9b71Os.mp3",
  "Sky Scrapers":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/JhXcLguUHstucNDm9lJZmK9WD9ZQpDHqI73fXLFr.mp3",
  "Moving Forward":"https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/IdkCbTfdqqPvA5UK4myb5qLVuLFjX3JKUUuNxcZT.mp3",
  "Yesterday":"https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-yesterday-dark.mp3",
  "Urban Lullaby":"https://directory.audio/media/fc_local_media/audio_preview/jimmy-fontanez-doug-maxwell-urban-lullaby-calm.mp3",
  "Erykah":"https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-erykah-romantic.mp3",
  "La La La":"https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-la-la-la-happy.mp3"
};
const cards = [...document.querySelectorAll(".album-card")];
const tracks = cards.map((card) => ({
  title: card.querySelector("h3")?.textContent.trim(),
  artist: card.querySelector(".album-meta p")?.textContent.split("·")[0].trim() || "dawn.CC.FM",
  tag: card.querySelector(".cover-type")?.textContent.trim(),
  card
})).filter((track) => sources[track.title]);
const audio = document.querySelector("audio");
let currentIndex = 0;
const playerTitle = document.querySelector(".player-track strong");
const playerArtist = document.querySelector(".player-track span");
const playToggle = document.querySelector(".play-toggle");
const progress = document.querySelector('[aria-label="播放进度"]');
const volume = document.querySelector('[aria-label="音量"]');

function setPlayIcon(playing) {
  if (!playToggle) return;
  playToggle.setAttribute("aria-label", playing ? "暂停" : "播放");
  playToggle.innerHTML = playing ? '<span class="pause-symbol">Ⅱ</span>' : '<span class="play-triangle"></span>';
}
function playTrack(title) {
  const index = tracks.findIndex((track) => track.title === title);
  if (index < 0) return;
  currentIndex = index;
  const track = tracks[index];
  audio.src = sources[track.title];
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  const cover = document.querySelector(".player-cover");
  cover.style.backgroundImage = "";
  cover.querySelector("span").textContent = "C";
  document.querySelectorAll(".preview-track.active").forEach((item) => item.classList.remove("active"));
  audio.play().catch(() => setPlayIcon(false));
}
function playPreview(button) {
  currentIndex = -1;
  audio.src = button.dataset.previewSrc;
  audio.load();
  playerTitle.textContent = button.dataset.previewTitle;
  playerArtist.textContent = button.dataset.previewArtist;
  const cover = document.querySelector(".player-cover");
  cover.style.backgroundImage = "url(" + button.dataset.previewArtwork + ")";
  cover.querySelector("span").textContent = "";
  document.querySelectorAll(".preview-track.active").forEach((item) => item.classList.remove("active"));
  button.closest(".preview-track")?.classList.add("active");
  audio.play().catch(() => setPlayIcon(false));
}
function wirePreviewButtons() {
  document.querySelectorAll(".preview-play[data-preview-src]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.closest(".preview-track")?.classList.contains("active") && !audio.paused) audio.pause();
      else if (button.closest(".preview-track")?.classList.contains("active")) audio.play();
      else playPreview(button);
    });
  });
}
function step(amount) {
  if (currentIndex < 0) return playTrack(tracks[0].title);
  const next = (currentIndex + amount + tracks.length) % tracks.length;
  playTrack(tracks[next].title);
}

document.querySelectorAll('button[aria-label^="播放 "]').forEach((button) => {
  button.addEventListener("click", () => playTrack(button.getAttribute("aria-label").slice(3)));
});
document.querySelector(".primary-button")?.addEventListener("click", () => playTrack(tracks[0].title));
playToggle?.addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
document.querySelector('[aria-label="上一首"]')?.addEventListener("click", () => step(-1));
document.querySelector('[aria-label="下一首"]')?.addEventListener("click", () => step(1));
document.querySelector('[aria-label="随机播放"]')?.addEventListener("click", () => playTrack(tracks[Math.floor(Math.random() * tracks.length)].title));
document.querySelector('[aria-label="循环播放"]')?.addEventListener("click", (event) => {
  audio.loop = !audio.loop;
  event.currentTarget.classList.toggle("active-control", audio.loop);
});
audio.addEventListener("play", () => {
  setPlayIcon(true);
  document.querySelector(".vinyl")?.classList.add("is-playing");
  document.querySelector(".tonearm")?.classList.add("playing");
  document.querySelector(".preview-track.active .mini-eq")?.classList.add("active");
  const icon = document.querySelector(".preview-track.active .preview-icon");
  if (icon) icon.textContent = "Ⅱ";
});
audio.addEventListener("pause", () => {
  setPlayIcon(false);
  document.querySelector(".vinyl")?.classList.remove("is-playing");
  document.querySelector(".tonearm")?.classList.remove("playing");
  document.querySelector(".preview-track.active .mini-eq")?.classList.remove("active");
  const icon = document.querySelector(".preview-track.active .preview-icon");
  if (icon) icon.textContent = "▶";
});
audio.addEventListener("ended", () => step(1));
audio.addEventListener("timeupdate", () => {
  if (progress && audio.duration) progress.value = String(audio.currentTime / audio.duration * 100);
});
progress?.addEventListener("input", () => {
  if (audio.duration) audio.currentTime = Number(progress.value) / 100 * audio.duration;
});
volume?.addEventListener("input", () => { audio.volume = Number(volume.value) / 100; });

function filterCards(category, query = "") {
  const normalized = query.trim().toLowerCase();
  cards.forEach((card) => {
    const tag = card.querySelector(".cover-type")?.textContent.trim();
    const matchesCategory = !category || category === "全部" || tag === category;
    const matchesQuery = !normalized || card.textContent.toLowerCase().includes(normalized);
    card.hidden = !(matchesCategory && matchesQuery);
  });
}
document.querySelectorAll(".category-tabs button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".category-tabs button").forEach((item) => item.classList.remove("selected"));
  button.classList.add("selected");
  filterCards(button.textContent.trim());
}));
document.querySelectorAll(".genre-nav button").forEach((button) => button.addEventListener("click", () => {
  const category = button.querySelector("span")?.textContent.trim();
  filterCards(category);
  document.querySelector("#picks")?.scrollIntoView({ behavior: "smooth" });
}));
document.querySelector(".genre-toggle")?.addEventListener("click", (event) => {
  const nav = document.querySelector(".genre-nav");
  const open = nav.classList.toggle("open");
  nav.hidden = !open;
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelector(".artist-toggle")?.addEventListener("click", (event) => {
  const nav = document.querySelector(".featured-artist-nav");
  const open = nav.classList.toggle("open");
  nav.hidden = !open;
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

const artistTabs = [...document.querySelectorAll(".artist-tabs button[data-artist-id]")];
const artistNavButtons = [...document.querySelectorAll(".featured-artist-nav button[data-artist-id]")];
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
function selectArtist(id, shouldScroll = false) {
  const button = artistTabs.find((item) => item.dataset.artistId === id);
  if (!button) return;
  const name = button.dataset.artistName;
  const previews = JSON.parse(button.dataset.artistPreviews);
  const section = document.querySelector(".licensed-section");
  section.style.setProperty("--artist-accent", button.dataset.artistAccent);
  artistTabs.forEach((item) => {
    const active = item.dataset.artistId === id;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  artistNavButtons.forEach((item) => item.classList.toggle("active", item.dataset.artistId === id));
  document.querySelector(".licensed-copy h3").innerHTML = escapeHtml(name) + "<br><em>Listening Room</em>";
  document.querySelector(".artist-sample").textContent = "点击右侧任意歌曲，直接试听 30 秒片段。";
  const deck = document.querySelector(".preview-deck");
  deck.innerHTML = previews.map((preview, index) => '<article class="preview-track">' +
    '<button class="preview-play" type="button" aria-label="试听 ' + escapeHtml(preview.title) + '" data-preview-src="' + escapeHtml(preview.src) + '" data-preview-title="' + escapeHtml(preview.title) + '" data-preview-artist="' + escapeHtml(name) + '" data-preview-artwork="' + escapeHtml(preview.artwork) + '">' +
    '<img src="' + escapeHtml(preview.artwork) + '" alt=""><span class="preview-icon">▶</span></button>' +
    '<div class="preview-track-copy"><small>0' + (index + 1) + ' / 30 SEC PREVIEW</small><strong>' + escapeHtml(preview.title) + '</strong><span>' + escapeHtml(name) + ' · ' + escapeHtml(button.dataset.artistLane) + '</span></div>' +
    '<span class="mini-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
    '<a href="' + escapeHtml(preview.url) + '" target="_blank" rel="noreferrer" aria-label="在 Apple Music 查看 ' + escapeHtml(preview.title) + '">↗</a></article>').join("");
  wirePreviewButtons();
  if (shouldScroll) section.scrollIntoView({ behavior: "smooth", block: "start" });
}
artistTabs.forEach((button) => button.addEventListener("click", () => selectArtist(button.dataset.artistId)));
artistNavButtons.forEach((button) => button.addEventListener("click", () => selectArtist(button.dataset.artistId, true)));
wirePreviewButtons();
document.querySelector('.search-box input')?.addEventListener("input", (event) => {
  filterCards("全部", event.currentTarget.value);
  if (event.currentTarget.value) document.querySelector("#picks")?.scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".like-button,.row-like,.player-like,.circle-button").forEach((button) => button.addEventListener("click", () => {
  const liked = button.classList.toggle("liked");
  button.textContent = liked ? "♥" : "♡";
}));
`;

let html = await response.text();
html = html
  .replaceAll(/<script[\s\S]*?<\/script>/g, "")
  .replaceAll(/<link(?=[^>]*(?:stylesheet|modulepreload))[^>]*>/g, "")
  .replace("</head>", `<title>dawn.CC.FM — R&amp;B Only</title><meta name="description" content="只播放 R&amp;B 的深夜音乐空间。"><style>${css}</style></head>`)
  .replace("</body>", `<script>${clientScript}</script></body>`);

await mkdir(output, { recursive: true });
await writeFile(path.join(output, "index.html"), html);
