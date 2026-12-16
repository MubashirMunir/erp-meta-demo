"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  MessageCircle,
  Clock,
  AlertCircle,
  ClipboardCheck,
  Truck,
  PackageCheck,
  ChevronDown,
  ChevronUp,
  User,
  Phone,
  MapPin,
  Package,
  CreditCard,
  ReceiptText,
  SlidersHorizontal,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

function getStatusPillStyle(badge) {
  switch (badge) {
    case "Staff review":
      return "bg-amber-100 text-amber-900";
    case "Exception":
      return "bg-rose-100 text-rose-800";
    case "Customer verified":
      return "bg-[#2563eb] text-white";
    default:
      return "bg-slate-200 text-slate-800";
  }
}

export default function NdrParcelDetail({
  parcel,
  receipts,
  actionsOpen,
  onToggleActions,
  onShowToast,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [infoOpen, setInfoOpen] = useState(true);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (key, value, label) => {
    if (!value) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    onShowToast(`${label} (${value}) copied`);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  if (!parcel) {
    return (
      <section className="flex h-full min-w-0 flex-1 flex-col items-center justify-center bg-[#f5f7fa] p-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eff6ff] text-[#2563eb]">
          <PackageCheck className="h-10 w-10 stroke-[1.75]" />
        </div>
        <h2 className="mt-5 text-[24px] font-semibold tracking-tight text-slate-800">
          Select an NDR parcel to review
        </h2>
        <p className="mt-2 max-w-md text-[14.5px] text-slate-600">
          Choose a parcel from the queue on the left to inspect WhatsApp
          verification, courier tracking, and controlled resolution actions.
        </p>
      </section>
    );
  }

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col border-l border-slate-200/80 bg-[#f5f7fa]">
      {/* Focused Parcel Top Header (62px) */}
      <div className="flex h-[62px] shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <h2 className="truncate font-mono text-[17px] font-extrabold tracking-tight text-slate-950">
              {parcel.trackingNumber}
            </h2>
            <button
              type="button"
              onClick={() =>
                handleCopy("tracking", parcel.trackingNumber, "Tracking number")
              }
              title="Copy tracking number"
              aria-label="Copy tracking number"
              className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              {copiedKey === "tracking" ? (
                <Check className="h-3.5 w-3.5 text-[#2563eb]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusPillStyle(
                parcel.statusBadge
              )}`}
            >
              {parcel.statusBadge}
            </span>
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[12px] text-slate-600">
            <span className="font-medium text-slate-800">
              Order #{parcel.orderNumber}
            </span>
            <span className="text-slate-300">·</span>
            <span>Shipment {parcel.shipmentId}</span>
            <span className="text-slate-300">·</span>
            <span className="font-semibold text-slate-800">{parcel.courier}</span>
            <span className="text-slate-300">·</span>
            <span>
              Owner:{" "}
              <strong className="font-bold text-[#2563eb]">
                {parcel.owner || "Unassigned"}
              </strong>
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200/80 md:inline-flex">
            Manual mode
          </span>
          <span className="hidden items-center gap-1.5 rounded-full bg-[#eff6ff] px-2.5 py-1 text-[11px] font-semibold text-[#2563eb] lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
            NDR enabled
          </span>

          <button
            type="button"
            onClick={onToggleActions}
            title={
              actionsOpen
                ? "Hide Verify & Resolve panel"
                : "Show Verify & Resolve panel"
            }
            aria-label={
              actionsOpen
                ? "Hide Verify & Resolve panel"
                : "Show Verify & Resolve panel"
            }
            aria-expanded={actionsOpen}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              actionsOpen
                ? "border-[#2563eb] bg-[#2563eb] text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb]"
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Clean Tab Strip */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-5">
        <div className="flex items-center gap-6">
          {[
            { id: "overview", label: "Overview" },
            { id: "timeline", label: "Timeline", count: parcel.timeline.length },
            { id: "receipts", label: "Request receipts", count: receipts.length },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 py-3 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? "text-[#2563eb]"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10.5px] font-bold ${
                      active
                        ? "bg-[#eff6ff] text-[#2563eb]"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full bg-[#2563eb]" />
                )}
              </button>
            );
          })}
        </div>

        <span className="hidden text-[11px] font-medium text-slate-500 sm:inline">
          WhatsApp only · All times PKT
        </span>
      </div>

      {/* Tab Body */}
      <div className="custom-scrollbar flex-1 overflow-y-auto p-5">
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Compact 6-Metric High-Contrast Status Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {/* 1. WhatsApp verification */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-600">
                  <span>WhatsApp verification</span>
                  <MessageCircle className="h-4 w-4 text-[#2563eb]" />
                </div>
                <div className="mt-1.5 text-[15px] font-bold text-slate-950">
                  {parcel.whatsappStatus}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-600">
                  {parcel.whatsappTimestamp}
                </div>
              </div>

              {/* 2. Customer workflow */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-600">
                  <span>Customer workflow</span>
                  <AlertCircle
                    className={`h-4 w-4 ${
                      parcel.workflowStatus === "Expired"
                        ? "text-amber-600"
                        : "text-[#2563eb]"
                    }`}
                  />
                </div>
                <div className="mt-1.5 text-[15px] font-bold text-slate-950">
                  {parcel.workflowStatus}
                </div>
                <div className="mt-1 text-[11.5px] text-slate-600">
                  {parcel.workflowNote}
                </div>
              </div>

              {/* 3. Response deadline */}
              <div
                className={`rounded-2xl border p-3.5 ${
                  parcel.deadlineExpired
                    ? "border-amber-300 bg-amber-50/70"
                    : "border-slate-200/90 bg-white"
                }`}
              >
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-700">
                  <span>Response deadline</span>
                  <Clock
                    className={`h-4 w-4 ${
                      parcel.deadlineExpired ? "text-amber-700" : "text-slate-600"
                    }`}
                  />
                </div>
                <div className="mt-1.5 font-mono text-[13.5px] font-bold text-slate-950">
                  {parcel.responseDeadline}
                </div>
                <div
                  className={`mt-1 text-[11.5px] font-bold ${
                    parcel.deadlineExpired ? "text-amber-800" : "text-[#2563eb]"
                  }`}
                >
                  {parcel.deadlineExpired ? "Response window expired" : "Window active"}
                </div>
              </div>

              {/* 4. Customer decision */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-600">
                  <span>Customer decision</span>
                  <ClipboardCheck className="h-4 w-4 text-[#2563eb]" />
                </div>
                <div className="mt-1.5 text-[14px] font-bold text-slate-950">
                  {parcel.customerDecision}
                </div>
                <div className="mt-1 text-[11px] font-medium text-slate-600">
                  Decision v{parcel.decisionVersion}
                </div>
              </div>

              {/* 5. Courier instruction */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-slate-600">
                  <span>Courier instruction</span>
                  <Truck className="h-4 w-4 text-slate-600" />
                </div>
                <div className="mt-1.5 text-[14px] font-bold text-slate-950">
                  {parcel.courierInstruction}
                </div>
                <div className="mt-1 text-[11px] font-medium text-slate-600">
                  {parcel.courierInstructionNote}
                </div>
              </div>

              {/* 6. Actual shipment outcome */}
              <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-3.5">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#1e3a8a]">
                  <span>Actual shipment outcome</span>
                  <PackageCheck className="h-4 w-4 text-[#2563eb]" />
                </div>
                <div className="mt-1.5 text-[14.5px] font-bold text-slate-950">
                  {parcel.actualOutcome}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[#2563eb]">
                  Confirmed shipment status
                </div>
              </div>
            </div>

            {/* Section 2: Customer & Parcel Information */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
              <button
                type="button"
                onClick={() => setInfoOpen((prev) => !prev)}
                className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50 cursor-pointer"
              >
                <span className="text-[13.5px] font-bold text-slate-950">
                  Customer and parcel information
                </span>
                {infoOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-600" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-600" />
                )}
              </button>

              {infoOpen && (
                <div className="grid grid-cols-1 gap-4 border-t border-slate-200/80 px-4 py-4 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                      <User className="h-3.5 w-3.5 text-slate-500" />
                      Customer name
                    </div>
                    <div className="mt-1 text-[13.5px] font-bold text-slate-950">
                      {parcel.customer.name}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                      <Phone className="h-3.5 w-3.5 text-slate-500" />
                      Phone number
                    </div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="font-mono text-[13.5px] font-bold text-slate-950">
                        {parcel.customer.phone}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("phone", parcel.customer.phone, "Phone number")
                        }
                        aria-label="Copy phone number"
                        className="flex h-6 w-6 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
                      >
                        {copiedKey === "phone" ? (
                          <Check className="h-3.5 w-3.5 text-[#2563eb]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                      <Package className="h-3.5 w-3.5 text-slate-500" />
                      Quantity in this shipment
                    </div>
                    <div className="mt-1 font-mono text-[13.5px] font-bold text-slate-950">
                      {parcel.customer.quantity || 1}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                      <CreditCard className="h-3.5 w-3.5 text-slate-500" />
                      COD amount to collect
                    </div>
                    <div className="mt-1 font-mono text-[14.5px] font-extrabold text-slate-950">
                      {parcel.customer.codAmount}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      Delivery city
                    </div>
                    <div className="mt-1 text-[13.5px] font-bold text-slate-950">
                      {parcel.customer.city}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <div className="text-[11.5px] font-semibold text-slate-600">
                      Delivery address
                    </div>
                    <div className="mt-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[13px] font-semibold text-slate-900">
                      {parcel.customer.address}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Section 3: Courier Tracking Events */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-[13.5px] font-bold text-slate-950">
                  Courier tracking
                </h3>
                <span className="text-[11px] font-medium text-slate-500">
                  {parcel.trackingEvents.length} recent events · PKT
                </span>
              </div>

              <div className="space-y-2.5">
                {parcel.trackingEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/75 px-3.5 py-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                          ev.tone === "danger"
                            ? "bg-rose-600"
                            : ev.tone === "warning"
                            ? "bg-amber-500"
                            : "bg-[#2563eb]"
                        }`}
                      />
                      <div>
                        <div className="text-[13px] font-bold text-slate-950">
                          {ev.title}
                        </div>
                        <div className="mt-0.5 text-[11.5px] font-medium text-slate-600">
                          ERP category: {ev.category}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11.5px] font-semibold text-slate-700">
                      {ev.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "timeline" && (
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5">
            <div className="relative space-y-5 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-[2px] before:bg-slate-200">
              {parcel.timeline.map((event) => (
                <div key={event.id} className="relative">
                  <span
                    className={`absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white ${
                      event.tone === "danger"
                        ? "bg-rose-600"
                        : event.tone === "warning"
                        ? "bg-amber-500"
                        : event.tone === "teal"
                        ? "bg-[#2563eb]"
                        : "bg-slate-400"
                    }`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[13.5px] font-bold text-slate-950">
                        {event.title}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-700">
                        {event.actor}
                      </span>
                    </div>
                    <span className="font-mono text-[11.5px] font-medium text-slate-600">
                      {event.timestamp}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-slate-700">
                    {event.detail}
                  </p>
                  {event.requestId && (
                    <div className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[10.5px] text-slate-700">
                      <span>Request: {event.requestId}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "receipts" && (
          <>
            {receipts.length === 0 ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#eff6ff] text-[#2563eb]">
                  <ReceiptText className="h-9 w-9 stroke-[1.75]" />
                </div>
                <h3 className="mt-5 text-[22px] font-semibold tracking-tight text-slate-800">
                  No request receipts yet
                </h3>
                <p className="mt-2 max-w-md text-[14px] leading-relaxed text-slate-600">
                  Completed staff actions—such as WhatsApp verifications, recorded
                  decisions, or ownership changes—will appear here with their audit IDs.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {receipts.map((rec) => (
                  <div
                    key={rec.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          rec.status === "Warning"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-[#eff6ff] text-[#2563eb]"
                        }`}
                      >
                        {rec.status === "Warning" ? (
                          <ShieldAlert className="h-4.5 w-4.5" />
                        ) : (
                          <CheckCircle2 className="h-4.5 w-4.5" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[13.5px] font-bold text-slate-950">
                            {rec.title}
                          </span>
                          <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 text-[10.5px] font-bold text-[#2563eb]">
                            {rec.status}
                          </span>
                        </div>
                        <p className="mt-1 text-[12.5px] text-slate-700">
                          {rec.summary}
                        </p>
                        <div className="mt-1.5 font-mono text-[11px] text-slate-500">
                          Parcel {rec.trackingNumber} · Receipt #{rec.id}
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-medium text-slate-600">
                      {rec.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
