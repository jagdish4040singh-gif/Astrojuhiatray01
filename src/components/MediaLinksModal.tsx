import {
  AlertCircle,
  Check,
  Copy,
  Radio,
  RotateCcw,
  Video,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Language, LiveShowConfig, VideoUpdateItem } from '../types/astrology';
import {
  extractYouTubeId,
  getYouTubeThumbnailUrl,
  isValidYouTubeInput,
} from '../utils/youtube';

interface MediaLinksModalProps {
  isOpen: boolean;
  lang: Language;
  liveShow: LiveShowConfig;
  videos: VideoUpdateItem[];
  onClose: () => void;
  onSave: (nextLive: LiveShowConfig, nextVideos: VideoUpdateItem[]) => void;
  onResetDefaults: () => void;
}

export function MediaLinksModal({
  isOpen,
  lang,
  liveShow,
  videos,
  onClose,
  onSave,
  onResetDefaults,
}: MediaLinksModalProps) {
  const [liveDraft, setLiveDraft] = useState<LiveShowConfig>(liveShow);
  const [videosDraft, setVideosDraft] = useState<VideoUpdateItem[]>(videos);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedConfig, setCopiedConfig] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setLiveDraft(liveShow);
    setVideosDraft(videos);
    setErrorMsg(null);
    setCopiedConfig(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, liveShow, videos, onClose]);

  if (!isOpen) return null;

  const updateVideoField = (
    index: number,
    patch: Partial<{ youtubeUrl: string; titleHi: string; titleEn: string; duration: string }>
  ) => {
    setVideosDraft((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;
        return {
          ...item,
          youtubeUrl: patch.youtubeUrl !== undefined ? patch.youtubeUrl : item.youtubeUrl,
          duration: patch.duration !== undefined ? patch.duration : item.duration,
          title: {
            hi: patch.titleHi !== undefined ? patch.titleHi : item.title.hi,
            en: patch.titleEn !== undefined ? patch.titleEn : item.title.en,
          },
        };
      })
    );
    setErrorMsg(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (liveDraft.youtubeUrl.trim() && !isValidYouTubeInput(liveDraft.youtubeUrl)) {
      setErrorMsg(
        lang === 'hi'
          ? 'लाइव शो का YouTube लिंक सही नहीं है। कृपया पूरा watch, live या youtu.be लिंक डालें।'
          : 'The Live Show YouTube URL appears invalid. Please paste a valid YouTube link.'
      );
      return;
    }

    for (let i = 0; i < videosDraft.length; i++) {
      const url = videosDraft[i].youtubeUrl || '';
      if (url.trim() && !isValidYouTubeInput(url)) {
        setErrorMsg(
          lang === 'hi'
            ? `वीडियो 0${i + 1} का YouTube लिंक मान्य नहीं है।`
            : `Video 0${i + 1} has an invalid YouTube link.`
        );
        return;
      }
    }

    const cleanedLive: LiveShowConfig = {
      ...liveDraft,
      youtubeUrl: liveDraft.youtubeUrl.trim(),
      isActive: Boolean(extractYouTubeId(liveDraft.youtubeUrl)),
    };

    const cleanedVideos = videosDraft.map((item) => ({
      ...item,
      youtubeUrl: (item.youtubeUrl || '').trim(),
    }));

    onSave(cleanedLive, cleanedVideos);
    onClose();
  };

  const handleCopyJson = async () => {
    const payload = {
      liveShow: {
        youtubeUrl: liveDraft.youtubeUrl.trim(),
        titleHi: liveDraft.title.hi,
        scheduleNoteHi: liveDraft.scheduleNote.hi,
      },
      videos: videosDraft.map((v, i) => ({
        slot: i + 1,
        titleHi: v.title.hi,
        duration: v.duration,
        youtubeUrl: (v.youtubeUrl || '').trim(),
      })),
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2400);
    } catch {
      setCopiedConfig(false);
    }
  };

  const liveId = extractYouTubeId(liveDraft.youtubeUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-links-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-5"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-[740px] flex-col overflow-hidden rounded-[22px] border border-[#dfd27a] bg-[#fcfbf5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] bg-white px-6 py-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#6e5900]">
              {lang === 'hi' ? 'चैनल स्टूडियो सेटिंग्स' : 'Channel Studio Settings'}
            </p>
            <h3
              id="media-links-modal-title"
              className="font-display mt-0.5 text-xl font-bold text-[#2c2822] sm:text-2xl"
            >
              {lang === 'hi'
                ? 'वीडियो और लाइव शो लिंक प्रबंधन'
                : 'Manage Live Show & Video Links'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'hi' ? 'बंद करें' : 'Close dialog'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[#2c2822] hover:bg-[#fff8cf]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
            <p className="text-[13px] leading-relaxed text-[#615b50]">
              {lang === 'hi'
                ? 'आप YouTube का कोई भी लिंक पेस्ट कर सकते हैं (watch?v=, youtu.be/, /live/, या /shorts/)। ये लिंक आपके ब्राउज़र में सुरक्षित रहते हैं। सभी विज़िटर्स के लिए पक्का सेव करने हेतु आप "कॉपी JSON" करके मुझे चैट में भेज सकते हैं।'
                : 'Paste any standard YouTube link (watch?v=, youtu.be/, /live/, or /shorts/). Saved links persist in your browser immediately.'}
            </p>

            {/* Live Show Block */}
            <div className="rounded-2xl border border-[#dfd27a] bg-[#fff9da]/65 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2c2822]">
                <Radio className="h-4 w-4 text-[#6e5900]" />
                <span>
                  {lang === 'hi' ? 'लाइव शो (YouTube Live)' : 'Live Show (YouTube Live)'}
                </span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_112px]">
                <div className="space-y-2.5">
                  <div>
                    <label
                      htmlFor="live-url-input"
                      className="mb-1 block text-xs font-semibold text-[#433e36]"
                    >
                      {lang === 'hi' ? 'YouTube Live लिंक' : 'YouTube Live URL'}
                    </label>
                    <input
                      id="live-url-input"
                      type="text"
                      value={liveDraft.youtubeUrl}
                      onChange={(e) => {
                        setLiveDraft((prev) => ({
                          ...prev,
                          youtubeUrl: e.target.value,
                        }));
                        setErrorMsg(null);
                      }}
                      placeholder="https://www.youtube.com/live/..."
                      className="min-h-[42px] w-full rounded-xl border border-[#d6c989] bg-white px-3 py-2 text-sm text-[#2c2822]"
                    />
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={liveDraft.title.hi}
                      onChange={(e) =>
                        setLiveDraft((prev) => ({
                          ...prev,
                          title: { ...prev.title, hi: e.target.value },
                        }))
                      }
                      placeholder={
                        lang === 'hi' ? 'लाइव शो का शीर्षक' : 'Live show title'
                      }
                      className="min-h-[40px] w-full rounded-xl border border-[#d6c989] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                    />
                    <input
                      type="text"
                      value={liveDraft.scheduleNote.hi}
                      onChange={(e) =>
                        setLiveDraft((prev) => ({
                          ...prev,
                          scheduleNote: {
                            ...prev.scheduleNote,
                            hi: e.target.value,
                          },
                        }))
                      }
                      placeholder={
                        lang === 'hi'
                          ? 'समय (उदा: रोज़ शाम 7 बजे)'
                          : 'Schedule note'
                      }
                      className="min-h-[40px] w-full rounded-xl border border-[#d6c989] bg-white px-3 py-1.5 text-xs text-[#2c2822]"
                    />
                  </div>
                </div>

                <div className="hidden overflow-hidden rounded-xl border border-[#d6c989] bg-[#28241e] sm:flex sm:items-center sm:justify-center">
                  {liveId ? (
                    <img
                      src={getYouTubeThumbnailUrl(liveId)}
                      alt="Live stream preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="px-2 text-center text-[11px] font-medium text-[#d8d2c3]">
                      {lang === 'hi' ? 'लाइव प्रीव्यू' : 'No link'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 5 Video Slots */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2c2822]">
                <Video className="h-4 w-4 text-[#6e5900]" />
                <span>
                  {lang === 'hi'
                    ? '5 मुख्य YouTube वीडियो (क्रमशः चलेंगे)'
                    : '5 Featured YouTube Videos (Auto-cycling playlist)'}
                </span>
              </div>

              {videosDraft.map((item, idx) => {
                const vidId = extractYouTubeId(item.youtubeUrl || '');
                const invalid =
                  Boolean((item.youtubeUrl || '').trim()) && !vidId;
                return (
                  <div
                    key={item.id}
                    className="grid gap-3 rounded-2xl border border-[var(--line)] bg-white p-3.5 sm:grid-cols-[96px_1fr]"
                  >
                    <div className="flex aspect-video w-full overflow-hidden rounded-lg bg-[#28241e] sm:h-full">
                      {vidId ? (
                        <img
                          src={getYouTubeThumbnailUrl(vidId)}
                          alt={item.title.hi}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid w-full place-items-center text-xs font-bold text-[#d9c868]">
                          0{idx + 1}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="tabular-nums text-xs font-bold text-[#6e5900]">
                          {lang === 'hi' ? `वीडियो 0${idx + 1}` : `Video 0${idx + 1}`}
                        </span>
                        <input
                          type="text"
                          value={item.duration}
                          onChange={(e) =>
                            updateVideoField(idx, { duration: e.target.value })
                          }
                          placeholder="08:20"
                          aria-label={`Video ${idx + 1} duration`}
                          className="tabular-nums w-20 rounded-lg border border-[var(--line)] bg-[#fcfbf5] px-2 py-1 text-right text-xs text-[#2c2822]"
                        />
                      </div>

                      <input
                        type="text"
                        value={item.youtubeUrl || ''}
                        onChange={(e) =>
                          updateVideoField(idx, { youtubeUrl: e.target.value })
                        }
                        placeholder={
                          lang === 'hi'
                            ? 'YouTube वीडियो लिंक पेस्ट करें...'
                            : 'Paste YouTube URL...'
                        }
                        aria-label={`Video ${idx + 1} YouTube URL`}
                        className={`min-h-[38px] w-full rounded-lg border bg-[#fcfbf5] px-3 py-1.5 text-xs text-[#2c2822] ${
                          invalid ? 'border-[#a83838]' : 'border-[var(--line)]'
                        }`}
                      />

                      <input
                        type="text"
                        value={item.title.hi}
                        onChange={(e) =>
                          updateVideoField(idx, { titleHi: e.target.value })
                        }
                        placeholder={
                          lang === 'hi' ? 'वीडियो का शीर्षक' : 'Video title'
                        }
                        aria-label={`Video ${idx + 1} title`}
                        className="min-h-[36px] w-full rounded-lg border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-medium text-[#2c2822]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-[#e3b5b5] bg-[#fff4f4] px-3.5 py-2.5 text-xs font-semibold text-[#8c2727]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </p>
            )}
          </div>

          {/* Footer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-white px-6 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[#615b50] hover:bg-[#faf7e8] hover:text-[#2c2822]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-1.5 text-xs font-semibold text-[#433e36] hover:bg-[#faf7e8]"
              >
                {copiedConfig ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2d6920]" />
                    <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{lang === 'hi' ? 'JSON कॉपी करें' : 'Copy JSON'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-full border border-[var(--line)] px-4 py-2 text-xs font-semibold text-[#433e36] hover:bg-[#faf7e8]"
              >
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-full bg-[#2c2822] px-6 py-2 text-xs font-bold text-[#f1e135] hover:bg-[#1f1c17]"
              >
                {lang === 'hi' ? 'सेव करें और चलाएँ' : 'Save & Play'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
