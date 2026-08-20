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
const tracks = [
  ["Busking In the SunLight","HoliznaCC0","Neo Soul","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/kdmUgfaajJ783BvFpHmMWgdLMzVmuxhF1PFDFMCl.mp3"],
  ["Bus Stop","HoliznaCC0","Lo-fi Soul","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/y2M3WImUyeD2ygRaNa9IsvcwjzlDPpO57bh90dmP.mp3"],
  ["Busted AC Unit","HoliznaCC0","Lo-fi Soul","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/4BMpQmAdFMCQnZ1fyqZc0ZluDgJ3K59vCQjyJqWX.mp3"],
  ["Nowhere To Be, Nothing To Do","HoliznaCC0","Alternative R&B","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/pjBLQLijlgMFGoDGgJKzmZpj93aBbmPXv8QZPYqm.mp3"],
  ["Day Trips","HoliznaCC0","Slow Jam","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/8mlLtuhQCO7ohFxygnQb39fJBNNxM2iTjr6Bdrff.mp3"],
  ["Studio Apartment","HoliznaCC0","Lo-fi Soul","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/u8bPQtcGMxlELVdu3Z44EBzVTB3rxJ9LJO9b71Os.mp3"],
  ["Sky Scrapers","HoliznaCC0","Alternative R&B","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/JhXcLguUHstucNDm9lJZmK9WD9ZQpDHqI73fXLFr.mp3"],
  ["Moving Forward","HoliznaCC0","Neo Soul","https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/IdkCbTfdqqPvA5UK4myb5qLVuLFjX3JKUUuNxcZT.mp3"],
  ["Yesterday","Otis McDonald","Vocal R&B","https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-yesterday-dark.mp3"],
  ["Urban Lullaby","Jimmy Fontanez / Doug Maxwell","Vocal R&B","https://directory.audio/media/fc_local_media/audio_preview/jimmy-fontanez-doug-maxwell-urban-lullaby-calm.mp3"],
  ["Erykah","Otis McDonald","Neo Soul","https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-erykah-romantic.mp3"],
  ["La La La","Otis McDonald","Funk & Soul","https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-la-la-la-happy.mp3"]
];
const artistPreviews = {
  "The Weeknd":["Call Out My Name","Dark R&B","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/2f/3d/d12f3d43-a2e2-eba4-8db5-91f3f3c13f5a/mzaf_8470584399239689698.plus.aac.p.m4a"],
  "SZA":["Saturn","Alternative R&B","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/28/b3/7c28b3ed-9aa9-6454-92c6-e46d20849bed/mzaf_518591709818271733.plus.aac.p.m4a"],
  "Frank Ocean":["Thinkin Bout You","Art R&B","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/8a/2c/35/8a2c35f6-ac70-560c-0a1c-516e105c6af8/mzaf_13522699475931524613.plus.aac.p.m4a"],
  "Brent Faiyaz":["For Me (Remix)","Contemporary R&B","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/41/fd/5c41fd28-698b-62b7-f5c8-5ceae2cb876a/mzaf_6846461638623500511.plus.aac.p.m4a"],
  "Daniel Caesar":["Get You","Neo Soul","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/64/7e/a2647e53-f16c-ec35-0b41-cf6a65ab69a2/mzaf_7427365009000821098.plus.aac.p.m4a"],
  "GIVĒON":["TWENTIES","Soul Ballad","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/a3/62/6ea362bd-4c4a-96b3-912d-f0d577fa1742/mzaf_10389353249963078270.plus.aac.p.m4a"],
  "Jhené Aiko":["W.A.Y.S.","Dreamy R&B","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/ae/fb/02aefbde-ea52-cdd8-67ea-62b4f9a224a2/mzaf_3965706904787227094.plus.aac.p.m4a"],
  "Miguel":["Sure Thing","Psychedelic Soul","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/3a/9d/a83a9df0-e3fa-e3a3-0aa4-6c280d281120/mzaf_17362558332724177843.plus.aac.p.m4a"],
  "H.E.R.":["Damage","Modern Soul","https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/a3/ee/45a3ee17-4f32-ca68-b9a3-a5e498ab6615/mzaf_16597606463400574291.plus.aac.p.m4a"]
};
const audio = document.querySelector("audio");
const title = document.querySelector(".track-line strong");
const state = document.querySelector(".track-line span");
const progress = document.querySelector(".progress-track span");
const times = document.querySelectorAll(".time-row span");
const vinyl = document.querySelector(".vinyl-control");
const cards = [...document.querySelectorAll(".album-card")];
let currentIndex = 0;

const clock = (seconds) => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
function setTrack(track, index = -1) {
  currentIndex = index;
  audio.src = track[3];
  title.textContent = track[1] + " — " + track[0];
  audio.play().catch(() => {});
}
function toggle() { audio.paused ? audio.play().catch(() => {}) : audio.pause(); }
function step(amount) {
  const base = currentIndex < 0 ? 0 : currentIndex;
  const next = (base + amount + tracks.length) % tracks.length;
  setTrack(tracks[next], next);
}

document.querySelectorAll('.album-card button[aria-label^="播放 "]').forEach((button) => button.addEventListener("click", () => {
  const name = button.getAttribute("aria-label").slice(3);
  const index = tracks.findIndex((track) => track[0] === name);
  if (index >= 0) setTrack(tracks[index], index);
}));
document.querySelectorAll(".artist-cover-card").forEach((button) => button.addEventListener("click", () => {
  const name = button.querySelector("strong")?.textContent.trim();
  const preview = artistPreviews[name];
  if (preview) setTrack([preview[0], name, preview[1], preview[2]], -1);
}));
document.querySelectorAll(".chart-row,.mood-stack button").forEach((button, index) => button.addEventListener("click", () => setTrack(tracks[index % tracks.length], index % tracks.length)));
document.querySelectorAll(".category-tabs button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".category-tabs button").forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");
  const category = button.textContent.trim();
  cards.forEach((card) => { card.hidden = category !== "全部" && card.querySelector(".album-tag")?.textContent.trim() !== category; });
}));
vinyl?.addEventListener("click", toggle);
document.querySelector(".track-art")?.addEventListener("click", toggle);
document.querySelectorAll(".controls-row button").forEach((button) => {
  if (button.textContent.includes("Prev")) button.addEventListener("click", () => step(-1));
  if (button.textContent.includes("Next")) button.addEventListener("click", () => step(1));
  if (button.classList.contains("heart-button")) button.addEventListener("click", () => button.classList.toggle("is-liked"));
});
document.querySelector(".progress-track")?.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  if (audio.duration) audio.currentTime = (event.clientX - rect.left) / rect.width * audio.duration;
});
audio.addEventListener("play", () => { vinyl?.classList.add("is-playing"); state.textContent = "LIVE"; vinyl?.querySelector("small") && (vinyl.querySelector("small").textContent = "NOW"); });
audio.addEventListener("pause", () => { vinyl?.classList.remove("is-playing"); state.textContent = "READY"; vinyl?.querySelector("small") && (vinyl.querySelector("small").textContent = "PLAY"); });
audio.addEventListener("ended", () => step(1));
audio.addEventListener("timeupdate", () => {
  const duration = audio.duration || 30;
  progress.style.width = audio.currentTime / duration * 100 + "%";
  times[0].textContent = clock(audio.currentTime);
  times[1].textContent = "-" + clock(Math.max(0, duration - audio.currentTime));
});
const video = document.querySelector(".background-video");
if (video) { video.loop = true; video.play().catch(() => {}); }
const menu = document.querySelector(".menu-toggle");
if (menu) {
  const mobile = document.createElement("nav");
  mobile.className = "liquid-glass mobile-nav";
  mobile.innerHTML = document.querySelector(".desktop-nav")?.innerHTML || "";
  mobile.hidden = true;
  menu.closest("header")?.appendChild(mobile);
  menu.addEventListener("click", () => { mobile.hidden = !mobile.hidden; menu.setAttribute("aria-expanded", String(!mobile.hidden)); });
  mobile.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { mobile.hidden = true; }));
}
`;

let html = await response.text();
html = html
  .replaceAll(/<script[\s\S]*?<\/script>/g, "")
  .replaceAll(/<link(?=[^>]*(?:stylesheet|modulepreload))[^>]*>/g, "")
  .replace("</head>", `<title>dawn.CC.FM — R&amp;B Only</title><meta name="description" content="只播放 R&amp;B 的深夜音乐空间。"><style>${css}</style></head>`)
  .replace("</body>", `<script>${clientScript}</script></body>`);

await mkdir(output, { recursive: true });
await writeFile(path.join(output, "index.html"), html);
