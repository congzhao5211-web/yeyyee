"use client";

/* eslint-disable jsx-a11y/media-has-caption -- decorative video and music-only previews */

import { BarChart3, Heart, Menu, Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const BACKGROUND_VIDEO = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4";

type Track = { title: string; artist: string; tag: string; duration: string; src: string; tone: string };
type Artist = { name: string; lane: string; accent: string; title: string; src: string; artwork: string };

const tracks: Track[] = [
  { title: "Busking In the SunLight", artist: "HoliznaCC0", tag: "Neo Soul", duration: "4:22", tone: "tone-ruby", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/kdmUgfaajJ783BvFpHmMWgdLMzVmuxhF1PFDFMCl.mp3" },
  { title: "Bus Stop", artist: "HoliznaCC0", tag: "Lo-fi Soul", duration: "3:16", tone: "tone-cobalt", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/y2M3WImUyeD2ygRaNa9IsvcwjzlDPpO57bh90dmP.mp3" },
  { title: "Busted AC Unit", artist: "HoliznaCC0", tag: "Lo-fi Soul", duration: "2:31", tone: "tone-moss", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/4BMpQmAdFMCQnZ1fyqZc0ZluDgJ3K59vCQjyJqWX.mp3" },
  { title: "Nowhere To Be, Nothing To Do", artist: "HoliznaCC0", tag: "Alternative R&B", duration: "3:37", tone: "tone-honey", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/pjBLQLijlgMFGoDGgJKzmZpj93aBbmPXv8QZPYqm.mp3" },
  { title: "Day Trips", artist: "HoliznaCC0", tag: "Slow Jam", duration: "3:03", tone: "tone-lilac", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/8mlLtuhQCO7ohFxygnQb39fJBNNxM2iTjr6Bdrff.mp3" },
  { title: "Studio Apartment", artist: "HoliznaCC0", tag: "Lo-fi Soul", duration: "3:17", tone: "tone-sunset", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/u8bPQtcGMxlELVdu3Z44EBzVTB3rxJ9LJO9b71Os.mp3" },
  { title: "Sky Scrapers", artist: "HoliznaCC0", tag: "Alternative R&B", duration: "2:18", tone: "tone-night", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/JhXcLguUHstucNDm9lJZmK9WD9ZQpDHqI73fXLFr.mp3" },
  { title: "Moving Forward", artist: "HoliznaCC0", tag: "Neo Soul", duration: "2:08", tone: "tone-cream", src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/IdkCbTfdqqPvA5UK4myb5qLVuLFjX3JKUUuNxcZT.mp3" },
  { title: "Yesterday", artist: "Otis McDonald", tag: "Vocal R&B", duration: "2:50", tone: "tone-ruby", src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-yesterday-dark.mp3" },
  { title: "Urban Lullaby", artist: "Jimmy Fontanez / Doug Maxwell", tag: "Vocal R&B", duration: "1:31", tone: "tone-cobalt", src: "https://directory.audio/media/fc_local_media/audio_preview/jimmy-fontanez-doug-maxwell-urban-lullaby-calm.mp3" },
  { title: "Erykah", artist: "Otis McDonald", tag: "Neo Soul", duration: "3:04", tone: "tone-moss", src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-erykah-romantic.mp3" },
  { title: "La La La", artist: "Otis McDonald", tag: "Funk & Soul", duration: "2:24", tone: "tone-honey", src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-la-la-la-happy.mp3" },
];

const artists: Artist[] = [
  { name: "The Weeknd", lane: "Dark R&B", accent: "#55b9ff", title: "Call Out My Name", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/2f/3d/d12f3d43-a2e2-eba4-8db5-91f3f3c13f5a/mzaf_8470584399239689698.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2a/aa/b4/2aaab42a-a4cb-a600-4a25-d78961495960/18UMGIM17204.rgb.jpg/600x600bb.jpg" },
  { name: "SZA", lane: "Alternative R&B", accent: "#88d7c4", title: "Saturn", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7c/28/b3/7c28b3ed-9aa9-6454-92c6-e46d20849bed/mzaf_518591709818271733.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/0f/90/a8/0f90a856-0447-d846-fa7b-b9c937e72310/196871881180.jpg/600x600bb.jpg" },
  { name: "Frank Ocean", lane: "Art R&B", accent: "#f0a05c", title: "Thinkin Bout You", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview126/v4/8a/2c/35/8a2c35f6-ac70-560c-0a1c-516e105c6af8/mzaf_13522699475931524613.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/04/f8/63/04f863fc-2852-604f-c910-a97ac069506b/12UMGIM40339.rgb.jpg/600x600bb.jpg" },
  { name: "Brent Faiyaz", lane: "Contemporary R&B", accent: "#d58b96", title: "For Me (Remix)", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/41/fd/5c41fd28-698b-62b7-f5c8-5ceae2cb876a/mzaf_6846461638623500511.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ed/2a/8b/ed2a8b17-b457-3c52-79c8-0ce7cc212619/797885498182_cover.jpg/600x600bb.jpg" },
  { name: "Daniel Caesar", lane: "Neo Soul", accent: "#d6bd78", title: "Get You", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a2/64/7e/a2647e53-f16c-ec35-0b41-cf6a65ab69a2/mzaf_7427365009000821098.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b6/cd/1a/b6cd1a5b-83af-a1e2-0ad7-ea530fcf2522/859722261219.jpg/600x600bb.jpg" },
  { name: "GIVĒON", lane: "Soul Ballad", accent: "#a1a9e4", title: "TWENTIES", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6e/a3/62/6ea362bd-4c4a-96b3-912d-f0d577fa1742/mzaf_10389353249963078270.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/38/92/86389240-2b30-e67d-2993-b495672f51ae/196872836417.jpg/600x600bb.jpg" },
  { name: "Jhené Aiko", lane: "Dreamy R&B", accent: "#d6a9df", title: "W.A.Y.S.", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/02/ae/fb/02aefbde-ea52-cdd8-67ea-62b4f9a224a2/mzaf_3965706904787227094.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/44/65/fa/4465fac3-eb41-1452-b3fa-9639c8e2211e/14UMGIM33693.rgb.jpg/600x600bb.jpg" },
  { name: "Miguel", lane: "Psychedelic Soul", accent: "#ed846a", title: "Sure Thing", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a8/3a/9d/a83a9df0-e3fa-e3a3-0aa4-6c280d281120/mzaf_17362558332724177843.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music/bf/86/ba/mzi.rpgkclds.jpg/600x600bb.jpg" },
  { name: "H.E.R.", lane: "Modern Soul", accent: "#7ec5a1", title: "Damage", src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/45/a3/ee/45a3ee17-4f32-ca68-b9a3-a5e498ab6615/mzaf_16597606463400574291.plus.aac.p.m4a", artwork: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/94/1b/39/941b39bf-e997-4a29-ffb7-196d46d7e7a9/886448213802.jpg/600x600bb.jpg" },
];

const navItems = [
  { label: "发现 R&B", href: "#top" },
  { label: "歌曲分类", href: "#songs" },
  { label: "精选歌手", href: "#artists" },
  { label: "情绪电台", href: "#moods" },
  { label: "本周热榜", href: "#chart" },
];
const categories = ["全部", "Vocal R&B", "Neo Soul", "Alternative R&B", "Lo-fi Soul", "Funk & Soul", "Slow Jam"];

type VideoWithFrameCallback = HTMLVideoElement & { requestVideoFrameCallback?: (callback: () => void) => number; cancelVideoFrameCallback?: (handle: number) => void };

function BoomerangVideoBg() {
  const videoRef = useRef<VideoWithFrameCallback>(null);
  const outputRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<ImageBitmap[]>([]);
  const [usingCanvas, setUsingCanvas] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const output = outputRef.current;
    if (!video || !output) return;
    let disposed = false;
    let capturing = false;
    let captureHandle = 0;
    let playbackHandle = 0;
    const capture = document.createElement("canvas");
    const captureContext = capture.getContext("2d", { alpha: false });
    const outputContext = output.getContext("2d", { alpha: false });

    const size = () => {
      if (!video.videoWidth) return false;
      capture.width = Math.min(960, video.videoWidth);
      capture.height = Math.round(capture.width / video.videoWidth * video.videoHeight);
      output.width = capture.width;
      output.height = capture.height;
      return true;
    };
    const record = async () => {
      if (disposed || video.ended || video.paused || capturing || !captureContext) return;
      if (!capture.width && !size()) return;
      capturing = true;
      try { captureContext.drawImage(video, 0, 0, capture.width, capture.height); framesRef.current.push(await createImageBitmap(capture)); }
      catch { video.loop = true; framesRef.current.forEach((frame) => frame.close()); framesRef.current = []; }
      finally { capturing = false; }
    };
    const schedule = () => {
      if (disposed || video.ended) return;
      if (video.requestVideoFrameCallback) captureHandle = video.requestVideoFrameCallback(async () => { await record(); schedule(); });
      else captureHandle = requestAnimationFrame(async () => { await record(); schedule(); });
    };
    const start = () => { size(); schedule(); };
    const boomerang = () => {
      if (!framesRef.current.length || !outputContext) { video.loop = true; video.currentTime = 0; void video.play(); return; }
      setUsingCanvas(true);
      let index = 0, direction = 1, previous = 0;
      const draw = (time: number) => {
        if (disposed) return;
        if (time - previous >= 1000 / 30) {
          outputContext.drawImage(framesRef.current[index], 0, 0, output.width, output.height);
          index += direction;
          if (index >= framesRef.current.length - 1 || index <= 0) direction *= -1;
          index = Math.max(0, Math.min(framesRef.current.length - 1, index));
          previous = time;
        }
        playbackHandle = requestAnimationFrame(draw);
      };
      playbackHandle = requestAnimationFrame(draw);
    };
    video.addEventListener("playing", start, { once: true });
    video.addEventListener("ended", boomerang, { once: true });
    return () => {
      disposed = true;
      if (video.cancelVideoFrameCallback) video.cancelVideoFrameCallback(captureHandle); else cancelAnimationFrame(captureHandle);
      cancelAnimationFrame(playbackHandle);
      framesRef.current.forEach((frame) => frame.close());
    };
  }, []);

  return <div className="video-field" aria-hidden="true"><video ref={videoRef} className={usingCanvas ? "background-video is-hidden" : "background-video"} src={BACKGROUND_VIDEO} autoPlay muted playsInline crossOrigin="anonymous" /><canvas ref={outputRef} className={usingCanvas ? "background-canvas is-visible" : "background-canvas"} /></div>;
}

function BrandMark() { return <span className="brand-mark" aria-hidden="true"><span /></span>; }

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoplayRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [currentTrack, setCurrentTrack] = useState<Track>(tracks[0]);
  const [category, setCategory] = useState("全部");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    setCurrentTime(0);
    setProgress(0);
    setDuration(30);
    if (autoplayRef.current) void audio.play().catch(() => setPlaying(false));
  }, [currentTrack]);

  const playTrack = (track: Track) => {
    if (track.src === currentTrack.src) { void togglePlayback(); return; }
    autoplayRef.current = true;
    setCurrentTrack(track);
  };
  const playArtist = (artist: Artist) => playTrack({ title: artist.title, artist: artist.name, tag: artist.lane, duration: "0:30", tone: "tone-artist", src: artist.src });
  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) await audio.play().catch(() => setPlaying(false)); else audio.pause();
  };
  const stepTrack = (direction: number) => {
    const index = tracks.findIndex((track) => track.src === currentTrack.src);
    playTrack(tracks[(Math.max(0, index) + direction + tracks.length) % tracks.length]);
  };
  const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
  const filteredTracks = category === "全部" ? tracks : tracks.filter((track) => track.tag === category);

  return (
    <main className="site-page">
      <section className="hero-shell" id="top">
        <BoomerangVideoBg /><div className="blue-wash" /><div className="grain" />
        <header className="site-header animate-fade-up delay-1">
          <a className="brand" href="#top" aria-label="dawn.CC.FM 首页"><BrandMark /><span>dawn.CC.FM</span></a>
          <nav className="desktop-nav" aria-label="主导航">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <div className="header-actions">
            <button className={playing ? "vinyl-control is-playing" : "vinyl-control"} type="button" aria-label={playing ? "暂停当前唱片" : "播放当前唱片"} onClick={togglePlayback}><span className="vinyl-groove"><i /></span><small>{playing ? "NOW" : "PLAY"}</small></button>
            <button className="liquid-glass menu-toggle" type="button" aria-label={menuOpen ? "关闭菜单" : "打开菜单"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
          {menuOpen && <nav className="liquid-glass mobile-nav" aria-label="移动导航">{navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}
        </header>

        <div className="hero-content">
          <div className="liquid-glass release-tag animate-fade-up delay-1">Session 04 · After midnight</div>
          <h1 className="animate-fade-up delay-2">records made for<br />R&amp;B listeners.</h1>
          <p className="hero-copy animate-fade-up delay-3">Dark R&amp;B, neo soul, and late-night voices, selected for listeners who stay with the song after midnight.</p>
          <div className="hero-buttons animate-fade-up delay-4"><a className="primary-button" href="#songs">Browse the shelves</a><a className="liquid-glass secondary-button" href="#artists">Selected singers</a></div>
        </div>
        <div className="edition-note animate-fade-up delay-5">R&amp;B ONLY · EST. 2026</div>
      </section>

      <div className="catalog-shell">
        <section className="content-section" id="songs">
          <div className="section-heading"><div><p>TONIGHT&apos;S SELECTION</p><h2>歌曲分类</h2></div><span>12 tracks · open audio</span></div>
          <div className="category-tabs" aria-label="筛选 R&B 类型">{categories.map((item) => <button key={item} className={category === item ? "is-active" : ""} type="button" onClick={() => setCategory(item)}>{item}</button>)}</div>
          <div className="album-grid">{filteredTracks.map((track, index) => <article className="album-card" key={track.title}><button className={`album-cover ${track.tone}`} type="button" aria-label={`播放 ${track.title}`} onClick={() => playTrack(track)}><span className="album-index">{String(index + 1).padStart(2, "0")}</span><span className="album-tag">{track.tag}</span><strong>{track.title}</strong><span className="album-play"><Play size={17} fill="currentColor" /></span></button><div><h3>{track.title}</h3><p>{track.artist} · {track.duration}</p></div></article>)}</div>
        </section>

        <section className="content-section artist-section" id="artists">
          <div className="section-heading light"><div><p>30-SECOND LISTENING ROOM</p><h2>精选欧美歌手</h2></div><span>9 singers · direct preview</span></div>
          <div className="artist-cover-grid">{artists.map((artist, index) => <button key={artist.name} className="artist-cover-card" type="button" style={{ backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(5,12,17,.88)), url("${artist.artwork}")`, borderColor: artist.accent }} onClick={() => playArtist(artist)}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{artist.lane}</small><strong>{artist.name}</strong><em><Play size={12} fill="currentColor" /> {artist.title}</em></div></button>)}</div>
        </section>

        <section className="two-column-section">
          <div className="chart-block" id="chart"><div className="section-heading compact"><div><p>DAWN TOP 5</p><h2>本周热榜</h2></div></div>{tracks.slice(0, 5).map((track, index) => <button className="chart-row" key={track.title} type="button" onClick={() => playTrack(track)}><span>{String(index + 1).padStart(2, "0")}</span><i className={track.tone} /><strong>{track.title}<small>{track.artist}</small></strong><em>{track.tag}</em><b>{track.duration}</b></button>)}</div>
          <div className="mood-block" id="moods"><div className="section-heading compact light"><div><p>FIND YOUR FREQUENCY</p><h2>情绪电台</h2></div></div><div className="mood-stack"><button type="button" onClick={() => playTrack(tracks[4])}><span>01</span><strong>深夜独处</strong><small>slow / intimate</small></button><button type="button" onClick={() => playTrack(tracks[8])}><span>02</span><strong>雨天通勤</strong><small>warm / hazy</small></button><button type="button" onClick={() => playTrack(tracks[11])}><span>03</span><strong>周末微醺</strong><small>groovy / soft</small></button></div></div>
        </section>
      </div>

      <aside className="now-playing animate-fade-up delay-5" aria-label="正在播放">
        <div className="track-card"><button className="track-art" type="button" onClick={togglePlayback} aria-label={playing ? "暂停" : "播放"}>{playing ? <Pause size={18} fill="currentColor" /> : <BarChart3 size={20} strokeWidth={2.5} />}</button><div className="track-data"><div className="track-line"><strong>{currentTrack.artist} — {currentTrack.title}</strong><span>{playing ? "LIVE" : "READY"}</span></div><button className="progress-track" type="button" aria-label="跳转播放进度" onClick={(event) => { const audio = audioRef.current; if (!audio) return; const rect = event.currentTarget.getBoundingClientRect(); audio.currentTime = (event.clientX - rect.left) / rect.width * (audio.duration || 30); }}><span style={{ width: `${progress}%` }} /></button><div className="time-row"><span>{formatTime(currentTime)}</span><span>-{formatTime(Math.max(0, duration - currentTime))}</span></div></div></div>
        <div className="controls-row"><button type="button" onClick={() => stepTrack(-1)}><SkipBack size={15} /> Prev</button><button className={liked ? "heart-button is-liked" : "heart-button"} type="button" aria-label={liked ? "取消收藏" : "收藏歌曲"} onClick={() => setLiked((value) => !value)}><Heart size={16} fill={liked ? "currentColor" : "none"} /></button><button type="button" onClick={() => stepTrack(1)}>Next <SkipForward size={15} /></button></div>
      </aside>

      <audio ref={audioRef} src={currentTrack.src} preload="metadata" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 30)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => stepTrack(1)} onTimeUpdate={(event) => { const audio = event.currentTarget; setCurrentTime(audio.currentTime); setProgress(audio.currentTime / (audio.duration || 30) * 100); }} />
    </main>
  );
}
