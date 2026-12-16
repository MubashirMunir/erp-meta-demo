"use client";

import { useState } from "react";
import {
  Search,
  X,
  SlidersHorizontal,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  PackageX,
  AlertTriangle,
} from "lucide-react";
import {
  NDR_AGENTS,
  NDR_STORES,
  NDR_CASE_STATES,
} from "@/data/mockNdrData";

function getStatusPillStyle(badge) {
  switch (badge) {
    case "Staff review":
      return "bg-amber-100 text-amber-900";
    case "Exception":
      return "bg-rose-100 text-rose-800";
    case "Customer verified":
      return "bg-[#dbeafe] text-[#1e3a8a]";
    default:
      return "bg-slate-200/80 text-slate-800";
  }
}

export default function NdrQueueSidebar({
  cases,
  selectedId,
  onSelect,
  searchQuery,
  onSearchChange,
  ownershipTab,
  onOwnershipTabChange,
  ownerFilter,
  onOwnerFilterChange,
  storeFilter,
  onStoreFilterChange,
  stateFilter,
  onStateFilterChange,
  counts,
  page,
  onPageChange,
  isRefreshing,
  onRefresh,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const hasActiveFilters =
    ownershipTab !== "all" ||
    ownerFilter !== "all" ||
    storeFilter !== "All stores" ||
    stateFilter !== "open_work";

  const tabs = [
    { id: "mine", label: "My cases", count: counts.mine },
    { id: "unassigned", label: "Unassigned", count: counts.unassigned },
    { id: "all", label: "All", count: counts.all },
  ];

  return (
    <aside className="flex h-full w-[312px] shrink-0 flex-col bg-white xl:w-[348px]">
      {/* Compact Top Header Bar (62px) */}
      <div className="flex h-[62px] shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-[12px] font-extrabold text-white">
            N
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-[14.5px] font-bold tracking-tight text-slate-950">
                Delivery Follow-up
              </h1>
              <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#2563eb]">
                {counts.all}
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] font-medium text-slate-600">
              <span>{counts.needAttention} attention</span>
              <span className="text-slate-300">·</span>
              <button
                type="button"
                onClick={() => {
                  onStateFilterChange(
                    stateFilter === "exceptions" ? "open_work" : "exceptions"
                  );
                }}
                className={`inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer ${
                  stateFilter === "exceptions"
                    ? "text-rose-700"
                    : "text-amber-700"
                }`}
              >
                <AlertTriangle className="h-3 w-3" />
                {counts.exceptions} exceptions
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          title="Refresh NDR queue"
          aria-label="Refresh NDR queue"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb] active:scale-95 cursor-pointer"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin text-[#2563eb]" : ""}`}
          />
        </button>
      </div>

      {/* Single Compact Search + Circular Filter + Circular Bulk-Select Row */}
      <div className="shrink-0 border-b border-slate-100 bg-white px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tracking, order, or owner..."
              className="h-9.5 w-full rounded-full border border-slate-200 bg-[#f0f2f5] pl-9.5 pr-8 text-[12.5px] text-slate-900 placeholder:text-slate-500 transition-colors focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800 cursor-pointer"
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
                ? "border-[#2563eb] bg-[#eff6ff] text-[#2563eb]"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {hasActiveFilters && !filtersOpen && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-white bg-[#2563eb]" />
            )}
          </button>
        </div>

        {/* Smooth Collapsible Filters Panel */}
        <div
          className={`grid transition-all duration-250 ease-out ${
            filtersOpen
              ? "mt-2.5 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0 pointer-events-none"
          }`}
        >
          <div className={filtersOpen ? "overflow-visible" : "overflow-hidden"}>
            <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <div className="grid grid-cols-3 gap-1 rounded-full bg-slate-200/80 p-0.5">
                {tabs.map((tab) => {
                  const active = ownershipTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onOwnershipTabChange(tab.id)}
                      className={`flex items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-white text-slate-950 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`tabular-nums text-[10px] ${
                          active ? "text-[#2563eb] font-bold" : "text-slate-500"
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                  Case owner
                </label>
                <select
                  value={ownerFilter}
                  onChange={(e) => onOwnerFilterChange(e.target.value)}
                  className="h-9 w-full rounded-full border border-slate-300 bg-white px-3 text-[12px] font-medium text-slate-900 focus:border-[#2563eb] focus:outline-none"
                >
                  <option value="all">All agents</option>
                  {NDR_AGENTS.map((a) => (
                    <option key={a.id} value={a.name}>
                      {a.name} ({a.openCount} open)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                    Store
                  </label>
                  <select
                    value={storeFilter}
                    onChange={(e) => onStoreFilterChange(e.target.value)}
                    className="h-9 w-full rounded-full border border-slate-300 bg-white px-3 text-[12px] font-medium text-slate-900 focus:border-[#2563eb] focus:outline-none"
                  >
                    {NDR_STORES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                    Case state
                  </label>
                  <select
                    value={stateFilter}
                    onChange={(e) => onStateFilterChange(e.target.value)}
                    className="h-9 w-full rounded-full border border-slate-300 bg-white px-3 text-[12px] font-medium text-slate-900 focus:border-[#2563eb] focus:outline-none"
                  >
                    {NDR_CASE_STATES.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onOwnershipTabChange("all");
                      onOwnerFilterChange("all");
                      onStoreFilterChange("All stores");
                      onStateFilterChange("open_work");
                    }}
                    className="text-[11px] font-semibold text-[#2563eb] hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Clean NDR Case List */}
      <div className="custom-scrollbar flex-1 overflow-y-auto px-2 py-1.5">
        {cases.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <PackageX className="h-5.5 w-5.5" />
            </div>
            <p className="mt-3 text-[13.5px] font-bold text-slate-800">
              No matching NDR cases
            </p>
            <p className="mt-1 text-[12px] text-slate-600">
              Try resetting your search or queue filters.
            </p>
            {(searchQuery || hasActiveFilters) && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  onOwnershipTabChange("all");
                  onOwnerFilterChange("all");
                  onStoreFilterChange("All stores");
                  onStateFilterChange("open_work");
                }}
                className="mt-3 rounded-full bg-[#eff6ff] px-4 py-1.5 text-[12px] font-semibold text-[#2563eb] hover:bg-[#dbeafe] cursor-pointer"
              >
                Reset all filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {cases.map((item) => {
              const isSelected = item.id === selectedId;

              return (
                <div
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-3 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#eff6ff]"
                      : "bg-white hover:bg-[#f5f6f6]"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[13.5px] font-bold text-slate-950">
                        {item.trackingNumber}
                      </span>
                      <span className="shrink-0 rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-bold text-slate-800">
                        {item.courier}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2 text-[12px] text-slate-700">
                      <span className="truncate font-medium">
                        #{item.orderNumber} · {item.owner || "Unassigned"}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusPillStyle(
                          item.statusBadge
                        )}`}
                      >
                        {item.statusBadge}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1.5 truncate font-medium">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                        WA: {item.whatsappStatus}
                      </span>
                      <span className="truncate text-slate-500">
                        {item.originalReason}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact Pagination Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-slate-200/80 bg-slate-50 px-3.5 py-2 text-[11.5px]">
        <span className="font-medium tabular-nums text-slate-600">
          1–50 / <strong className="text-slate-900">{counts.needAttention}</strong>
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-1.5 font-mono text-[11px] font-bold text-slate-800">
            Page {page}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
