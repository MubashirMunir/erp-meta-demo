"use client";

import { useState, useRef, useEffect } from "react";
import {
  Clock,
  UserPlus,
  Undo2,
  CheckCircle2,
  MoreVertical,
  Paperclip,
  Mic,
  Send,
  CheckCheck,
  AlertCircle,
  Lock,
  MessageSquareDashed,
  Sparkles,
  X,
  ChevronRight,
  Users,
  Tag,
  ShoppingBag,
  FileDown,
  GitBranch,
  Activity,
  ShieldCheck,
  Image as ImageIcon,
  Film,
  FileText,
  Trash2,
  Reply,
} from "lucide-react";
import { AGENTS, QUICK_REPLIES } from "@/data/mockWorkspaceData";
import {
  ImageMessage,
  VideoMessage,
  DocumentMessage,
  VoiceNoteMessage,
  QuotedReplyBlock,
  MediaLightboxModal,
} from "@/components/MessageMediaContent";

const AVATAR_TONES = {
  primary: "bg-[#0f766e] text-white",
  indigo: "bg-[#3730a3] text-white",
  sky: "bg-[#0369a1] text-white",
  amber: "bg-[#b45309] text-white",
  rose: "bg-[#be123c] text-white",
  violet: "bg-[#6d28d9] text-white",
  slate: "bg-[#334155] text-white",
};

function formatFileSize(bytes) {
  if (!bytes) return "120 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatRecTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export default function ChatThreadPanel({
  conversation,
  currentUser,
  detailsOpen,
  onToggleDetails,
  onOpenToolModal,
  onAssignToMe,
  onReleaseToPool,
  onMarkResolved,
  onReassignAgent,
  onChangeStatus,
  onSendMessage,
  onCloseSelection,
  onShowToast,
}) {
  const [draft, setDraft] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [highlightedMsgId, setHighlightedMsgId] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [assignSubOpen, setAssignSubOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [lightboxMessage, setLightboxMessage] = useState(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  const menuRef = useRef(null);
  const templatesRef = useRef(null);
  const attachRef = useRef(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const docInputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
        setAssignSubOpen(false);
      }
      if (templatesRef.current && !templatesRef.current.contains(e.target)) {
        setTemplatesOpen(false);
      }
      if (attachRef.current && !attachRef.current.contains(e.target)) {
        setAttachOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [conversation?.id, conversation?.messages?.length]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setRecordSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  const isAssignedToMe =
    conversation && conversation.assignedTo === currentUser.name;
  const canReply =
    Boolean(conversation) &&
    isAssignedToMe &&
    conversation.status === "OPEN";

  const activeReply =
    replyingTo && replyingTo.conversationId === conversation?.id
      ? replyingTo
      : null;

  const startReply = (msg) => {
    setReplyingTo({
      conversationId: conversation.id,
      id: msg.id,
      senderName: msg.senderName,
      type: msg.type || "text",
      text: msg.text || "",
      media: msg.media || null,
    });
    setTimeout(() => textareaRef.current?.focus(), 30);
  };

  const scrollToMessage = (targetId) => {
    if (!targetId) return;
    const el = document.getElementById(`msg-${targetId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setHighlightedMsgId(targetId);
      setTimeout(() => {
        setHighlightedMsgId((prev) => (prev === targetId ? null : prev));
      }, 1500);
    }
  };

  const buildReplyPayload = () =>
    activeReply
      ? {
          id: activeReply.id,
          senderName: activeReply.senderName,
          type: activeReply.type,
          text: activeReply.text,
          media: activeReply.media,
        }
      : null;

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!canReply || !draft.trim()) return;
    onSendMessage(conversation.id, {
      type: "text",
      text: draft.trim(),
      replyTo: buildReplyPayload(),
    });
    setDraft("");
    setReplyingTo(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileSelected = (kind, event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !conversation || !canReply) return;

    const objectUrl = URL.createObjectURL(file);
    const size = formatFileSize(file.size);
    const replyTo = buildReplyPayload();

    if (kind === "image") {
      onSendMessage(conversation.id, {
        type: "image",
        text: draft.trim() || "",
        replyTo,
        media: {
          title: file.name,
          size,
          objectUrl,
        },
      });
      setDraft("");
      setReplyingTo(null);
      onShowToast(`Sent image ${file.name}`);
    } else if (kind === "video") {
      onSendMessage(conversation.id, {
        type: "video",
        text: draft.trim() || "",
        replyTo,
        media: {
          title: file.name,
          durationLabel: "0:12",
          size,
          objectUrl,
        },
      });
      setDraft("");
      setReplyingTo(null);
      onShowToast(`Sent video ${file.name}`);
    } else if (kind === "document") {
      const ext = file.name.split(".").pop()?.toUpperCase() || "DOC";
      onSendMessage(conversation.id, {
        type: "document",
        text: draft.trim() || "",
        replyTo,
        media: {
          fileName: file.name,
          fileType: ext,
          size,
          objectUrl,
        },
      });
      setDraft("");
      setReplyingTo(null);
      onShowToast(`Sent document ${file.name}`);
    }
    setAttachOpen(false);
  };

  const handleSendVoiceNote = () => {
    if (!conversation || !canReply) return;
    const secs = Math.max(1, recordSeconds);
    onSendMessage(conversation.id, {
      type: "voice",
      text: "",
      replyTo: buildReplyPayload(),
      media: {
        durationSec: secs,
        durationLabel: formatRecTime(secs),
        waveform: [
          32, 58, 76, 44, 88, 95, 64, 48, 82, 70, 52, 90, 68, 42, 74, 84, 56,
          62, 78, 46, 38, 28,
        ],
      },
    });
    setIsRecording(false);
    setRecordSeconds(0);
    setReplyingTo(null);
    onShowToast(`Sent voice note (${formatRecTime(secs)})`);
  };

  const handleDownloadMedia = (media) => {
    const fileName = media?.fileName || media?.title || "attachment";
    if (media?.objectUrl) {
      const a = document.createElement("a");
      a.href = media.objectUrl;
      a.download = fileName;
      a.click();
    }
    onShowToast(`Downloading ${fileName}...`);
  };

  const groupedMessages = [];
  if (conversation?.messages) {
    let lastDate = null;
    for (const msg of conversation.messages) {
      if (msg.dateGroup !== lastDate) {
        groupedMessages.push({
          type: "date",
          label: msg.dateGroup,
          key: `date-${msg.dateGroup}-${msg.id}`,
        });
        lastDate = msg.dateGroup;
      }
      groupedMessages.push({ type: "message", data: msg, key: msg.id });
    }
  }

  // Empty State — Large WhatsApp-Style Icon & Typography, No White Card Background
  if (!conversation) {
    return (
      <section className="flex h-full min-w-0 flex-1 flex-col bg-white">
        <div className="flex h-[62px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-full bg-[#0f766e] text-[12px] font-bold text-white">
              WA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[14px] font-bold text-slate-900">
                  Select a conversation
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  <Clock className="h-3 w-3 text-slate-500" />
                  24h window: —
                </span>
              </div>
              <p className="mt-0.5 text-[11.5px] text-slate-500">
                — · Assigned to: —
              </p>
            </div>
          </div>
        </div>

        <div className="chat-canvas-pattern flex flex-1 flex-col items-center justify-center p-10 text-center">
          <div className="flex max-w-lg flex-col items-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e6f4f1] text-[#0f766e]">
              <MessageSquareDashed className="h-12 w-12 stroke-[1.75]" />
            </div>
            <h3 className="mt-6 text-[30px] font-semibold tracking-tight text-slate-800">
              Select a conversation to begin
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Choose a thread from the sidebar to review WhatsApp messages,
              inspect linked ERP orders, and respond within the 24-hour window.
            </p>
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-200/80 bg-white px-4 py-3">
          <div className="flex items-center gap-2 opacity-55">
            <button
              type="button"
              disabled
              aria-label="Attach document"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled
              aria-label="Record voice note"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
            >
              <Mic className="h-4 w-4" />
            </button>
            <div className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-[12.5px] text-slate-400">
              Select a conversation to compose a message
            </div>
            <button
              type="button"
              disabled
              aria-label="Send message"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f766e]/40 text-white cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-slate-500">
            <span>Select a conversation.</span>
            <span className="font-mono tabular-nums">0 / 4096</span>
          </div>
        </div>
      </section>
    );
  }

  const avatarTone = AVATAR_TONES[conversation.avatarTone] || AVATAR_TONES.primary;

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col bg-white">
      {/* Hidden native file inputs for Image / Video / Document */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileSelected("image", e)}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => handleFileSelected("video", e)}
      />
      <input
        ref={docInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
        className="hidden"
        onChange={(e) => handleFileSelected("document", e)}
      />

      {/* Clean Single-Row Active Chat Header */}
      <div className="flex h-[62px] shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            className={`flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${avatarTone}`}
          >
            {conversation.initials}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-[14.5px] font-bold tracking-tight text-slate-950">
                {conversation.customerName}
              </h2>

              <span
                className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                  conversation.status === "OPEN"
                    ? "bg-slate-200/80 text-slate-800"
                    : conversation.status === "RESOLVED"
                    ? "bg-[#e6f4f1] text-[#0f766e]"
                    : "bg-slate-200/80 text-slate-600"
                }`}
              >
                {conversation.status}
              </span>

              <span
                className={`hidden shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold md:inline-flex ${
                  conversation.windowActive
                    ? "bg-[#e6f4f1] text-[#0f766e]"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                <Clock className="h-3 w-3" />
                <span className="hidden xl:inline">24h window ·</span>{" "}
                {conversation.windowRemaining}
              </span>
            </div>

            <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-slate-600">
              <span className="font-mono font-medium text-slate-700">
                {conversation.phone}
              </span>
              <span className="text-slate-300">·</span>
              <span className="truncate">
                Assigned to:{" "}
                <strong className="font-semibold text-slate-800">
                  {conversation.assignedTo || "Unassigned (Pool)"}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right Header Controls: Circular Order Details Toggle + Circular Vertical Dots */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleDetails}
            title={
              detailsOpen
                ? "Hide customer & order details"
                : "Show customer & order details"
            }
            aria-label={
              detailsOpen
                ? "Hide customer & order details"
                : "Show customer & order details"
            }
            aria-expanded={detailsOpen}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              detailsOpen
                ? "border-[#0f766e] bg-[#0f766e] text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#0f766e] hover:bg-[#e6f4f1] hover:text-[#0f766e]"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {conversation.order && !detailsOpen && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-white bg-[#0f766e]" />
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                if (menuOpen) setAssignSubOpen(false);
              }}
              title="Conversation actions & tools"
              aria-label="Conversation actions & tools"
              aria-expanded={menuOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                menuOpen
                  ? "border-[#0f766e] bg-[#e6f4f1] text-[#0f766e]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              <MoreVertical className="h-4.5 w-4.5" />
            </button>

            {menuOpen && (
              <div className="custom-scrollbar absolute right-0 top-full z-40 mt-2 max-h-[80vh] w-68 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/15">
                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Quick Actions
                </div>

                <button
                  type="button"
                  disabled={isAssignedToMe}
                  onClick={() => {
                    onAssignToMe(conversation.id);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold transition-colors ${
                    isAssignedToMe
                      ? "bg-[#e6f4f1]/60 text-[#0f766e] cursor-default"
                      : "text-[#0f766e] hover:bg-[#e6f4f1] cursor-pointer"
                  }`}
                >
                  <UserPlus className="h-4 w-4 shrink-0" />
                  <span>{isAssignedToMe ? "Assigned to you" : "Assign to me"}</span>
                </button>

                <button
                  type="button"
                  disabled={conversation.inPool && !conversation.assignedTo}
                  onClick={() => {
                    onReleaseToPool(conversation.id);
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Undo2 className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>Release to Pool</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onMarkResolved(conversation.id);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    conversation.status === "RESOLVED"
                      ? "text-[#0f766e] hover:bg-[#e6f4f1]"
                      : "text-rose-700 hover:bg-rose-50"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {conversation.status === "RESOLVED"
                      ? "Reopen Chat"
                      : "Mark Resolved"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAssignSubOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 shrink-0 text-slate-500" />
                    <span>Assignment / Status</span>
                  </span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-150 ${
                      assignSubOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {assignSubOpen && (
                  <div className="my-1 space-y-1 rounded-xl bg-slate-50 p-1.5">
                    <div className="px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                      Assign Agent
                    </div>
                    {AGENTS.map((agent) => {
                      const active = conversation.assignedTo === agent.name;
                      return (
                        <button
                          key={agent.id}
                          type="button"
                          onClick={() => {
                            onReassignAgent(conversation.id, agent.name);
                            setMenuOpen(false);
                            setAssignSubOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11.5px] transition-colors cursor-pointer ${
                            active
                              ? "bg-[#e6f4f1] font-semibold text-[#0f766e]"
                              : "text-slate-800 hover:bg-white"
                          }`}
                        >
                          <span className="truncate">{agent.name}</span>
                          <span className="font-mono text-[10px] text-slate-500">
                            {agent.activeChats}
                          </span>
                        </button>
                      );
                    })}

                    <div className="my-1 border-t border-slate-200/80" />
                    <div className="flex items-center gap-1 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                      <Tag className="h-2.5 w-2.5" />
                      Status
                    </div>
                    <div className="grid grid-cols-3 gap-1 px-1">
                      {["OPEN", "RESOLVED", "CLOSED"].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => {
                            onChangeStatus(conversation.id, st);
                            setMenuOpen(false);
                            setAssignSubOpen(false);
                          }}
                          className={`rounded-full py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                            conversation.status === st
                              ? "bg-[#0f766e] text-white"
                              : "bg-white text-slate-700 hover:bg-slate-200/70"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="my-1.5 border-t border-slate-100" />

                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Conversation Tools
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onOpenToolModal("export");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-[#e6f4f1]/60 hover:text-[#0f766e] cursor-pointer"
                >
                  <FileDown className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>Export conversation PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenToolModal("related");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-[#e6f4f1]/60 hover:text-[#0f766e] cursor-pointer"
                >
                  <GitBranch className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>Related chats &amp; orders</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenToolModal("diagnostics");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-[#e6f4f1]/60 hover:text-[#0f766e] cursor-pointer"
                >
                  <Activity className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>Message diagnostics</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenToolModal("safety");
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-slate-800 transition-colors hover:bg-[#e6f4f1]/60 hover:text-[#0f766e] cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0f766e]" />
                  <span>Contact safety</span>
                </button>

                <div className="my-1.5 border-t border-slate-100" />

                <button
                  type="button"
                  onClick={() => {
                    onCloseSelection();
                    setMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-1.5 text-left text-[12px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 shrink-0" />
                  <span>Close conversation</span>
                </button>

                <div className="mt-1.5 flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[10.5px] text-slate-600">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0f766e]" />
                  <span>Contact safety is checked before sending.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Message Canvas — Full Width; Text Bubbles 50% Max; Media Bubbles 30% / 360px */}
      <div className="chat-canvas-pattern custom-scrollbar flex-1 overflow-y-auto px-5 py-5 lg:px-7">
        <div className="flex w-full flex-col gap-2.5">
          {groupedMessages.map((item) => {
            if (item.type === "date") {
              return (
                <div key={item.key} className="my-2 flex justify-center">
                  <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-slate-600 shadow-2xs">
                    {item.label}
                  </span>
                </div>
              );
            }

            const msg = item.data;
            const isOutbound = msg.direction === "outbound";
            const msgType = msg.type || "text";
            const isMediaBubble =
              msgType === "image" ||
              msgType === "video" ||
              msgType === "voice" ||
              msgType === "document";
            const isHighlighted = highlightedMsgId === msg.id;

            const bubbleWidthClass = isMediaBubble
              ? "w-[30%] min-w-[300px] max-w-[360px]"
              : msg.replyTo
              ? "max-w-[50%] min-w-[260px]"
              : "max-w-[50%]";

            return (
              <div
                id={`msg-${msg.id}`}
                key={item.key}
                className={`group flex items-center gap-2 ${
                  isOutbound ? "justify-end" : "justify-start"
                }`}
              >
                {/* Hover Reply Button on LEFT for Outbound Bubbles */}
                {isOutbound && (
                  <button
                    type="button"
                    onClick={() => startReply(msg)}
                    title="Reply to message"
                    aria-label="Reply to message"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 opacity-0 shadow-2xs transition-all hover:border-[#0f766e] hover:bg-[#e6f4f1] hover:text-[#0f766e] group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                  >
                    <Reply className="h-3.5 w-3.5" />
                  </button>
                )}

                <div
                  className={`${bubbleWidthClass} rounded-2xl px-3.5 py-2.5 shadow-xs transition-all ${
                    isOutbound
                      ? "rounded-tr-sm bg-[#0f766e] text-white"
                      : "rounded-tl-sm border border-slate-200/90 bg-white text-slate-900"
                  } ${
                    isHighlighted
                      ? "ring-2 ring-[#0f766e] ring-offset-2 ring-offset-[#f6f5f0]"
                      : ""
                  }`}
                >
                  {isOutbound && (
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold text-[#ccfbf1]">
                        {msg.senderName}
                      </span>
                      {msg.templateName && (
                        <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[9.5px] font-medium text-white">
                          Template
                        </span>
                      )}
                    </div>
                  )}

                  {/* Full-Width Quoted Reply Section Inside Bubble */}
                  {msg.replyTo && (
                    <QuotedReplyBlock
                      replyTo={msg.replyTo}
                      isOutbound={isOutbound}
                      onClick={() => scrollToMessage(msg.replyTo.id)}
                    />
                  )}

                  {/* Rich Media Payload Rendering (Full Width of Bubble) */}
                  {msgType === "image" && (
                    <ImageMessage
                      media={msg.media}
                      isOutbound={isOutbound}
                      onPreview={() => setLightboxMessage(msg)}
                    />
                  )}

                  {msgType === "video" && (
                    <VideoMessage
                      media={msg.media}
                      isOutbound={isOutbound}
                      onPreview={() => setLightboxMessage(msg)}
                    />
                  )}

                  {msgType === "document" && (
                    <DocumentMessage
                      media={msg.media}
                      isOutbound={isOutbound}
                      onDownload={handleDownloadMedia}
                    />
                  )}

                  {msgType === "voice" && (
                    <VoiceNoteMessage media={msg.media} isOutbound={isOutbound} />
                  )}

                  {/* Text or Media Caption */}
                  {msg.text && (
                    <p
                      className={`whitespace-pre-wrap text-[13.5px] leading-relaxed ${
                        isOutbound ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {msg.text}
                    </p>
                  )}

                  {/* Timestamp & Delivery Tick */}
                  <div
                    className={`mt-1.5 flex items-center justify-end gap-1.5 text-[10.5px] ${
                      isOutbound ? "text-[#ccfbf1]" : "text-slate-500"
                    }`}
                  >
                    <span className="tabular-nums">{msg.time}</span>
                    {isOutbound && (
                      <span
                        className={`inline-flex items-center gap-0.5 font-medium ${
                          msg.status === "Failed"
                            ? "text-rose-200"
                            : "text-[#99f6e4]"
                        }`}
                      >
                        {msg.status === "Failed" ? (
                          <AlertCircle className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCheck className="h-3.5 w-3.5" />
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {/* Hover Reply Button on RIGHT for Inbound Bubbles */}
                {!isOutbound && (
                  <button
                    type="button"
                    onClick={() => startReply(msg)}
                    title="Reply to message"
                    aria-label="Reply to message"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 opacity-0 shadow-2xs transition-all hover:border-[#0f766e] hover:bg-[#e6f4f1] hover:text-[#0f766e] group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                  >
                    <Reply className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Composer Footer — Full-Width Quoted Reply Banner + Attach Menu + Live Voice Recorder */}
      <div className="shrink-0 border-t border-slate-200/80 bg-white px-4 pb-3 pt-2.5">
        {!canReply && (
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-[12px] text-amber-950">
            <div className="flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 shrink-0 text-amber-700" />
              <span>
                {conversation.status !== "OPEN" ? (
                  <>
                    This conversation is <strong>{conversation.status}</strong>. Reopen it to reply.
                  </>
                ) : (
                  <>
                    <strong>Read only.</strong> Assign this chat to yourself before replying.
                  </>
                )}
              </span>
            </div>
            {conversation.status === "OPEN" ? (
              <button
                type="button"
                onClick={() => onAssignToMe(conversation.id)}
                className="rounded-full bg-[#0f766e] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#0d5e58] cursor-pointer"
              >
                Assign to me
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeStatus(conversation.id, "OPEN")}
                className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Reopen thread
              </button>
            )}
          </div>
        )}

        {/* Full-Width Composer Quoted Reply Bar (adapts to Image / Video / Document / Voice / Text) */}
        {activeReply && (
          <div className="mb-2.5 w-full">
            <QuotedReplyBlock
              replyTo={activeReply}
              inComposer
              onCancel={() => setReplyingTo(null)}
            />
          </div>
        )}

        {isRecording ? (
          <div className="flex items-center justify-between gap-3 rounded-full border border-rose-200 bg-rose-50/70 px-3 py-1.5">
            <div className="flex items-center gap-2.5 pl-1.5">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-600" />
              <span className="font-mono text-[13px] font-bold tabular-nums text-rose-700">
                {formatRecTime(recordSeconds)}
              </span>
              <span className="text-[12px] font-medium text-slate-700">
                Recording voice note...
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsRecording(false);
                  setRecordSeconds(0);
                  onShowToast("Voice note discarded.");
                }}
                title="Discard recording"
                aria-label="Discard recording"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-600 transition-colors hover:bg-rose-100 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleSendVoiceNote}
                title="Send voice note"
                aria-label="Send voice note"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f766e] text-white transition-colors hover:bg-[#0d5e58] cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <div className="flex shrink-0 items-center gap-1.5">
              <div className="relative" ref={attachRef}>
                <button
                  type="button"
                  disabled={!canReply}
                  onClick={() => setAttachOpen((prev) => !prev)}
                  title="Attach image, video, or document"
                  aria-label="Attach image, video, or document"
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${
                    attachOpen
                      ? "border-[#0f766e] bg-[#e6f4f1] text-[#0f766e]"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  <Paperclip className="h-4.5 w-4.5" />
                </button>

                {attachOpen && (
                  <div className="absolute bottom-full left-0 z-30 mb-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/15">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Attach Media
                    </div>

                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-slate-800 transition-colors hover:bg-[#e6f4f1] hover:text-[#0f766e] cursor-pointer"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
                        <ImageIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <div>Photo / Image</div>
                        <div className="text-[10.5px] font-normal text-slate-500">
                          JPG, PNG, WEBP
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => videoInputRef.current?.click()}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-slate-800 transition-colors hover:bg-[#e6f4f1] hover:text-[#0f766e] cursor-pointer"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-700">
                        <Film className="h-4 w-4" />
                      </span>
                      <div>
                        <div>Video</div>
                        <div className="text-[10.5px] font-normal text-slate-500">
                          MP4, MOV up to 16 MB
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => docInputRef.current?.click()}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-slate-800 transition-colors hover:bg-[#e6f4f1] hover:text-[#0f766e] cursor-pointer"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e6f4f1] text-[#0f766e]">
                        <FileText className="h-4 w-4" />
                      </span>
                      <div>
                        <div>Document</div>
                        <div className="text-[10.5px] font-normal text-slate-500">
                          PDF, Invoice, Excel
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={!canReply}
                onClick={() => {
                  setRecordSeconds(0);
                  setIsRecording(true);
                }}
                title="Record voice note"
                aria-label="Record voice note"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Mic className="h-4.5 w-4.5" />
              </button>

              <div className="relative" ref={templatesRef}>
                <button
                  type="button"
                  disabled={!canReply}
                  onClick={() => setTemplatesOpen((prev) => !prev)}
                  title="Insert quick reply template"
                  aria-label="Insert quick reply template"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#0f766e] transition-colors hover:border-[#0f766e]/50 hover:bg-[#e6f4f1] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                </button>

                {templatesOpen && (
                  <div className="absolute bottom-full left-0 z-30 mb-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/15">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Quick Replies &amp; Templates
                    </div>
                    {QUICK_REPLIES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          setDraft(tpl.text);
                          setTemplatesOpen(false);
                        }}
                        className="w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#e6f4f1] cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] font-semibold text-slate-900">
                            {tpl.title}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9.5px] font-medium text-slate-600">
                            {tpl.category}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-600">
                          {tpl.text}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="relative flex-1">
              <textarea
                ref={textareaRef}
                rows={1}
                maxLength={4096}
                disabled={!canReply}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  canReply
                    ? activeReply
                      ? `Reply to ${activeReply.senderName}...`
                      : `Reply to ${conversation.customerName}...`
                    : "Type a message..."
                }
                className="block h-10 max-h-28 w-full resize-none overflow-hidden rounded-full border border-slate-200 bg-[#f0f2f5] px-4 py-2.5 text-[13px] leading-5 text-slate-900 placeholder:truncate placeholder:text-slate-500 transition-colors focus:border-[#0f766e] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>

            <button
              type="submit"
              disabled={!canReply || !draft.trim()}
              title="Send message"
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-white transition-colors hover:bg-[#0d5e58] active:scale-95 disabled:bg-[#0f766e]/35 disabled:cursor-not-allowed cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}

        <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-slate-500">
          <span>
            {canReply
              ? `Replying as ${currentUser.name} · Contact safety verified`
              : "Read only. Assign conversation via the menu to reply."}
          </span>
          <span className="font-mono tabular-nums">{draft.length} / 4096</span>
        </div>
      </div>

      {/* Full-Screen Media Lightbox */}
      <MediaLightboxModal
        message={lightboxMessage}
        onClose={() => setLightboxMessage(null)}
        onDownload={handleDownloadMedia}
      />
    </section>
  );
}
