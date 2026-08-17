"use client";

import { useDeferredValue, useEffect, useRef, useState } from "react";

type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  tag: string;
  cover: string;
  year: string;
  src: string;
  vocal: "人声" | "人声采样" | "器乐";
};

type Panel = "chart" | "article" | "queue" | "profile" | "nav" | null;

const tracks: Track[] = [
  {
    id: "busking-in-the-sunlight",
    title: "Busking In the SunLight",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "4:22",
    tag: "Neo Soul",
    cover: "cover-ruby",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/kdmUgfaajJ783BvFpHmMWgdLMzVmuxhF1PFDFMCl.mp3",
    vocal: "器乐",
  },
  {
    id: "bus-stop",
    title: "Bus Stop",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "3:16",
    tag: "Lo-fi Soul",
    cover: "cover-cobalt",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/y2M3WImUyeD2ygRaNa9IsvcwjzlDPpO57bh90dmP.mp3",
    vocal: "器乐",
  },
  {
    id: "busted-ac-unit",
    title: "Busted AC Unit",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "2:31",
    tag: "Lo-fi Soul",
    cover: "cover-moss",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/4BMpQmAdFMCQnZ1fyqZc0ZluDgJ3K59vCQjyJqWX.mp3",
    vocal: "器乐",
  },
  {
    id: "nowhere-to-be",
    title: "Nowhere To Be, Nothing To Do",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "3:37",
    tag: "Alternative R&B",
    cover: "cover-honey",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/pjBLQLijlgMFGoDGgJKzmZpj93aBbmPXv8QZPYqm.mp3",
    vocal: "器乐",
  },
  {
    id: "day-trips",
    title: "Day Trips",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "3:03",
    tag: "Slow Jam",
    cover: "cover-lilac",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/8mlLtuhQCO7ohFxygnQb39fJBNNxM2iTjr6Bdrff.mp3",
    vocal: "器乐",
  },
  {
    id: "studio-apartment",
    title: "Studio Apartment",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "3:17",
    tag: "Lo-fi Soul",
    cover: "cover-sunset",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/u8bPQtcGMxlELVdu3Z44EBzVTB3rxJ9LJO9b71Os.mp3",
    vocal: "器乐",
  },
  {
    id: "sky-scrapers",
    title: "Sky Scrapers",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "2:18",
    tag: "Alternative R&B",
    cover: "cover-night",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/JhXcLguUHstucNDm9lJZmK9WD9ZQpDHqI73fXLFr.mp3",
    vocal: "器乐",
  },
  {
    id: "moving-forward",
    title: "Moving Forward",
    artist: "HoliznaCC0",
    album: "City Slacker",
    duration: "2:08",
    tag: "Neo Soul",
    cover: "cover-cream",
    year: "2022",
    src: "https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/IdkCbTfdqqPvA5UK4myb5qLVuLFjX3JKUUuNxcZT.mp3",
    vocal: "器乐",
  },
  {
    id: "yesterday-otis-mcdonald",
    title: "Yesterday",
    artist: "Otis McDonald",
    album: "YouTube Audio Library",
    duration: "2:50",
    tag: "Vocal R&B",
    cover: "cover-ruby",
    year: "2020",
    src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-yesterday-dark.mp3",
    vocal: "人声",
  },
  {
    id: "urban-lullaby",
    title: "Urban Lullaby",
    artist: "Jimmy Fontanez / Doug Maxwell",
    album: "YouTube Audio Library",
    duration: "1:31",
    tag: "Vocal R&B",
    cover: "cover-cobalt",
    year: "2020",
    src: "https://directory.audio/media/fc_local_media/audio_preview/jimmy-fontanez-doug-maxwell-urban-lullaby-calm.mp3",
    vocal: "人声采样",
  },
  {
    id: "erykah-otis-mcdonald",
    title: "Erykah",
    artist: "Otis McDonald",
    album: "YouTube Audio Library",
    duration: "3:04",
    tag: "Neo Soul",
    cover: "cover-moss",
    year: "2020",
    src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-erykah-romantic.mp3",
    vocal: "人声采样",
  },
  {
    id: "la-la-la-otis-mcdonald",
    title: "La La La",
    artist: "Otis McDonald",
    album: "YouTube Audio Library",
    duration: "2:24",
    tag: "Funk & Soul",
    cover: "cover-honey",
    year: "2020",
    src: "https://directory.audio/media/fc_local_media/audio_preview/otis-mcdonald-la-la-la-happy.mp3",
    vocal: "人声",
  },
];

const categories = ["全部", "Vocal R&B", "Neo Soul", "Alternative R&B", "Lo-fi Soul", "Funk & Soul", "Slow Jam"];

const moods = [
  { name: "深夜独处", note: "slow / intimate", tone: "mood-wine", count: "28 tracks" },
  { name: "雨天通勤", note: "warm / hazy", tone: "mood-blue", count: "19 tracks" },
  { name: "周末微醺", note: "groovy / soft", tone: "mood-amber", count: "32 tracks" },
];

const officialArtists = [
  { name: "The Weeknd", id: "1Xyo4u8uXC1ZmMpatF05PJ", lane: "Dark R&B", tracks: ["Starboy", "Blinding Lights", "Die For You"], accent: "#55b9ff" },
  { name: "SZA", id: "7tYKF4w9nC0nq9CsPZTHyP", lane: "Alternative R&B", tracks: ["Snooze", "Kill Bill", "Good Days"], accent: "#88d7c4" },
  { name: "Frank Ocean", id: "2h93pZq0e7k5yf4dywlkpM", lane: "Art R&B", tracks: ["Pink + White", "Nights", "Ivy"], accent: "#f0a05c" },
  { name: "Brent Faiyaz", id: "3tlXnStJ1fFhdScmQeLpuG", lane: "Contemporary R&B", tracks: ["ALL MINE", "Clouded", "Trust"], accent: "#d58b96" },
  { name: "Daniel Caesar", id: "20wkVLutqVOYrc0kxFs7rA", lane: "Neo Soul", tracks: ["Best Part", "Get You", "Always"], accent: "#d6bd78" },
  { name: "GIVĒON", id: "4fxd5Ee7UefO4CUXgwJ7IP", lane: "Soul Ballad", tracks: ["Heartbreak Anniversary", "Like I Want You", "For Tonight"], accent: "#a1a9e4" },
  { name: "Jhené Aiko", id: "5ZS223C6JyBfXasXxrRqOk", lane: "Dreamy R&B", tracks: ["Sativa", "The Worst", "While We're Young"], accent: "#d6a9df" },
  { name: "Miguel", id: "360IAlyVv4PCEVjgyMZrxK", lane: "Psychedelic Soul", tracks: ["Sure Thing", "Adorn", "Sky Walker"], accent: "#ed846a" },
  { name: "H.E.R.", id: "3Y7RZ31TRPVadSFVy1o8os", lane: "Modern Soul", tracks: ["Focus", "Damage", "Every Kind Of Way"], accent: "#7ec5a1" },
];

const pageDestinations = [
  { id: "discover", title: "发现 R&B", note: "首页精选与全部歌曲", keywords: "首页 发现 推荐 r&b" },
  { id: "picks", title: "今晚听什么", note: "按流派浏览本地曲库", keywords: "歌曲 曲库 vocal neo soul alternative lo-fi funk slow jam" },
  { id: "artists", title: "正版 R&B 歌手曲库", note: "9 位歌手 · 官方热门歌曲", keywords: "the weeknd sza frank ocean brent faiyaz daniel caesar giveon jhene aiko miguel her starboy snooze nights best part spotify" },
  { id: "chart", title: "本周热榜", note: "dawn.CC.FM Top 5", keywords: "热榜 排行 top chart" },
  { id: "moods", title: "情绪电台", note: "深夜、雨天与周末歌单", keywords: "心情 情绪 电台 深夜 雨天 周末" },
  { id: "favorites", title: "我的收藏", note: "查看收藏歌曲", keywords: "收藏 喜欢 favorite" },
  { id: "recent", title: "最近播放", note: "查看收听记录", keywords: "最近 历史 播放记录" },
];

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [category, setCategory] = useState("全部");
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(68);
  const [isLooping, setIsLooping] = useState(false);
  const [liked, setLiked] = useState<Set<string>>(new Set(["bus-stop", "busted-ac-unit"]));
  const [recent, setRecent] = useState<string[]>([]);
  const [activeNav, setActiveNav] = useState("discover");
  const [panel, setPanel] = useState<Panel>(null);
  const [genresOpen, setGenresOpen] = useState(true);
  const [artistsOpen, setArtistsOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [officialArtistId, setOfficialArtistId] = useState(officialArtists[0].id);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") setPanel(null);
    }

    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, []);

  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const filteredTracks = tracks.filter((track) => {
    const inCategory = category === "全部" || track.tag === category;
    const searchable = `${track.title} ${track.artist} ${track.album} ${track.tag}`.toLowerCase();
    return inCategory && searchable.includes(normalizedQuery);
  });
  const favoriteTracks = tracks.filter((track) => liked.has(track.id));
  const recentTracks = recent.map((id) => tracks.find((track) => track.id === id)).filter((track): track is Track => Boolean(track));
  const searchTrackResults = normalizedQuery ? tracks.filter((track) => `${track.title} ${track.artist} ${track.album} ${track.tag} ${track.vocal}`.toLowerCase().includes(normalizedQuery)).slice(0, 5) : [];
  const searchPageResults = normalizedQuery ? pageDestinations.filter((item) => `${item.title} ${item.note} ${item.keywords}`.toLowerCase().includes(normalizedQuery)).slice(0, 4) : pageDestinations.slice(1, 4);
  const activeOfficialArtist = officialArtists.find((artist) => artist.id === officialArtistId) ?? officialArtists[0];
  const panelTitle = panel ? {
    chart: "完整榜单",
    article: "DAWN NOTES",
    queue: "播放队列",
    profile: "个人资料",
    nav: "站内导航",
  }[panel] : "";

  function playTrack(track: Track) {
    const audio = audioRef.current;
    setCurrentTrack(track);
    setProgress(0);
    setCurrentTime(0);
    setRecent((current) => [track.id, ...current.filter((id) => id !== track.id)].slice(0, 6));

    if (!audio) return;
    const nextSource = new URL(track.src, window.location.href).href;
    if (audio.src !== nextSource) {
      audio.src = nextSource;
      audio.load();
    }
    void audio.play().catch(() => setIsPlaying(false));
  }

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }

  function seekTo(value: number) {
    const audio = audioRef.current;
    setProgress(value);
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = (value / 100) * audio.duration;
      setCurrentTime(audio.currentTime);
    }
  }

  function formatTime(seconds: number) {
    if (!Number.isFinite(seconds)) return "0:00";
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  }

  function toggleLike(id: string) {
    setLiked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectNav(id: string) {
    setActiveNav(id);
    setPanel(null);
  }

  function selectCategory(item: string) {
    setCategory(item);
    setActiveNav("discover");
    setPanel(null);
    window.setTimeout(() => document.querySelector("#picks")?.scrollIntoView({ behavior: "smooth" }), 0);
  }

  function selectOfficialArtist(id: string) {
    setOfficialArtistId(id);
    setActiveNav("artists");
    setPanel(null);
    window.setTimeout(() => document.querySelector("#artists")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  function goToPageResult(id: string) {
    setSearchOpen(false);
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openFirstSearchResult() {
    if (searchTrackResults[0]) {
      playTrack(searchTrackResults[0]);
      setSearchOpen(false);
      return;
    }
    if (searchPageResults[0]) goToPageResult(searchPageResults[0].id);
  }

  return (
    <div className="site-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="dawn.CC.FM 首页">
          <span className="brand-disc"><span /></span>
          <span>dawn<span className="brand-dot">.</span>CC<span className="brand-dot">.</span>FM</span>
        </a>

        <nav className="side-nav" aria-label="主要导航">
          <p className="nav-label">探索</p>
          <div className="discover-nav-row">
            <a className={activeNav === "discover" ? "nav-link active" : "nav-link"} href="#discover" onClick={() => { selectNav("discover"); setCategory("全部"); }}><span>01</span>发现 R&B</a>
            <button className="genre-toggle" type="button" aria-expanded={genresOpen} aria-controls="genre-navigation" aria-label={genresOpen ? "收起 R&B 分类" : "展开 R&B 分类"} onClick={() => setGenresOpen((value) => !value)}>
              <span aria-hidden="true">⌄</span>
            </button>
          </div>
          <div className={genresOpen ? "genre-nav open" : "genre-nav"} id="genre-navigation" aria-label="R&B 类型" aria-hidden={!genresOpen}>
            {genresOpen && categories.slice(1).map((item) => (
                <button className={category === item ? "active" : ""} type="button" key={item} onClick={() => selectCategory(item)}>
                  <span>{item}</span><small>{tracks.filter((track) => track.tag === item).length}</small>
                </button>
              ))}
          </div>
          <a className={activeNav === "moods" ? "nav-link active" : "nav-link"} href="#moods" onClick={() => selectNav("moods")}><span>02</span>情绪电台</a>
          <a className={activeNav === "chart" ? "nav-link active" : "nav-link"} href="#chart" onClick={() => selectNav("chart")}><span>03</span>本周热榜</a>
          <p className="nav-label artist-label">精选歌手</p>
          <div className="artist-nav-row">
            <a className={activeNav === "artists" ? "nav-link active" : "nav-link"} href="#artists" onClick={() => selectNav("artists")}><span>A</span>欧美 R&B</a>
            <button className="genre-toggle artist-toggle" type="button" aria-expanded={artistsOpen} aria-controls="artist-navigation" aria-label={artistsOpen ? "收起精选歌手" : "展开精选歌手"} onClick={() => setArtistsOpen((value) => !value)}>
              <span aria-hidden="true">⌄</span>
            </button>
          </div>
          <div className={artistsOpen ? "featured-artist-nav open" : "featured-artist-nav"} id="artist-navigation" aria-label="精选歌手" aria-hidden={!artistsOpen}>
            {artistsOpen && officialArtists.map((artist, index) => (
              <button className={artist.id === activeOfficialArtist.id ? "active" : ""} type="button" key={artist.id} data-artist-id={artist.id} onClick={() => selectOfficialArtist(artist.id)}>
                <span>{artist.name}</span><small>{String(index + 1).padStart(2, "0")}</small>
              </button>
            ))}
          </div>
          <p className="nav-label library-label">我的音乐</p>
          <a className={activeNav === "favorites" ? "nav-link active" : "nav-link"} href="#favorites" onClick={() => selectNav("favorites")}><span>04</span>我的收藏</a>
          <a className={activeNav === "recent" ? "nav-link active" : "nav-link"} href="#recent" onClick={() => selectNav("recent")}><span>05</span>最近播放</a>
        </nav>

        <div className="sidebar-station">
          <span className="live-dot" /> LIVE SESSION
          <strong>Sunday Slow Jam</strong>
          <p>每周日 22:30</p>
          <button type="button" onClick={() => playTrack(tracks[4])}>进入电台</button>
        </div>

        <p className="sidebar-foot">R&B ONLY<br />EST. 2026<br /><a href="https://github.com/operator-name/youtube-audio-library-download-all" target="_blank" rel="noreferrer">OPEN AUDIO SOURCES ↗</a></p>
      </aside>

      <main className="main" id="top">
        <header className="topbar">
          <div className="mobile-nav-wrap">
            <a className="mobile-brand" href="#top">dawn<span>.</span>CC<span>.</span>FM</a>
            <button className="mobile-menu-button" type="button" aria-label="打开导航" onClick={() => setPanel("nav")}>☰</button>
          </div>
          <div className="search-wrap" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSearchOpen(false); }}>
            <div className="search-box">
              <button className="search-trigger" type="button" aria-label="打开搜索" onClick={() => { setSearchOpen(true); searchRef.current?.focus(); }}>⌕</button>
              <input
                ref={searchRef}
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") openFirstSearchResult();
                  if (event.key === "Escape") { setSearchOpen(false); event.currentTarget.blur(); }
                }}
                placeholder="搜索歌曲、歌手或页面"
                aria-label="搜索歌曲、歌手或页面"
                role="combobox"
                aria-expanded={searchOpen}
                aria-controls="site-search-results"
              />
              {query ? <button className="search-clear" type="button" aria-label="清空搜索" onClick={() => { setQuery(""); searchRef.current?.focus(); }}>×</button> : <kbd>⌘ K</kbd>}
            </div>
            {searchOpen && (
              <div className="search-results" id="site-search-results" role="listbox" aria-label="页面搜索结果">
                {!normalizedQuery && <p className="search-results-label">快速前往</p>}
                {searchTrackResults.length > 0 && <p className="search-results-label">歌曲</p>}
                {searchTrackResults.map((track) => (
                  <button className="search-result" type="button" role="option" aria-selected="false" key={track.id} onClick={() => { playTrack(track); setSearchOpen(false); }}>
                    <span className={`search-result-cover ${track.cover}`} />
                    <span><strong>{track.title}</strong><small>{track.artist} · {track.tag}</small></span>
                    <i>播放</i>
                  </button>
                ))}
                {searchPageResults.length > 0 && <p className="search-results-label">页面</p>}
                {searchPageResults.map((item) => (
                  <button className="search-result page-result" type="button" role="option" aria-selected="false" key={item.id} onClick={() => goToPageResult(item.id)}>
                    <span className="search-result-icon">↳</span>
                    <span><strong>{item.title}</strong><small>{item.note}</small></span>
                    <i>前往</i>
                  </button>
                ))}
                {normalizedQuery && !searchTrackResults.length && !searchPageResults.length && <p className="search-empty">没有找到相关歌曲或页面，试试“Neo Soul”或“The Weeknd”。</p>}
              </div>
            )}
          </div>
          <button className="profile" type="button" onClick={() => setPanel("profile")} aria-label="打开个人资料">
            <span className="profile-avatar">Z</span>
            <span className="profile-copy"><strong>晚安，Zhao</strong><small>今晚听点慢的</small></span>
          </button>
        </header>

        <div className="content-wrap">
          <section className="hero reveal" id="discover">
            <div className="hero-copy">
              <p className="eyebrow"><span /> 编辑精选 · 08.09</p>
              <h1>午夜之后，<br /><em>灵魂开始发声。</em></h1>
              <p className="hero-description">只播放 R&B。没有噪音，没有跳过的必要。<br />从 Neo Soul 到中文卧室节拍，一站听到天亮。</p>
              <div className="hero-actions">
                <button className="primary-button" type="button" onClick={() => playTrack(tracks[0])}>
                  <span className="play-triangle" /> 播放今日精选
                </button>
                <button className={liked.has(tracks[0].id) ? "circle-button liked" : "circle-button"} type="button" aria-label="收藏今日精选" onClick={() => toggleLike(tracks[0].id)}>{liked.has(tracks[0].id) ? "♥" : "♡"}</button>
              </div>
            </div>

            <div className="hero-art" aria-label="Night Tapes 唱片视觉">
              <div className={`vinyl ${isPlaying ? "spinning" : ""}`}>
                <span className="vinyl-ring ring-one" />
                <span className="vinyl-ring ring-two" />
                <span className="vinyl-label"><b>CITY</b><i>SLACKER</i><small>CC0</small></span>
              </div>
              <p className="hero-art-caption">CURATED FOR<br /><strong>02:17 AM</strong></p>
            </div>
          </section>

          <section className="section-block reveal delay-one" id="picks" aria-labelledby="picks-title">
            <div className="section-heading">
              <div>
                <p className="section-kicker">TONIGHT&apos;S SELECTION</p>
                <h2 id="picks-title">今晚听什么</h2>
              </div>
              <div className="category-tabs" aria-label="筛选 R&B 类型">
                {categories.map((item) => (
                  <button
                    className={category === item ? "selected" : ""}
                    type="button"
                    key={item}
                    onClick={() => selectCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {filteredTracks.length > 0 ? (
              <div className="album-grid" aria-live="polite">
                {filteredTracks.map((track, index) => (
                  <article className="album-card" key={track.id} style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}>
                    <button className={`album-cover ${track.cover}`} type="button" onClick={() => playTrack(track)} aria-label={`播放 ${track.title}`}>
                      <span className="cover-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="cover-type">{track.tag}</span>
                      <span className="cover-title">{track.title}</span>
                      <span className="card-play"><span className="play-triangle" /></span>
                    </button>
                    <div className="album-meta">
                      <div><h3>{track.title}</h3><p>{track.artist} · {track.vocal} · {track.year}</p></div>
                      <button
                        className={liked.has(track.id) ? "like-button liked" : "like-button"}
                        type="button"
                        onClick={() => toggleLike(track.id)}
                        aria-label={liked.has(track.id) ? `取消收藏 ${track.title}` : `收藏 ${track.title}`}
                      >
                        {liked.has(track.id) ? "♥" : "♡"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">没有找到符合条件的节拍，换个关键词试试。</div>
            )}
          </section>

          <section className="licensed-section reveal delay-two" id="artists" aria-labelledby="licensed-title" style={{ "--artist-accent": activeOfficialArtist.accent } as React.CSSProperties}>
            <div className="catalog-head">
              <div><p className="section-kicker">OFFICIAL ARTIST CATALOG</p><h2 id="licensed-title">正版 R&B 曲库</h2></div>
              <p>9 位歌手 · 每位展示 Spotify 官方 Top Tracks</p>
            </div>
            <div className="artist-tabs" role="tablist" aria-label="选择 R&B 歌手">
              {officialArtists.map((artist, index) => (
                <button className={artist.id === activeOfficialArtist.id ? "active" : ""} type="button" role="tab" aria-selected={artist.id === activeOfficialArtist.id} key={artist.id} data-artist-id={artist.id} data-artist-name={artist.name} data-artist-lane={artist.lane} data-artist-accent={artist.accent} data-artist-tracks={artist.tracks.join("|")} onClick={() => selectOfficialArtist(artist.id)}>
                  <small>{String(index + 1).padStart(2, "0")}</small><span>{artist.name}</span><i>{artist.lane}</i>
                </button>
              ))}
            </div>
            <div className="official-stage">
              <div className="licensed-copy">
                <span className="licensed-badge">正版嵌入音源</span>
                <h3>{activeOfficialArtist.name}<br /><em>Top Tracks</em></h3>
                <p className="artist-sample">{activeOfficialArtist.tracks.join(" · ")}</p>
                <div className="artist-song-links" aria-label={`${activeOfficialArtist.name} 精选歌曲`}>
                  {activeOfficialArtist.tracks.map((track) => (
                    <a href={`https://open.spotify.com/search/${encodeURIComponent(`${activeOfficialArtist.name} ${track}`)}`} target="_blank" rel="noreferrer" key={track}>{track} ↗</a>
                  ))}
                </div>
                <p className="catalog-legal">商业歌曲不存储在本站，播放与版权信息由 Spotify 官方播放器提供。</p>
                <a className="artist-profile-link" href={`https://open.spotify.com/artist/${activeOfficialArtist.id}`} target="_blank" rel="noreferrer">查看完整艺人页 ↗</a>
              </div>
              <div className="spotify-frame-wrap" key={activeOfficialArtist.id}>
                <iframe
                  title={`${activeOfficialArtist.name} Spotify 官方播放器`}
                  src={`https://open.spotify.com/embed/artist/${activeOfficialArtist.id}?utm_source=generator&theme=0`}
                  width="100%"
                  height="352"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          <section className="split-section reveal delay-two">
            <div className="chart-panel" id="chart">
              <div className="section-heading compact">
                <div><p className="section-kicker">DAWN TOP 5</p><h2>本周热榜</h2></div>
                <button className="text-button" type="button" onClick={() => setPanel("chart")}>完整榜单 ↗</button>
              </div>
              <div className="track-list">
                {tracks.slice(0, 5).map((track, index) => (
                  <div className={currentTrack.id === track.id ? "track-row current" : "track-row"} key={track.id}>
                    <span className="rank">{String(index + 1).padStart(2, "0")}</span>
                    <button className={`mini-cover ${track.cover}`} type="button" onClick={() => playTrack(track)} aria-label={`播放 ${track.title}`}><span className="play-triangle" /></button>
                    <div className="track-copy"><strong>{track.title}</strong><small>{track.artist}</small></div>
                    <span className="track-tag">{track.tag}</span>
                    <span className="track-duration">{track.duration}</span>
                    <button className={liked.has(track.id) ? "row-like liked" : "row-like"} type="button" onClick={() => toggleLike(track.id)} aria-label={`收藏 ${track.title}`}>{liked.has(track.id) ? "♥" : "♡"}</button>
                  </div>
                ))}
              </div>
            </div>

            <aside className="editorial-card">
              <div className="editorial-stamp">ISSUE<br /><strong>008</strong></div>
              <p className="section-kicker">DAWN NOTES</p>
              <h2>为什么我们<br />仍需要一首<br /><em>慢歌？</em></h2>
              <p>当一切都在加速，R&B 仍允许呼吸、停顿，并把一句没说完的话留在鼓点之后。</p>
              <button type="button" onClick={() => setPanel("article")}>阅读本期专栏 <span>→</span></button>
            </aside>
          </section>

          <section className="section-block mood-section reveal delay-three" id="moods" aria-labelledby="moods-title">
            <div className="section-heading compact">
              <div><p className="section-kicker">FIND YOUR FREQUENCY</p><h2 id="moods-title">按心情播放</h2></div>
              <p className="heading-note">三种情绪，一种节拍。</p>
            </div>
            <div className="mood-grid">
              {moods.map((mood, index) => (
                <button className={`mood-card ${mood.tone}`} type="button" key={mood.name} onClick={() => playTrack(tracks[index + 2])}>
                  <span className="mood-number">0{index + 1}</span>
                  <span className="mood-copy"><small>{mood.note}</small><strong>{mood.name}</strong><i>{mood.count}</i></span>
                  <span className="mood-arrow">↗</span>
                </button>
              ))}
            </div>
          </section>

          <section className="library-section reveal delay-three" aria-label="我的音乐">
            <div className="library-panel" id="favorites">
              <div className="library-head">
                <div><p className="section-kicker">SAVED FOR LATER</p><h2>我的收藏</h2></div>
                <span>{favoriteTracks.length} 首</span>
              </div>
              <div className="library-list">
                {favoriteTracks.length ? favoriteTracks.map((track) => (
                  <div className="library-row" key={track.id}>
                    <button className={`library-cover ${track.cover}`} type="button" onClick={() => playTrack(track)} aria-label={`播放 ${track.title}`}><span className="play-triangle" /></button>
                    <div><strong>{track.title}</strong><small>{track.artist} · {track.tag}</small></div>
                    <span>{track.duration}</span>
                    <button className="library-remove" type="button" onClick={() => toggleLike(track.id)} aria-label={`移除 ${track.title}`}>×</button>
                  </div>
                )) : <p className="library-empty">还没有收藏，点击歌曲旁边的爱心即可加入。</p>}
              </div>
            </div>

            <div className="library-panel" id="recent">
              <div className="library-head">
                <div><p className="section-kicker">LISTENING HISTORY</p><h2>最近播放</h2></div>
                <button type="button" onClick={() => setRecent([])} disabled={!recentTracks.length}>清空</button>
              </div>
              <div className="library-list">
                {recentTracks.length ? recentTracks.map((track) => (
                  <div className="library-row" key={track.id}>
                    <button className={`library-cover ${track.cover}`} type="button" onClick={() => playTrack(track)} aria-label={`再次播放 ${track.title}`}><span className="play-triangle" /></button>
                    <div><strong>{track.title}</strong><small>{track.artist} · {track.tag}</small></div>
                    <span>{track.duration}</span>
                    <button className="library-replay" type="button" onClick={() => playTrack(track)} aria-label={`再次播放 ${track.title}`}>↻</button>
                  </div>
                )) : <p className="library-empty">播放任意歌曲后，记录会出现在这里。</p>}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="player" aria-label="音乐播放器">
        {/* Music playback has no spoken content that requires captions. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <audio
          ref={audioRef}
          src={currentTrack.src}
          preload="metadata"
          loop={isLooping}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(event) => {
            const audio = event.currentTarget;
            setCurrentTime(audio.currentTime);
            setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
          }}
          onEnded={() => {
            if (isLooping) return;
            const index = tracks.findIndex((track) => track.id === currentTrack.id);
            playTrack(tracks[(index + 1) % tracks.length]);
          }}
        />
        <div className={`player-cover ${currentTrack.cover}`}><span>{currentTrack.album.slice(0, 1)}</span></div>
        <div className="player-track">
          <strong>{currentTrack.title}</strong>
          <span>{currentTrack.artist}</span>
        </div>
        <button className={liked.has(currentTrack.id) ? "player-like liked" : "player-like"} type="button" onClick={() => toggleLike(currentTrack.id)} aria-label="收藏当前歌曲">{liked.has(currentTrack.id) ? "♥" : "♡"}</button>
        <div className="player-controls">
          <button type="button" aria-label="随机播放" onClick={() => {
            const choices = tracks.filter((track) => track.id !== currentTrack.id);
            playTrack(choices[Math.floor(Math.random() * choices.length)]);
          }}>↝</button>
          <button type="button" aria-label="上一首" onClick={() => {
            const index = tracks.findIndex((track) => track.id === currentTrack.id);
            playTrack(tracks[(index - 1 + tracks.length) % tracks.length]);
          }}>‹</button>
          <button className="play-toggle" type="button" onClick={togglePlayback} aria-label={isPlaying ? "暂停" : "播放"}>
            {isPlaying ? <span className="pause-symbol">Ⅱ</span> : <span className="play-triangle" />}
          </button>
          <button type="button" aria-label="下一首" onClick={() => {
            const index = tracks.findIndex((track) => track.id === currentTrack.id);
            playTrack(tracks[(index + 1) % tracks.length]);
          }}>›</button>
          <button className={isLooping ? "active-control" : ""} type="button" aria-label="循环播放" aria-pressed={isLooping} onClick={() => setIsLooping((value) => !value)}>↻</button>
        </div>
        <div className="progress-group">
          <span>{formatTime(currentTime)}</span>
          <input type="range" min="0" max="100" value={progress} onChange={(event) => seekTo(Number(event.target.value))} aria-label="播放进度" style={{ "--progress": `${progress}%` } as React.CSSProperties} />
          <span>{currentTrack.duration}</span>
        </div>
        <div className="volume-group"><span>⌁</span><input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="音量" style={{ "--volume": `${volume}%` } as React.CSSProperties} /></div>
        <button className="queue-button" type="button" aria-label="播放队列" onClick={() => setPanel("queue")}>≡ <span>{tracks.length}</span></button>
      </footer>

      {panel && (
        <div className="modal-backdrop" role="button" tabIndex={-1} aria-label="关闭弹窗" onKeyDown={(event) => { if (event.key === "Escape") setPanel(null); }} onMouseDown={(event) => { if (event.target === event.currentTarget) setPanel(null); }}>
          <section className={`modal-card modal-${panel}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <header className="modal-header">
              <div><p className="section-kicker">dawn.CC.FM</p><h2 id="modal-title">{panelTitle}</h2></div>
              <button className="modal-close" type="button" aria-label="关闭" onClick={() => setPanel(null)}>×</button>
            </header>

            {panel === "chart" && (
              <div className="modal-track-list">
                {tracks.map((track, index) => (
                  <button className={currentTrack.id === track.id ? "modal-track active" : "modal-track"} type="button" key={track.id} onClick={() => { playTrack(track); setPanel(null); }}>
                    <span className="modal-rank">{String(index + 1).padStart(2, "0")}</span>
                    <span className={`modal-cover ${track.cover}`} />
                    <span className="modal-track-copy"><strong>{track.title}</strong><small>{track.artist} · {track.tag}</small></span>
                    <span>{track.duration}</span>
                  </button>
                ))}
              </div>
            )}

            {panel === "queue" && (
              <div className="modal-track-list">
                <p className="modal-intro">接下来播放 · {tracks.length} 首</p>
                {tracks.map((track, index) => (
                  <button className={currentTrack.id === track.id ? "modal-track active" : "modal-track"} type="button" key={track.id} onClick={() => { playTrack(track); setPanel(null); }}>
                    <span className="modal-rank">{currentTrack.id === track.id ? "▶" : String(index + 1).padStart(2, "0")}</span>
                    <span className={`modal-cover ${track.cover}`} />
                    <span className="modal-track-copy"><strong>{track.title}</strong><small>{track.artist}</small></span>
                    <span>{track.duration}</span>
                  </button>
                ))}
              </div>
            )}

            {panel === "article" && (
              <article className="article-body">
                <p className="article-lead">为什么我们仍需要一首慢歌？</p>
                <p>慢歌不是速度更低的快歌。它给呼吸留出位置，也让贝斯、鼓点和人声之间的空白成为音乐的一部分。</p>
                <p>在 R&B 里，延迟半拍常常比填满一拍更有力量。那些没有立即落下的音符，让情绪有机会先抵达听众。</p>
                <blockquote>当世界要求立即回答，慢歌允许一句话停在半空。</blockquote>
                <p>所以我们保留这一小块深夜空间：不追逐下一首，只把当前这一首听完。</p>
                <button type="button" onClick={() => { setPanel(null); playTrack(tracks[3]); }}>播放专栏配乐 <span className="play-triangle" /></button>
              </article>
            )}

            {panel === "profile" && (
              <div className="profile-panel">
                <span className="profile-large">Z</span>
                <div><h3>Zhao</h3><p>深夜听众 · 成都</p></div>
                <dl>
                  <div><dt>收藏</dt><dd>{favoriteTracks.length}</dd></div>
                  <div><dt>最近播放</dt><dd>{recentTracks.length}</dd></div>
                  <div><dt>偏好</dt><dd>Lo-fi Soul</dd></div>
                </dl>
                <button type="button" onClick={() => { setPanel(null); document.querySelector("#favorites")?.scrollIntoView({ behavior: "smooth" }); }}>查看我的音乐</button>
              </div>
            )}

            {panel === "nav" && (
              <nav className="modal-nav" aria-label="移动端导航">
                <a href="#discover" onClick={() => selectNav("discover")}><span>01</span>发现 R&B</a>
                <div className="modal-genres">
                  {categories.slice(1).map((item) => <button type="button" key={item} onClick={() => selectCategory(item)}>{item}</button>)}
                </div>
                <p className="modal-nav-label">精选歌手</p>
                <div className="modal-genres modal-artists">
                  {officialArtists.map((artist) => <button type="button" key={artist.id} onClick={() => selectOfficialArtist(artist.id)}>{artist.name}</button>)}
                </div>
                <a href="#moods" onClick={() => selectNav("moods")}><span>02</span>情绪电台</a>
                <a href="#chart" onClick={() => selectNav("chart")}><span>03</span>本周热榜</a>
                <a href="#favorites" onClick={() => selectNav("favorites")}><span>04</span>我的收藏</a>
                <a href="#recent" onClick={() => selectNav("recent")}><span>05</span>最近播放</a>
              </nav>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
