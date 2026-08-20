"use client";

/* eslint-disable jsx-a11y/media-has-caption -- background video is muted and the music preview has no spoken dialogue */

import {
  BarChart3,
  Heart,
  Menu,
  Pause,
  ShoppingCart,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const BACKGROUND_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4";

const TRACK = {
  title: "Call Out My Name",
  artist: "The Weeknd",
  src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d1/2f/3d/d12f3d43-a2e2-eba4-8db5-91f3f3c13f5a/mzaf_8470584399239689698.plus.aac.p.m4a",
};

const navItems = ["Anthology", "Talents", "Sound diary", "Playback salon"];

type VideoWithFrameCallback = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: () => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

function BoomerangVideoBg() {
  const videoRef = useRef<VideoWithFrameCallback>(null);
  const outputRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<ImageBitmap[]>([]);
  const captureHandleRef = useRef<number | null>(null);
  const playbackHandleRef = useRef<number | null>(null);
  const [usingCanvas, setUsingCanvas] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const output = outputRef.current;
    if (!video || !output) return;

    let disposed = false;
    let captureBusy = false;
    let fallbackHandle = 0;
    const captureCanvas = document.createElement("canvas");
    const captureContext = captureCanvas.getContext("2d", { alpha: false });
    const outputContext = output.getContext("2d", { alpha: false });

    const configureCanvas = () => {
      if (!video.videoWidth || !video.videoHeight) return false;
      const width = Math.min(960, video.videoWidth);
      const height = Math.round((width / video.videoWidth) * video.videoHeight);
      captureCanvas.width = width;
      captureCanvas.height = height;
      output.width = width;
      output.height = height;
      return true;
    };

    const captureFrame = async () => {
      if (disposed || video.ended || video.paused || captureBusy || !captureContext) return;
      if (!captureCanvas.width && !configureCanvas()) return;
      captureBusy = true;
      try {
        captureContext.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
        framesRef.current.push(await createImageBitmap(captureCanvas));
      } catch {
        framesRef.current.forEach((frame) => frame.close());
        framesRef.current = [];
      } finally {
        captureBusy = false;
      }
    };

    const scheduleCapture = () => {
      if (disposed || video.ended) return;
      if (video.requestVideoFrameCallback) {
        captureHandleRef.current = video.requestVideoFrameCallback(async () => {
          await captureFrame();
          scheduleCapture();
        });
      } else {
        fallbackHandle = requestAnimationFrame(async () => {
          await captureFrame();
          scheduleCapture();
        });
      }
    };

    const startCapture = () => {
      configureCanvas();
      scheduleCapture();
    };

    const startBoomerang = () => {
      const frames = framesRef.current;
      if (!frames.length || !outputContext) {
        video.currentTime = 0;
        void video.play();
        return;
      }

      setUsingCanvas(true);
      let index = 0;
      let direction = 1;
      let previousTime = 0;
      const draw = (time: number) => {
        if (disposed) return;
        if (time - previousTime >= 1000 / 30) {
          outputContext.drawImage(frames[index], 0, 0, output.width, output.height);
          previousTime = time;
          index += direction;
          if (index >= frames.length - 1 || index <= 0) direction *= -1;
          index = Math.max(0, Math.min(frames.length - 1, index));
        }
        playbackHandleRef.current = requestAnimationFrame(draw);
      };
      playbackHandleRef.current = requestAnimationFrame(draw);
    };

    video.addEventListener("playing", startCapture, { once: true });
    video.addEventListener("ended", startBoomerang, { once: true });

    return () => {
      disposed = true;
      video.removeEventListener("playing", startCapture);
      video.removeEventListener("ended", startBoomerang);
      if (captureHandleRef.current !== null && video.cancelVideoFrameCallback) {
        video.cancelVideoFrameCallback(captureHandleRef.current);
      }
      cancelAnimationFrame(fallbackHandle);
      if (playbackHandleRef.current !== null) cancelAnimationFrame(playbackHandleRef.current);
      framesRef.current.forEach((frame) => frame.close());
      framesRef.current = [];
    };
  }, []);

  return (
    <div className="video-field" aria-hidden="true">
      <video
        ref={videoRef}
        className={usingCanvas ? "background-video is-hidden" : "background-video"}
        src={BACKGROUND_VIDEO}
        autoPlay
        muted
        playsInline
        crossOrigin="anonymous"
      />
      <canvas ref={outputRef} className={usingCanvas ? "background-canvas is-visible" : "background-canvas"} />
    </div>
  );
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /></span>;
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration || 30, audio.currentTime + seconds));
  };

  const formatTime = (seconds: number) => `0:${Math.floor(Number.isFinite(seconds) ? seconds : 0).toString().padStart(2, "0")}`;

  return (
    <main className="hero-shell">
      <BoomerangVideoBg />
      <div className="blue-wash" />
      <div className="grain" />

      <header className="site-header animate-fade-up delay-1">
        <a className="brand" href="#top" aria-label="dawn.CC.FM 首页"><BrandMark /><span>dawn.CC.FM</span></a>
        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="cart-button" type="button" onClick={() => setCartCount((count) => count + 1)}>
            <span className="cart-icon"><ShoppingCart size={14} strokeWidth={2} /></span>
            <span className="cart-label">Cart </span><span>({cartCount})</span>
          </button>
          <button className="liquid-glass menu-toggle" type="button" aria-label={menuOpen ? "关闭菜单" : "打开菜单"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="liquid-glass mobile-nav" aria-label="移动导航">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </nav>
        )}
      </header>

      <section className="hero-content" id="top">
        <div className="liquid-glass release-tag animate-fade-up delay-1">Session 04 · After midnight</div>
        <h1 className="animate-fade-up delay-2">records cut for the<br />calm listener.</h1>
        <p className="hero-copy animate-fade-up delay-3">Dark R&amp;B, neo soul, and late-night voices in one blue hour. Every session selected for slow listening.</p>
        <div className="hero-buttons animate-fade-up delay-4">
          <button className="primary-button" type="button" onClick={togglePlayback}>{playing ? "Pause the session" : "Browse the shelves"}</button>
          <button className="liquid-glass secondary-button" type="button" onClick={() => skip(10)}>Newest arrivals</button>
        </div>
      </section>

      <aside className="now-playing animate-fade-up delay-5" aria-label="正在播放">
        <div className="track-card">
          <button className="track-art" type="button" onClick={togglePlayback} aria-label={playing ? "暂停" : "播放"}>
            {playing ? <Pause size={18} fill="currentColor" /> : <BarChart3 size={20} strokeWidth={2.5} />}
          </button>
          <div className="track-data">
            <div className="track-line"><strong>{TRACK.artist} — {TRACK.title}</strong><span>{playing ? "LIVE" : "READY"}</span></div>
            <button className="progress-track" type="button" aria-label="跳转播放进度" onClick={(event) => {
              const audio = audioRef.current;
              if (!audio) return;
              const rect = event.currentTarget.getBoundingClientRect();
              audio.currentTime = ((event.clientX - rect.left) / rect.width) * (audio.duration || 30);
            }}><span style={{ width: `${progress}%` }} /></button>
            <div className="time-row"><span>{formatTime(currentTime)}</span><span>-{formatTime(Math.max(0, 30 - currentTime))}</span></div>
          </div>
        </div>
        <div className="controls-row">
          <button type="button" onClick={() => skip(-10)}><SkipBack size={15} /> Prev</button>
          <button className={liked ? "heart-button is-liked" : "heart-button"} type="button" aria-label={liked ? "取消收藏" : "收藏歌曲"} onClick={() => setLiked((value) => !value)}><Heart size={16} fill={liked ? "currentColor" : "none"} /></button>
          <button type="button" onClick={() => skip(10)}>Next <SkipForward size={15} /></button>
        </div>
      </aside>

      <audio
        ref={audioRef}
        src={TRACK.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setCurrentTime(audio.currentTime);
          setProgress((audio.currentTime / (audio.duration || 30)) * 100);
        }}
      />
      <div className="edition-note animate-fade-up delay-5">R&amp;B ONLY · EST. 2026</div>
    </main>
  );
}
