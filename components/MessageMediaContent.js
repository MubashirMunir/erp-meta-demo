"use client";

import { useState, useEffect } from "react";
import {
  Play,
  Pause,
  Download,
  FileText,
  FileSpreadsheet,
  Maximize2,
  X,
  Film,
  Mic,
  Volume2,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
}

/* Realistic clean flat artwork for TCS Courier Slip */
function TcsSlipArtwork() {
  return (
    <div className="flex h-44 w-full flex-col justify-between bg-[#f8fafc] p-3.5 text-left text-slate-900 select-none">
      <div className="flex items-center justify-between border-b border-slate-300 pb-2">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#b91c1c] px-2 py-0.5 font-mono text-[11px] font-extrabold tracking-wider text-white">
            TCS
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Express Consignment Slip
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-slate-500">
          PK-HYD
        </span>
      </div>

      <div className="my-2 grid grid-cols-2 gap-2 text-[10.5px]">
        <div>
          <div className="text-[9px] font-semibold uppercase text-slate-500">
            Consignment #
          </div>
          <div className="font-mono font-bold text-slate-950">173021040917</div>
        </div>
        <div>
          <div className="text-[9px] font-semibold uppercase text-slate-500">
            Order Ref
          </div>
          <div className="font-mono font-bold text-slate-950">#60488976</div>
        </div>
        <div>
          <div className="text-[9px] font-semibold uppercase text-slate-500">
            Shipper / Return
          </div>
          <div className="font-semibold text-slate-800">Nadia Khan · Hyd</div>
        </div>
        <div>
          <div className="text-[9px] font-semibold uppercase text-slate-500">
            Destination
          </div>
          <div className="font-semibold text-slate-800">Motifz HQ · LHE</div>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-dashed border-slate-300 pt-2">
        <div className="flex h-6 items-end gap-[2px]">
          {[3, 1, 2, 1, 3, 2, 1, 2, 3, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 3, 1, 2].map(
            (w, idx) => (
              <span
                key={idx}
                style={{ width: `${w}px` }}
                className="h-full bg-slate-900"
              />
            )
          )}
        </div>
        <span className="rounded bg-[#e6f4f1] px-1.5 py-0.5 text-[9.5px] font-bold text-[#0f766e]">
          VERIFIED
        </span>
      </div>
    </div>
  );
}

/* Realistic clean flat artwork for Motifz Suit Ready Photo */
function SuitPhotoArtwork() {
  return (
    <div className="flex h-44 w-full flex-col justify-between bg-[#f4efe6] p-3.5 text-left text-slate-900 select-none">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#111827] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
          <Sparkles className="h-2.5 w-2.5 text-[#5eead4]" />
          Motifz QC Photo
        </span>
        <span className="shrink-0 rounded-full bg-[#0f766e] px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">
          #60488976
        </span>
      </div>

      <div className="my-auto flex items-center gap-3 rounded-xl border border-[#dfd5c5] bg-white p-3">
        <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-[#d6c7b0] bg-[#fbf7f0]">
          <span className="text-[10px] font-extrabold tracking-widest text-[#0f766e]">
            MTF
          </span>
          <span className="mt-1 h-0.5 w-7 bg-[#b45309]" />
          <span className="mt-1 text-[8px] font-semibold uppercase text-slate-500">
            3PC Lawn
          </span>
        </div>
        <div className="min-w-0">
          <div className="truncate text-[12px] font-bold text-slate-900">
            Ivory Gold Embroidered 3PC
          </div>
          <div className="mt-0.5 text-[10.5px] text-slate-600">
            Complaint Replacement · Pressed &amp; Inspected
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-[#0f766e]">
            <CheckCircle2 className="h-3 w-3" />
            Ready for Dispatch Packing
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-medium text-slate-600">
        <span>1200 × 900 · Studio Desk 02</span>
        <span className="font-mono font-semibold text-slate-800">412 KB</span>
      </div>
    </div>
  );
}

/* Realistic clean flat artwork for QC Video Thumbnail */
function QcVideoThumbnail({ durationLabel, size }) {
  return (
    <div className="relative flex h-44 w-full flex-col justify-between bg-[#1e293b] p-3.5 text-white select-none">
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-0.5 font-semibold text-white">
          <Film className="h-3 w-3 text-[#2dd4bf]" />
          QC Camera · Desk 04
        </span>
        <span className="rounded-full bg-[#0f766e] px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">
          1080p
        </span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0f766e] shadow-lg transition-transform group-hover:scale-105">
          <Play className="ml-0.5 h-5.5 w-5.5 fill-current" />
        </div>
        <span className="mt-2 text-[11px] font-semibold text-slate-200">
          Motifz 3PC Ivory Gold · Inspection
        </span>
      </div>

      <div className="flex items-center justify-between text-[10.5px]">
        <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-0.5 font-mono font-semibold text-white">
          <Play className="h-2.5 w-2.5 fill-current" />
          {durationLabel || "0:18"}
        </span>
        <span className="rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-slate-200">
          {size || "4.2 MB"}
        </span>
      </div>
    </div>
  );
}

/* Full-width Quoted Reply Preview (works inside bubbles AND in composer bar) */
export function QuotedReplyBlock({
  replyTo,
  isOutbound = false,
  inComposer = false,
  onClick,
  onCancel,
}) {
  if (!replyTo) return null;

  const rType = replyTo.type || "text";
  const rMedia = replyTo.media || {};

  const renderSummaryLine = () => {
    if (rType === "image") {
      return (
        <span className="flex items-center gap-1.5 truncate">
          <ImageIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {replyTo.text ? `Photo · ${replyTo.text}` : rMedia.title || "Photo"}
          </span>
        </span>
      );
    }
    if (rType === "video") {
      return (
        <span className="flex items-center gap-1.5 truncate">
          <Film className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            Video ({rMedia.durationLabel || "0:18"})
            {replyTo.text ? ` · ${replyTo.text}` : ""}
          </span>
        </span>
      );
    }
    if (rType === "document") {
      return (
        <span className="flex items-center gap-1.5 truncate">
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-medium">
            {rMedia.fileName || "Document.pdf"}
          </span>
        </span>
      );
    }
    if (rType === "voice") {
      return (
        <span className="flex items-center gap-1.5 truncate">
          <Mic className="h-3.5 w-3.5 shrink-0" />
          <span>Voice message ({rMedia.durationLabel || "0:14"})</span>
        </span>
      );
    }
    return <span className="line-clamp-2">{replyTo.text}</span>;
  };

  const renderMiniThumb = () => {
    if (rType === "image") {
      if (rMedia.objectUrl) {
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={rMedia.objectUrl}
            alt="Quoted photo"
            className="h-11 w-11 shrink-0 rounded-lg object-cover"
          />
        );
      }
      return (
        <div
          className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg border text-[8px] font-bold ${
            rMedia.previewKind === "suit-photo"
              ? "border-[#dfd5c5] bg-[#f4efe6] text-[#0f766e]"
              : "border-slate-300 bg-[#f8fafc] text-[#b91c1c]"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          <span className="mt-0.5 uppercase">
            {rMedia.previewKind === "suit-photo" ? "MTF" : "TCS"}
          </span>
        </div>
      );
    }

    if (rType === "video") {
      return (
        <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-[#1e293b] text-white">
          <Play className="h-4 w-4 fill-current text-[#2dd4bf]" />
          <span className="mt-0.5 font-mono text-[8px]">
            {rMedia.durationLabel || "0:18"}
          </span>
        </div>
      );
    }

    if (rType === "document") {
      return (
        <div
          className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg font-bold ${
            isOutbound && !inComposer
              ? "bg-white text-[#0f766e]"
              : "bg-rose-600 text-white"
          }`}
        >
          <FileText className="h-4 w-4" />
          <span className="mt-0.5 font-mono text-[8px]">
            {(rMedia.fileType || "PDF").slice(0, 4)}
          </span>
        </div>
      );
    }

    if (rType === "voice") {
      return (
        <div
          className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg ${
            isOutbound && !inComposer
              ? "bg-white/15 text-white"
              : "bg-[#e6f4f1] text-[#0f766e]"
          }`}
        >
          <Mic className="h-4 w-4" />
          <span className="mt-0.5 font-mono text-[8px] font-bold">
            {rMedia.durationLabel || "0:14"}
          </span>
        </div>
      );
    }

    return null;
  };

  const containerStyle = inComposer
    ? "w-full border-l-4 border-[#0f766e] bg-[#f0f2f5] text-slate-900"
    : isOutbound
    ? "mb-2 w-full border-l-4 border-[#5eead4] bg-black/20 text-white hover:bg-black/25"
    : "mb-2 w-full border-l-4 border-[#0f766e] bg-[#f0f2f5] text-slate-900 hover:bg-slate-200/75";

  const Wrapper = onClick && !inComposer ? "button" : "div";

  return (
    <Wrapper
      type={Wrapper === "button" ? "button" : undefined}
      onClick={Wrapper === "button" ? onClick : undefined}
      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${containerStyle} ${
        Wrapper === "button" ? "cursor-pointer" : ""
      }`}
    >
      <div className="min-w-0 flex-1">
        <div
          className={`truncate text-[11px] font-bold ${
            isOutbound && !inComposer ? "text-[#99f6e4]" : "text-[#0f766e]"
          }`}
        >
          {replyTo.senderName}
        </div>
        <div
          className={`mt-0.5 text-[11.5px] leading-snug ${
            isOutbound && !inComposer ? "text-white/90" : "text-slate-700"
          }`}
        >
          {renderSummaryLine()}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {renderMiniThumb()}
        {inComposer && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel reply"
            className="flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-300/70 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </Wrapper>
  );
}

export function ImageMessage({ media, isOutbound, onPreview }) {
  return (
    <div className="mb-1.5 w-full">
      <button
        type="button"
        onClick={onPreview}
        className={`group relative block w-full overflow-hidden rounded-xl border transition-opacity cursor-pointer ${
          isOutbound ? "border-white/20" : "border-slate-200"
        }`}
      >
        {media?.objectUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.objectUrl}
            alt={media.title || "Attached image"}
            className="max-h-64 w-full object-cover"
          />
        ) : media?.previewKind === "suit-photo" ? (
          <SuitPhotoArtwork />
        ) : (
          <TcsSlipArtwork />
        )}

        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-slate-950/65 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}

export function VideoMessage({ media, isOutbound, onPreview }) {
  return (
    <div className="mb-1.5 w-full">
      <button
        type="button"
        onClick={onPreview}
        className={`group relative block w-full overflow-hidden rounded-xl border text-left cursor-pointer ${
          isOutbound ? "border-white/20" : "border-slate-200"
        }`}
      >
        {media?.objectUrl ? (
          <div className="relative w-full bg-slate-950">
            <video
              src={media.objectUrl}
              className="max-h-56 w-full object-cover opacity-85"
              muted
              playsInline
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0f766e] shadow-lg transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-5.5 w-5.5 fill-current" />
              </span>
            </div>
            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-white">
              <Film className="h-3 w-3" />
              {media.durationLabel || "Video"} · {media.size || "MP4"}
            </span>
          </div>
        ) : (
          <QcVideoThumbnail
            durationLabel={media?.durationLabel}
            size={media?.size}
          />
        )}
      </button>
    </div>
  );
}

export function DocumentMessage({ media, isOutbound, onDownload }) {
  const fileType = (media?.fileType || "PDF").toUpperCase();
  const isSpreadsheet = fileType === "XLSX" || fileType === "CSV";
  const DocIcon = isSpreadsheet ? FileSpreadsheet : FileText;

  return (
    <div
      className={`mb-1.5 flex w-full items-center gap-3 rounded-xl border p-2.5 ${
        isOutbound
          ? "border-white/20 bg-black/20 text-white"
          : "border-slate-200 bg-slate-100 text-slate-900"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl font-bold ${
          isOutbound
            ? "bg-white text-[#0f766e]"
            : fileType === "PDF"
            ? "bg-rose-600 text-white"
            : isSpreadsheet
            ? "bg-emerald-700 text-white"
            : "bg-[#0f766e] text-white"
        }`}
      >
        <DocIcon className="h-4.5 w-4.5" />
      </div>

      <div className="min-w-0 flex-1">
        <div
          className={`truncate text-[12.5px] font-bold ${
            isOutbound ? "text-white" : "text-slate-950"
          }`}
        >
          {media?.fileName || "Document.pdf"}
        </div>
        <div
          className={`mt-0.5 flex items-center gap-1.5 text-[11px] ${
            isOutbound ? "text-[#ccfbf1]" : "text-slate-600"
          }`}
        >
          {media?.pages && (
            <>
              <span>{media.pages}</span>
              <span>·</span>
            </>
          )}
          <span>{media?.size || "256 KB"}</span>
          <span>·</span>
          <span className="font-mono font-semibold">{fileType}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDownload(media)}
        title={`Download ${media?.fileName || "document"}`}
        aria-label={`Download ${media?.fileName || "document"}`}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
          isOutbound
            ? "border-white/30 bg-white/15 text-white hover:bg-white/25"
            : "border-slate-300 bg-white text-slate-700 hover:border-[#0f766e] hover:bg-[#e6f4f1] hover:text-[#0f766e]"
        }`}
      >
        <Download className="h-4 w-4" />
      </button>
    </div>
  );
}

export function VoiceNoteMessage({ media, isOutbound }) {
  const durationSec = media?.durationSec || 14;
  const rawWaveform = media?.waveform || [
    28, 45, 72, 54, 88, 94, 62, 40, 74, 92, 80, 50, 66, 86, 68, 42, 58, 78, 60,
    36, 48, 30,
  ];

  // Expand to 38 crisp 2px WhatsApp-style waveform lines
  const barCount = 38;
  const waveform = Array.from({ length: barCount }, (_, i) => {
    const pos = (i / (barCount - 1)) * (rawWaveform.length - 1);
    const low = Math.floor(pos);
    const high = Math.min(rawWaveform.length - 1, Math.ceil(pos));
    const t = pos - low;
    return Math.round(rawWaveform[low] * (1 - t) + rawWaveform[high] * t);
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.2 * speed;
        if (next >= durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying, speed, durationSec]);

  const progressRatio = durationSec > 0 ? elapsed / durationSec : 0;

  const cycleSpeed = () => {
    setSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  return (
    <div className="flex w-full items-center gap-2.5 py-0.5">
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
        className={`flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer ${
          isOutbound
            ? "bg-white text-[#0f766e] hover:bg-[#e6f4f1]"
            : "bg-[#0f766e] text-white hover:bg-[#0d5e58]"
        }`}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 fill-current" />
        ) : (
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div
          className="flex h-7 w-full items-center justify-between cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.min(
              1,
              Math.max(0, (e.clientX - rect.left) / rect.width)
            );
            setElapsed(ratio * durationSec);
          }}
        >
          {waveform.map((heightPct, index) => {
            const barRatio = (index + 1) / waveform.length;
            const isPlayed = barRatio <= progressRatio;
            return (
              <span
                key={index}
                style={{ height: `${Math.max(18, heightPct)}%` }}
                className={`w-[2px] shrink-0 rounded-full transition-colors ${
                  isOutbound
                    ? isPlayed
                      ? "bg-white"
                      : "bg-white/45"
                    : isPlayed
                    ? "bg-[#0f766e]"
                    : "bg-slate-300"
                }`}
              />
            );
          })}
        </div>

        <div
          className={`mt-1 flex items-center justify-between text-[10.5px] font-medium ${
            isOutbound ? "text-[#ccfbf1]" : "text-slate-600"
          }`}
        >
          <span className="inline-flex items-center gap-1 font-mono tabular-nums">
            <Mic className="h-3 w-3" />
            {isPlaying || elapsed > 0
              ? formatSeconds(elapsed)
              : media?.durationLabel || formatSeconds(durationSec)}
          </span>

          <button
            type="button"
            onClick={cycleSpeed}
            title="Change playback speed"
            className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold transition-colors cursor-pointer ${
              isOutbound
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-slate-200/80 text-slate-800 hover:bg-slate-300/80"
            }`}
          >
            {speed}x
          </button>
        </div>
      </div>
    </div>
  );
}

export function MediaLightboxModal({ message, onClose, onDownload }) {
  const [videoPlaying, setVideoPlaying] = useState(false);

  if (!message) return null;
  const isVideo = message.type === "video";
  const media = message.media || {};

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={media.title || "Media preview"}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-[#111827] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="min-w-0">
            <div className="truncate text-[14px] font-bold text-white">
              {media.title || (isVideo ? "Video Attachment" : "Image Attachment")}
            </div>
            <div className="mt-0.5 text-[11.5px] text-slate-400">
              Sent by {message.senderName} · {message.dateGroup} at {message.time}
              {media.size ? ` · ${media.size}` : ""}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDownload(media)}
              title="Download media"
              aria-label="Download media"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:border-[#0f766e] hover:bg-[#0f766e] hover:text-white cursor-pointer"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:bg-slate-700 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex min-h-[320px] items-center justify-center bg-[#0b101b] p-6">
          {isVideo ? (
            media.objectUrl ? (
              <video
                src={media.objectUrl}
                controls
                autoPlay
                className="max-h-[60vh] w-full rounded-xl bg-black"
              />
            ) : (
              <div className="flex w-full max-w-lg flex-col justify-between rounded-2xl border border-slate-700 bg-[#1e293b] p-6 text-white">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 font-semibold">
                    <Film className="h-3.5 w-3.5 text-[#2dd4bf]" />
                    Motifz Quality Inspection · #60488976
                  </span>
                  <span className="font-mono text-slate-300">
                    {media.durationLabel || "0:18"}
                  </span>
                </div>

                <div className="my-10 flex flex-col items-center justify-center text-center">
                  <button
                    type="button"
                    onClick={() => setVideoPlaying((prev) => !prev)}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f766e] text-white shadow-xl transition-transform hover:scale-105 cursor-pointer"
                  >
                    {videoPlaying ? (
                      <Pause className="h-7 w-7 fill-current" />
                    ) : (
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    )}
                  </button>
                  <p className="mt-4 text-[13.5px] font-semibold text-slate-100">
                    {videoPlaying
                      ? "Playing QC Suit Inspection preview..."
                      : "Click play to preview QC video"}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-[#5eead4]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Embroidery &amp; stitching passed final dispatch check
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-700">
                    <div
                      className={`h-full rounded-full bg-[#2dd4bf] transition-all duration-1000 ${
                        videoPlaying ? "w-2/3" : "w-1/6"
                      }`}
                    />
                  </div>
                  <Volume2 className="h-4 w-4 text-slate-300" />
                </div>
              </div>
            )
          ) : media.objectUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={media.objectUrl}
              alt={media.title || "Image preview"}
              className="max-h-[65vh] max-w-full rounded-xl object-contain"
            />
          ) : (
            <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-600 shadow-2xl">
              {media.previewKind === "suit-photo" ? (
                <SuitPhotoArtwork />
              ) : (
                <TcsSlipArtwork />
              )}
            </div>
          )}
        </div>

        {message.text && (
          <div className="border-t border-slate-800 px-5 py-3 text-[13px] text-slate-200">
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
}
