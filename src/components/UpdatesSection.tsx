import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  Play,
  Radio,
  Repeat,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CHANNEL_PROFILE,
  DEFAULT_LIVE_SHOW,
  PAST_LIVE_SESSIONS,
  SAMPLE_SHORTS_UPDATES,
  SAMPLE_VIDEO_UPDATES,
  VEDIC_TIPS,
} from '../data/dailyContent';
import type {
  Language,
  LiveShowConfig,
  VideoUpdateItem,
} from '../types/astrology';
import {
  buildYouTubeEmbedUrl,
  extractYouTubeId,
  getYouTubeThumbnailUrl,
  getYouTubeWatchUrl,
} from '../utils/youtube';
import { MediaLinksModal } from './MediaLinksModal';

interface UpdatesSectionProps {
  lang: Language;
  onNavigate: (href: string) => void;
}

const STORAGE_KEY_VIDEOS = 'astro_juhi_atray_videos_v4';
const STORAGE_KEY_LIVE = 'astro_juhi_atray_live_v4';

function loadStoredVideos(): VideoUpdateItem[] {
  if (typeof window === 'undefined') return SAMPLE_VIDEO_UPDATES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_VIDEOS);
    if (!raw) return SAMPLE_VIDEO_UPDATES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === 5) {
      return parsed;
    }
    return SAMPLE_VIDEO_UPDATES;
  } catch {
    return SAMPLE_VIDEO_UPDATES;
  }
}

function loadStoredLive(): LiveShowConfig {
  if (typeof window === 'undefined') return DEFAULT_LIVE_SHOW;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LIVE);
    if (!raw) return DEFAULT_LIVE_SHOW;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.youtubeUrl === 'string') {
      return parsed;
    }
    return DEFAULT_LIVE_SHOW;
  } catch {
    return DEFAULT_LIVE_SHOW;
  }
}

export function UpdatesSection({ lang, onNavigate }: UpdatesSectionProps) {
  const [videos, setVideos] = useState<VideoUpdateItem[]>(loadStoredVideos);
  const [liveShow, setLiveShow] = useState<LiveShowConfig>(loadStoredLive);
  const [activeLiveUrl, setActiveLiveUrl] = useState<string>(
    () => loadStoredLive().youtubeUrl
  );
  const [activeLiveTitle, setActiveLiveTitle] = useState<string>(
    () => loadStoredLive().title.hi
  );
  const [stageMode, setStageMode] = useState<'videos' | 'live'>('videos');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [managerOpen, setManagerOpen] = useState(false);
  const [selectedShort, setSelectedShort] = useState<VideoUpdateItem | null>(
    null
  );
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>(
    {}
  );
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const activeVideo = videos[activeIndex] ?? videos[0];
  const activeVideoId = extractYouTubeId(activeVideo?.youtubeUrl || '');
  const liveVideoId = extractYouTubeId(activeLiveUrl || liveShow.youtubeUrl || '');
  const shortVideoId = extractYouTubeId(selectedShort?.youtubeUrl || '');

  const handleNextVideo = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  }, [videos.length]);

  const handlePrevVideo = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  }, [videos.length]);

  // Listen to YouTube IFrame postMessage so when a video finishes,
  // auto-advance cycles through the playlist smoothly.
  useEffect(() => {
    if (stageMode !== 'videos' || !autoAdvance || !activeVideoId) return;

    const handleYouTubeMessage = (event: MessageEvent) => {
      if (
        typeof event.origin === 'string' &&
        !event.origin.includes('youtube.com') &&
        !event.origin.includes('youtube-nocookie.com')
      ) {
        return;
      }
      try {
        const data =
          typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data && data.event === 'onStateChange' && data.info === 0) {
          handleNextVideo();
        }
      } catch {
        // Ignore unrelated postMessage payloads
      }
    };

    window.addEventListener('message', handleYouTubeMessage);
    return () => window.removeEventListener('message', handleYouTubeMessage);
  }, [stageMode, autoAdvance, activeVideoId, handleNextVideo]);

  useEffect(() => {
    if (!selectedShort) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedShort(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedShort]);

  const handleSaveLinks = (
    nextLive: LiveShowConfig,
    nextVideos: VideoUpdateItem[]
  ) => {
    setLiveShow(nextLive);
    setActiveLiveUrl(nextLive.youtubeUrl);
    setActiveLiveTitle(nextLive.title.hi);
    setVideos(nextVideos);
    try {
      window.localStorage.setItem(STORAGE_KEY_LIVE, JSON.stringify(nextLive));
      window.localStorage.setItem(STORAGE_KEY_VIDEOS, JSON.stringify(nextVideos));
    } catch {
      // Ignore storage quota issues
    }
    const firstWithLink = nextVideos.findIndex((v) =>
      Boolean(extractYouTubeId(v.youtubeUrl || ''))
    );
    if (firstWithLink >= 0) {
      setActiveIndex(firstWithLink);
    }
  };

  const handleResetDefaults = () => {
    setLiveShow(DEFAULT_LIVE_SHOW);
    setActiveLiveUrl(DEFAULT_LIVE_SHOW.youtubeUrl);
    setActiveLiveTitle(DEFAULT_LIVE_SHOW.title.hi);
    setVideos(SAMPLE_VIDEO_UPDATES);
    setActiveIndex(0);
    try {
      window.localStorage.removeItem(STORAGE_KEY_LIVE);
      window.localStorage.removeItem(STORAGE_KEY_VIDEOS);
    } catch {
      // Ignore storage errors
    }
    setManagerOpen(false);
  };

  // Duplicate Shorts list once for seamless continuous horizontal auto-scroll loop
  const marqueeShorts = [...SAMPLE_SHORTS_UPDATES, ...SAMPLE_SHORTS_UPDATES];

  return (
    <section
      id="updates"
      className="mx-auto max-w-[1160px] px-5 py-16 md:py-24"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-[660px]">
          <p className="text-xs font-bold tracking-[0.16em] text-[#6e5900]">
            {lang === 'hi'
              ? `YouTube स्टूडियो · ${CHANNEL_PROFILE.handle}`
              : `YouTube Studio · ${CHANNEL_PROFILE.handle}`}
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.9rem,3.3vw,2.65rem)] leading-[1.16] font-bold tracking-[-0.02em] text-[#2c2822]">
            {lang === 'hi'
              ? 'Astro Juhi Atray के वीडियो व लाइव शो'
              : 'Videos & Live Sessions'}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#615b50]">
            {lang === 'hi'
              ? 'वीडियो प्लेलिस्ट, लाइव कुंडली विश्लेषण सत्र और नीचे ऑटो-स्क्रॉल होते लोकप्रिय Shorts — सब कुछ हमारी वेबसाइट की थीम में समाहित।'
              : 'Curated video playlist, live Kundli sessions, and continuously scrolling Shorts harmonized with the site palette.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={CHANNEL_PROFILE.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-bold text-[#2c2822] hover:bg-[#faf7e8]"
          >
            <span>{lang === 'hi' ? 'चैनल खोलें' : 'YouTube Channel'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#d4c356] bg-[#fff8cf] px-4 py-2 text-xs font-bold text-[#2c2822] transition-colors hover:bg-[#f1e135]"
          >
            <Link2 className="h-3.5 w-3.5 text-[#6e5900]" />
            <span>
              {lang === 'hi' ? 'लिंक बदलें / जोड़ें' : 'Manage Links'}
            </span>
          </button>
        </div>
      </div>

      {/* Warm Editorial Cream-Gold Video Studio harmonized with the website theme */}
      <div className="overflow-hidden rounded-[28px] border border-[#e4d77e] bg-gradient-to-br from-[#fffdf4] via-[#faf4dc] to-[#f4ead0] text-[#2c2822] shadow-[0_22px_54px_rgba(140,114,0,0.12)]">
        {/* Studio Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4d77e]/80 bg-white/55 px-5 py-4 backdrop-blur-xs sm:px-7">
          <div
            role="tablist"
            aria-label={lang === 'hi' ? 'स्टूडियो मोड' : 'Studio mode'}
            className="inline-flex rounded-xl border border-[#e4d77e] bg-[#fffef6] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === 'videos'}
              onClick={() => setStageMode('videos')}
              className={`min-h-[38px] whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
                stageMode === 'videos'
                  ? 'bg-[#2c2822] text-[#f1e135] shadow-sm'
                  : 'text-[#5e5a50] hover:text-[#2c2822]'
              }`}
            >
              {lang === 'hi' ? 'वीडियो प्लेलिस्ट' : 'Video Playlist'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === 'live'}
              onClick={() => setStageMode('live')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-bold transition-all ${
                stageMode === 'live'
                  ? 'bg-[#2c2822] text-[#f1e135] shadow-sm'
                  : 'text-[#5e5a50] hover:text-[#2c2822]'
              }`}
            >
              <Radio className="h-3.5 w-3.5" />
              <span>{lang === 'hi' ? 'लाइव शो' : 'Live Show'}</span>
            </button>
          </div>

          {stageMode === 'videos' ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoAdvance((prev) => !prev)}
                aria-pressed={autoAdvance}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold transition-colors ${
                  autoAdvance
                    ? 'border-[#c4ad14] bg-[#f1e135] text-[#2c2822]'
                    : 'border-[#d6c989] bg-white/80 text-[#5e5a50] hover:text-[#2c2822]'
                }`}
              >
                <Repeat className="h-3.5 w-3.5" />
                <span>
                  {autoAdvance
                    ? lang === 'hi'
                      ? 'ऑटो-प्ले चालू'
                      : 'Auto-Play On'
                    : lang === 'hi'
                      ? 'ऑटो-प्ले बंद'
                      : 'Auto-Play Off'}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrevVideo}
                aria-label={lang === 'hi' ? 'पिछला वीडियो' : 'Previous video'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6c989] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextVideo}
                aria-label={lang === 'hi' ? 'अगला वीडियो' : 'Next video'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6c989] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <a
              href={CHANNEL_PROFILE.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#c4ad14] bg-[#f1e135] px-4 py-1 text-xs font-bold text-[#2c2822] hover:bg-[#e5cf1a]"
            >
              <span>
                {lang === 'hi' ? 'YouTube Live खोलें' : 'Open Live Tab'}
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Mode 1: Video Playlist Stage */}
        {stageMode === 'videos' ? (
          <div className="grid lg:grid-cols-[1.45fr_0.95fr]">
            {/* Left Main Player */}
            <div className="p-5 sm:p-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#dfd060] bg-[#1b1812] shadow-[0_14px_34px_rgba(44,40,34,0.14)]">
                {activeVideoId ? (
                  <iframe
                    ref={iframeRef}
                    key={activeVideoId}
                    src={buildYouTubeEmbedUrl(activeVideoId, {
                      autoplay: true,
                      mute: true,
                      enableJsApi: true,
                    })}
                    title={
                      lang === 'hi'
                        ? activeVideo.title.hi
                        : activeVideo.title.en
                    }
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    onLoad={() => {
                      iframeRef.current?.contentWindow?.postMessage(
                        JSON.stringify({ event: 'listening' }),
                        '*'
                      );
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <p className="text-sm text-[#e7e1d1]">
                      {lang === 'hi'
                        ? 'इस स्लॉट में कोई वीडियो लिंक नहीं है।'
                        : 'No video link configured for this slot.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Current Video Details */}
              <div className="animate-rashi-pop mt-5 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-[560px]">
                  <p className="text-xs font-bold text-[#6e5900]">
                    <span>
                      {lang === 'hi'
                        ? activeVideo.category.hi
                        : activeVideo.category.en}
                    </span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{CHANNEL_PROFILE.handle}</span>
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#2c2822] sm:text-[22px]">
                    {lang === 'hi'
                      ? activeVideo.title.hi
                      : activeVideo.title.en}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#575145]">
                    {lang === 'hi'
                      ? activeVideo.summary.hi
                      : activeVideo.summary.en}
                  </p>
                </div>

                {activeVideoId && (
                  <a
                    href={getYouTubeWatchUrl(activeVideoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#d6c989] bg-white px-4 py-1.5 text-xs font-bold text-[#2c2822] hover:bg-[#fff8cf]"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Harmonized Playlist Rail */}
            <div className="border-t border-[#e4d77e]/75 bg-white/60 p-4 sm:p-5 lg:border-t-0 lg:border-l">
              <p className="mb-3 px-1 text-xs font-bold tracking-[0.12em] text-[#6e5900]">
                {lang === 'hi' ? 'प्रमुख वीडियो सूची' : 'Featured Playlist'}
              </p>

              <div className="space-y-2">
                {videos.map((vid, idx) => {
                  const vidId = extractYouTubeId(vid.youtubeUrl || '');
                  const isActive = idx === activeIndex;
                  const thumbFailed = vidId ? failedThumbIds[vidId] : false;

                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-all duration-200 ${
                        isActive
                          ? 'scale-[1.01] border-[#d4c356] bg-[#fff5b3] shadow-sm'
                          : 'border-transparent bg-white/75 hover:border-[#e4d77e] hover:bg-[#fffef6]'
                      }`}
                    >
                      <div className="relative flex aspect-video w-[92px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#2c2822]">
                        {vidId && !thumbFailed ? (
                          <img
                            src={getYouTubeThumbnailUrl(vidId)}
                            alt={vid.title.hi}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedThumbIds((prev) => ({
                                ...prev,
                                [vidId]: true,
                              }))
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Play className="h-4 w-4 text-[#f1e135]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13px] font-bold leading-snug text-[#2c2822]">
                          {lang === 'hi' ? vid.title.hi : vid.title.en}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#6e5900]">
                          {lang === 'hi' ? vid.category.hi : vid.category.en}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Mode 2: Dedicated Live Show & Replay Stage */
          <div className="grid lg:grid-cols-[1.45fr_0.95fr]">
            <div className="p-5 sm:p-7">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#dfd060] bg-[#1b1812] shadow-[0_14px_34px_rgba(44,40,34,0.14)]">
                {liveVideoId ? (
                  <iframe
                    key={liveVideoId}
                    src={buildYouTubeEmbedUrl(liveVideoId, {
                      autoplay: true,
                      mute: true,
                      enableJsApi: true,
                    })}
                    title={activeLiveTitle || liveShow.title.hi}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Radio className="h-10 w-10 text-[#f1e135]" />
                    <p className="mt-3 text-sm text-[#e7e1d1]">
                      {lang === 'hi'
                        ? 'लाइव लिंक जोड़ने के लिए "लिंक बदलें / जोड़ें" बटन दबाएँ।'
                        : 'Use Manage Links to paste a live stream URL.'}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-[540px]">
                  <p className="text-xs font-bold text-[#6e5900]">
                    {lang === 'hi'
                      ? liveShow.scheduleNote.hi
                      : liveShow.scheduleNote.en}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-[#2c2822]">
                    {activeLiveTitle || liveShow.title.hi}
                  </h3>
                  <p className="mt-1 text-sm text-[#575145]">
                    {lang === 'hi'
                      ? liveShow.description.hi
                      : liveShow.description.en}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('#contact')}
                  className="inline-flex min-h-[38px] shrink-0 items-center rounded-full border border-[#d6c989] bg-white px-4 py-1.5 text-xs font-bold text-[#2c2822] hover:bg-[#fff8cf]"
                >
                  {lang === 'hi' ? 'संपर्क करें' : 'Contact'}
                </button>
              </div>
            </div>

            {/* Live Replays List */}
            <div className="border-t border-[#e4d77e]/75 bg-white/60 p-4 sm:p-5 lg:border-t-0 lg:border-l">
              <div className="mb-3 flex items-center justify-between px-1">
                <p className="text-xs font-bold tracking-[0.12em] text-[#6e5900]">
                  {lang === 'hi'
                    ? 'लाइव कुंडली सत्र'
                    : 'Live Kundli Sessions'}
                </p>
              </div>

              <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
                {PAST_LIVE_SESSIONS.map((session) => {
                  const sid = extractYouTubeId(session.youtubeUrl);
                  const isActive = activeLiveUrl === session.youtubeUrl;
                  return (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() => {
                        setActiveLiveUrl(session.youtubeUrl);
                        setActiveLiveTitle(
                          lang === 'hi' ? session.title.hi : session.title.en
                        );
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                        isActive
                          ? 'border-[#d4c356] bg-[#fff5b3] shadow-sm'
                          : 'border-transparent bg-white/75 hover:border-[#e4d77e] hover:bg-[#fffef6]'
                      }`}
                    >
                      <div className="aspect-video w-[88px] shrink-0 overflow-hidden rounded-lg bg-[#2c2822]">
                        {sid && (
                          <img
                            src={getYouTubeThumbnailUrl(sid)}
                            alt={session.title.hi}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-bold text-[#6e5900]">
                          {lang === 'hi' ? session.label.hi : session.label.en}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[12.5px] font-bold leading-snug text-[#2c2822]">
                          {lang === 'hi' ? session.title.hi : session.title.en}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <a
                href={CHANNEL_PROFILE.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#2c2822] px-4 py-2 text-xs font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                <span>
                  {lang === 'hi'
                    ? 'YouTube पर लाइव जुड़ें'
                    : 'Join Live on YouTube'}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Auto-Scrolling YouTube Shorts Showcase (Smooth continuous marquee, pauses on hover) */}
      <div className="mt-14">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-[0.15em] text-[#6e5900]">
              {lang === 'hi' ? 'ऑटो-स्क्रॉल रील्स' : 'Auto-Scrolling Shorts'}
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-[#2c2822]">
              {lang === 'hi' ? 'लोकप्रिय YouTube Shorts' : 'Popular YouTube Shorts'}
            </h3>
          </div>
          <a
            href={`${CHANNEL_PROFILE.channelUrl}/shorts`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#6e5900] hover:text-[#2c2822]"
          >
            <span>{lang === 'hi' ? 'सभी Shorts देखें' : 'View all Shorts'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="shorts-marquee-wrap relative overflow-hidden rounded-[24px] border border-[#e4d77e] bg-gradient-to-r from-[#faf4dc] via-[#fffdf4] to-[#faf4dc] py-5">
          {/* Soft edge fade masks so Shorts melt naturally into the container */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#faf4dc] to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#faf4dc] to-transparent sm:w-16"
          />

          <div className="animate-shorts-marquee flex w-max gap-4 px-4">
            {marqueeShorts.map((short, idx) => {
              const sid = extractYouTubeId(short.youtubeUrl || '');
              return (
                <button
                  key={`${short.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedShort(short)}
                  className="group flex w-[178px] shrink-0 flex-col overflow-hidden rounded-[20px] border border-[#dfd060] bg-[#1f1c17] text-left shadow-[0_10px_24px_rgba(44,40,34,0.12)] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.03] sm:w-[196px]"
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#14120f]">
                    {sid && (
                      <img
                        src={getYouTubeThumbnailUrl(sid)}
                        alt={short.title.hi}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold text-[#f1e135]">
                      {lang === 'hi' ? short.category.hi : short.category.en}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                      <span className="mb-1.5 grid h-8 w-8 place-items-center rounded-full bg-[#f1e135] text-[#1f1c17] transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                      <h4 className="line-clamp-2 text-[12px] font-bold leading-snug text-white">
                        {lang === 'hi' ? short.title.hi : short.title.en}
                      </h4>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Popular Practical Life Topics (Debt Relief, Career, Morning Routine, Marriage, Education, Home Peace) */}
      <div className="mt-12">
        <div className="mb-5">
          <p className="text-xs font-bold tracking-[0.15em] text-[#6e5900]">
            {lang === 'hi' ? 'जो लोग सबसे अधिक जानना चाहते हैं' : 'Most Searched Questions'}
          </p>
          <h3 className="font-display mt-1 text-2xl font-bold text-[#2c2822]">
            {lang === 'hi' ? 'प्रमुख जीवन विषय एवं सरल उपाय' : 'Popular Guidance Topics & Remedies'}
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {VEDIC_TIPS.map((tip) => (
            <article
              key={tip.id}
              className="rounded-[20px] border border-[var(--line)] bg-white/90 p-5 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#d4c356]"
            >
              <p className="text-[11.5px] font-bold text-[#6e5900]">
                {lang === 'hi' ? tip.dayLabel.hi : tip.dayLabel.en}
              </p>
              <h4 className="mt-1.5 text-[15.5px] font-bold text-[#2c2822]">
                {lang === 'hi' ? tip.title.hi : tip.title.en}
              </h4>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#615b50]">
                {lang === 'hi' ? tip.body.hi : tip.body.en}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Manage YouTube Links Modal */}
      <MediaLinksModal
        isOpen={managerOpen}
        lang={lang}
        liveShow={liveShow}
        videos={videos}
        onClose={() => setManagerOpen(false)}
        onSave={handleSaveLinks}
        onResetDefaults={handleResetDefaults}
      />

      {/* Inline Real YouTube Short Player Modal */}
      {selectedShort && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="short-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedShort(null)}
        >
          <div
            className="animate-rashi-pop w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#e4d77e] bg-[#fffdf4] text-[#2c2822] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e4d77e]/80 px-5 py-4">
              <div>
                <p className="text-[11px] font-bold text-[#6e5900]">
                  {lang === 'hi'
                    ? selectedShort.category.hi
                    : selectedShort.category.en}
                </p>
                <h3
                  id="short-modal-title"
                  className="font-display mt-0.5 text-base font-bold leading-snug text-[#2c2822]"
                >
                  {lang === 'hi'
                    ? selectedShort.title.hi
                    : selectedShort.title.en}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedShort(null)}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close dialog'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6c989] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[9/14] w-full bg-black sm:max-h-[60vh]">
              {shortVideoId ? (
                <iframe
                  src={buildYouTubeEmbedUrl(shortVideoId, {
                    autoplay: true,
                    mute: true,
                    enableJsApi: true,
                  })}
                  title={
                    lang === 'hi'
                      ? selectedShort.title.hi
                      : selectedShort.title.en
                  }
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : null}
            </div>

            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              {shortVideoId && (
                <a
                  href={getYouTubeWatchUrl(shortVideoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6e5900] hover:underline"
                >
                  <span>{lang === 'hi' ? 'YouTube पर देखें' : 'Open on YouTube'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedShort(null)}
                className="ml-auto min-h-[36px] rounded-full bg-[#2c2822] px-4 py-1.5 text-xs font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                {lang === 'hi' ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
