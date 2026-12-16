"use client";

import { useState, useRef, useEffect } from "react";
import {
  Search,
  X,
  Plus,
  ChevronDown,
  SlidersHorizontal,
  CalendarClock,
  RefreshCw,
  Check,
  Clock,
  AlertTriangle,
  Inbox,
  History,
  MailOpen,
  Phone,
} from "lucide-react";

const OTHER_VIEWS = [
  { id: "default", label: "Other views...", icon: SlidersHorizontal },
  { id: "all_history", label: "All history", icon: History },
  { id: "unread_open", label: "Unread open", icon: MailOpen },
  { id: "awaiting_response", label: "Awaiting response", icon: Clock },
  { id: "failed_unknown", label: "Failed / unknown", icon: AlertTriangle },
];

const DATE_RANGES = [
  { id: "7d", label: "Last 7 days", subtitle: "10 Dec 2026 – 16 Dec 2026 · PKT", isDefault: true },
  { id: "today", label: "Today", subtitle: "16 Dec 2026 · PKT", isDefault: false },
  { id: "30d", label: "Last 30 days", subtitle: "17 Nov 2026 – 16 Dec 2026 · PKT", isDefault: false },
  { id: "all", label: "All time", subtitle: "Full ERP archive · PKT", isDefault: false },
];

const AVATAR_TONES = {
  primary: "bg-[#0f766e] text-white",
  indigo: "bg-[#3730a3] text-white",
  sky: "bg-[#0369a1] text-white",
  amber: "bg-[#b45309] text-white",
  rose: "bg-[#be123c] text-white",
  violet: "bg-[#6d28d9] text-white",
  slate: "bg-[#334155] text-white",
};

export default function ConversationSidebar({
  accounts,
  selectedAccount,
  onSelectAccount,
  conversations,
  selectedId,
  onSelect,
  searchQuery,
  onSearchChange,
  queueTab,
  onQueueTabChange,
  otherView,
  onOtherViewChange,
  dateRange,
  onDateRangeChange,
  counts,
  totalDisplayedCount,
  hasMore,
  onLoadMore,
  onRefresh,
  onOpenNewChat,
  isRefreshing,
}) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const accountRef = useRef(null);
  const viewRef = useRef(null);
  const dateRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
      if (viewRef.current && !viewRef.current.contains(event.target)) {
        setViewMenuOpen(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target)) {
        setDateMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentViewObj =
    OTHER_VIEWS.find((v) => v.id === otherView) || OTHER_VIEWS[0];
  const currentDateObj =
    DATE_RANGES.find((d) => d.id === dateRange) || DATE_RANGES[0];

  const hasActiveFilters =
    queueTab !== "all" || otherView !== "default" || dateRange !== "7d";

  const queueTabs = [
    { id: "mine", label: "Mine", count: counts.mine },
    { id: "pool", label: "Pool", count: counts.pool },
    { id: "all", label: "All chats", count: counts.all },
  ];

  return (
    <aside className="flex h-full w-[336px] shrink-0 flex-col bg-white xl:w-[360px]">
      {/* Compact WhatsApp Number Switcher Row (Aligned with Chat Header Height) */}
      <div className="flex h-[62px] shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3.5">
        <div className="relative min-w-0 flex-1" ref={accountRef}>
          <button
            type="button"
            onClick={() => setAccountOpen((prev) => !prev)}
            title="Switch WhatsApp number"
            className="flex w-full items-center justify-between gap-2 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-2 pr-3 text-left transition-colors hover:border-[#0f766e] hover:bg-white focus:outline-none cursor-pointer"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-white">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-[12.5px] font-bold text-slate-900">
                  {selectedAccount.name}
                </div>
                <div className="truncate font-mono text-[10.5px] font-medium text-slate-600">
                  {selectedAccount.phone}
                </div>
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                accountOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {accountOpen && (
            <div className="absolute left-0 top-full z-40 mt-2 w-full min-w-[290px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 text-slate-800 shadow-xl shadow-slate-950/15">
              <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Switch WhatsApp Number
              </div>
              {accounts.map((acc) => {
                const isSelected = acc.id === selectedAccount.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      onSelectAccount(acc);
                      setAccountOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#e6f4f1] text-[#0f766e]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-900">
                        <span>{acc.name}</span>
                        <span className="rounded-full bg-[#e6f4f1] px-2 py-0.5 text-[10px] font-semibold text-[#0f766e]">
                          {acc.qualityRating}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-slate-600">
                        {acc.phone} · {acc.tier}
                      </div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-[#0f766e]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onRefresh}
          title="Sync conversations"
          aria-label="Sync conversations"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#0f766e] hover:bg-[#e6f4f1] hover:text-[#0f766e] active:scale-95 cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin text-[#0f766e]" : ""}`} />
        </button>
      </div>

      {/* Pill Search Bar + Circular Filter Icon + Circular Add (+) Icon */}
      <div className="shrink-0 border-b border-slate-100 bg-white px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search phone, name, or order..."
              className="h-9.5 w-full rounded-full border border-slate-200 bg-[#f0f2f5] pl-9.5 pr-8 text-[12.5px] text-slate-900 placeholder:text-slate-500 transition-colors focus:border-[#0f766e] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((prev) => !prev)}
            title={filtersOpen ? "Hide filters" : "Show filters"}
            aria-label={filtersOpen ? "Hide filters" : "Show filters"}
            aria-expanded={filtersOpen}
            className={`relative flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              filtersOpen || hasActiveFilters
                ? "border-[#0f766e] bg-[#e6f4f1] text-[#0f766e]"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {hasActiveFilters && !filtersOpen && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-white bg-[#0f766e]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenNewChat}
            title="Start new conversation"
            aria-label="Start new conversation"
            className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-white transition-colors hover:bg-[#0d5e58] active:scale-95 cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5 stroke-[2.25]" />
          </button>
        </div>

        {/* Smooth Collapsible Filters Drawer */}
        <div
          className={`grid transition-all duration-250 ease-out ${
            filtersOpen
              ? "mt-2.5 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className={filtersOpen ? "overflow-visible" : "overflow-hidden"}>
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-2.5">
              <div className="grid grid-cols-3 gap-1 rounded-full bg-slate-200/80 p-0.5">
                {queueTabs.map((tab) => {
                  const isActive = queueTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onQueueTabChange(tab.id)}
                      className={`flex items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-white text-slate-900 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`tabular-nums text-[10px] ${
                          isActive ? "text-[#0f766e] font-bold" : "text-slate-500"
                        }`}
                      >
                        ({tab.count.toLocaleString()})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative" ref={viewRef}>
                <button
                  type="button"
                  onClick={() => setViewMenuOpen((prev) => !prev)}
                  className={`flex w-full items-center justify-between rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                    otherView !== "default"
                      ? "border-[#0f766e]/50 bg-[#e6f4f1] text-[#0f766e]"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <currentViewObj.icon className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    <span className="truncate">{currentViewObj.label}</span>
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 opacity-70 transition-transform ${
                      viewMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {viewMenuOpen && (
                  <div className="absolute left-0 top-full z-40 mt-1 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-xl shadow-slate-900/12">
                    {OTHER_VIEWS.map((view) => {
                      const Icon = view.icon;
                      const active = otherView === view.id;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          onClick={() => {
                            onOtherViewChange(view.id);
                            setViewMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "bg-[#e6f4f1] text-[#0f766e]"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <Icon className="h-3.5 w-3.5 opacity-75" />
                            {view.label}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-[#0f766e]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                    <CalendarClock className="h-3.5 w-3.5 text-slate-500" />
                    Last message
                  </span>

                  <div className="flex items-center gap-1.5">
                    <div className="relative" ref={dateRef}>
                      <button
                        type="button"
                        onClick={() => setDateMenuOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 hover:border-slate-300 cursor-pointer"
                      >
                        <span>{currentDateObj.label}</span>
                        <ChevronDown className="h-3 w-3 text-slate-500" />
                      </button>

                      {dateMenuOpen && (
                        <div className="absolute right-0 top-full z-40 mt-1 w-40 rounded-2xl border border-slate-200 bg-white p-1 shadow-xl shadow-slate-900/12">
                          {DATE_RANGES.map((range) => (
                            <button
                              key={range.id}
                              type="button"
                              onClick={() => {
                                onDateRangeChange(range.id);
                                setDateMenuOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-[11.5px] font-medium cursor-pointer ${
                                dateRange === range.id
                                  ? "bg-[#e6f4f1] text-[#0f766e]"
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span>{range.label}</span>
                              {dateRange === range.id && (
                                <Check className="h-3 w-3 text-[#0f766e]" />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {currentDateObj.isDefault && (
                      <span className="rounded-full bg-[#e6f4f1] px-2 py-0.5 text-[9.5px] font-semibold text-[#0f766e]">
                        Default
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-1.5 flex items-center justify-between text-[10.5px]">
                  <span className="truncate text-slate-500">{currentDateObj.subtitle}</span>
                  {dateRange !== "all" ? (
                    <button
                      type="button"
                      onClick={() => onDateRangeChange("all")}
                      className="ml-2 shrink-0 font-semibold text-[#0f766e] hover:underline cursor-pointer"
                    >
                      Search all time
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onDateRangeChange("7d")}
                      className="ml-2 shrink-0 font-semibold text-slate-600 hover:underline cursor-pointer"
                    >
                      Reset 7d
                    </button>
                  )}
                </div>
              </div>

              {hasActiveFilters && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onQueueTabChange("all");
                      onOtherViewChange("default");
                      onDateRangeChange("7d");
                    }}
                    className="text-[11px] font-semibold text-[#0f766e] hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp-Style Chat List (Clean #F0F2F5 Selected Row, Zero Side Borders) */}
      <div className="custom-scrollbar flex-1 overflow-y-auto px-2 py-1.5">
        {conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Inbox className="h-5 w-5" />
            </div>
            <p className="mt-3 text-[13px] font-semibold text-slate-800">
              No matching conversations
            </p>
            <p className="mt-1 text-[11.5px] text-slate-600">
              Adjust your search or filters to view more threads.
            </p>
            {(searchQuery || hasActiveFilters) && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onOtherViewChange("default");
                  onQueueTabChange("all");
                  onDateRangeChange("7d");
                }}
                className="mt-3 rounded-full bg-[#e6f4f1] px-4 py-1.5 text-[11.5px] font-semibold text-[#0f766e] hover:bg-[#d5ece7] cursor-pointer"
              >
                Reset all filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-0.5">
            {conversations.map((conv) => {
              const isSelected = conv.id === selectedId;
              const hasUnread = conv.unreadCount > 0;
              const toneClass =
                AVATAR_TONES[conv.avatarTone] || AVATAR_TONES.primary;

              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => onSelect(conv.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#e9edef]"
                      : "bg-white hover:bg-[#f5f6f6]"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${toneClass}`}
                  >
                    {conv.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`truncate text-[13.5px] ${
                          hasUnread || isSelected
                            ? "font-bold text-slate-950"
                            : "font-semibold text-slate-900"
                        }`}
                      >
                        {conv.customerName}
                      </span>
                      <span
                        className={`shrink-0 text-[11px] tabular-nums ${
                          hasUnread
                            ? "font-semibold text-[#0f766e]"
                            : "text-slate-500"
                        }`}
                      >
                        {conv.lastMessageTime}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p
                        className={`truncate text-[12px] ${
                          hasUnread
                            ? "font-medium text-slate-800"
                            : "text-slate-600"
                        }`}
                      >
                        {conv.lastMessageText}
                      </p>

                      {hasUnread && (
                        <span className="flex h-[19px] min-w-[19px] shrink-0 items-center justify-center rounded-full bg-[#0f766e] px-1.5 text-[10.5px] font-bold tabular-nums text-white">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact Sticky Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-slate-200/80 bg-slate-50 px-3.5 py-2 text-[11px]">
        <div className="flex items-center gap-2 text-slate-600">
          <span className="tabular-nums">
            <strong className="font-semibold text-slate-800">
              {totalDisplayedCount}
            </strong>{" "}
            of {counts.all.toLocaleString()}
          </span>
          {hasMore && (
            <button
              type="button"
              onClick={onLoadMore}
              className="font-semibold text-[#0f766e] hover:underline cursor-pointer"
            >
              Load more
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onRefresh}
          title="Refresh conversations"
          className="inline-flex items-center gap-1 font-semibold text-[#0f766e] hover:text-[#0d5e58] cursor-pointer"
        >
          <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>
    </aside>
  );
}
