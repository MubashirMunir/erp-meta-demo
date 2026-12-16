"use client";

import { useState } from "react";
import {
  X,
  Plus,
  Search,
  Check,
  Package,
  ShieldCheck,
  FileDown,
  Activity,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Send,
} from "lucide-react";
import { AVAILABLE_ORDERS } from "@/data/mockWorkspaceData";

export function ModalShell({ title, subtitle, icon: Icon, onClose, children, maxWidth = "max-w-lg" }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`w-full ${maxWidth} overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/25`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-4">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6f4f1] text-[#0f766e]">
                <Icon className="h-4.5 w-4.5" />
              </div>
            )}
            <div>
              <h3 className="text-[14.5px] font-bold text-slate-900">{title}</h3>
              {subtitle && (
                <p className="text-[11.5px] text-slate-600">{subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function NewConversationModal({ onClose, onCreate }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("923");
  const [city, setCity] = useState("Lahore");
  const [orderId, setOrderId] = useState("");
  const [initialMessage, setInitialMessage] = useState(
    "Assalam-o-Alaikum! We are contacting you from Motifz Customer Support regarding your order."
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim() || !initialMessage.trim()) return;
    onCreate({
      customerName: name.trim() || phone.trim(),
      phone: phone.trim(),
      city: city.trim() || "Not recorded",
      orderId: orderId.trim() || null,
      initialMessage: initialMessage.trim(),
    });
    onClose();
  };

  return (
    <ModalShell
      title="Start New WhatsApp Conversation"
      subtitle="Initiate an outbound template or direct customer thread via Motifz WABA"
      icon={Plus}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11.5px] font-semibold text-slate-800">
              Customer Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sana Malik"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11.5px] font-semibold text-slate-800">
              WhatsApp Number *
            </label>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="923001234567"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11.5px] font-semibold text-slate-800">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11.5px] font-semibold text-slate-800">
              Link ERP Order (Optional)
            </label>
            <select
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
            >
              <option value="">No order linked</option>
              {AVAILABLE_ORDERS.map((o) => (
                <option key={o.id} value={o.id}>
                  #{o.id} — {o.totalAmount} ({o.status})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[11.5px] font-semibold text-slate-800">
            Initial Message / Template *
          </label>
          <textarea
            rows={3}
            required
            value={initialMessage}
            onChange={(e) => setInitialMessage(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-[#e6f4f1] px-3 py-2 text-[11.5px] font-medium text-[#0f766e]">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>Contact safety &amp; opt-in check will run automatically.</span>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-300 px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0f766e] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#0d5e58] cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Start &amp; Assign to Me</span>
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function LinkOrderModal({ conversation, onClose, onSelectOrder }) {
  const [query, setQuery] = useState("");
  const filtered = AVAILABLE_ORDERS.filter(
    (o) =>
      o.id.includes(query.trim()) ||
      o.courier.toLowerCase().includes(query.trim().toLowerCase()) ||
      o.status.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <ModalShell
      title="Link or Switch ERP Order"
      subtitle={`Attach an EliteERP sales order to ${conversation?.customerName}`}
      icon={Package}
      onClose={onClose}
    >
      <div className="space-y-3.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order number, courier, or status..."
            className="w-full rounded-full border border-slate-300 py-2 pl-10 pr-4 text-[12.5px] text-slate-900 focus:border-[#0f766e] focus:outline-none"
          />
        </div>

        <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
          {filtered.map((order) => {
            const isCurrent = conversation?.order?.id === order.id;
            return (
              <button
                key={order.id}
                type="button"
                onClick={() => {
                  onSelectOrder(conversation.id, order);
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? "border-[#0f766e] bg-[#e6f4f1]"
                    : "border-slate-200 bg-white hover:border-[#0f766e]/50 hover:bg-slate-50"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] font-bold text-slate-950">
                      #{order.id}
                    </span>
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10.5px] font-semibold text-slate-800">
                      {order.status}
                    </span>
                  </div>
                  <div className="mt-1 text-[11.5px] text-slate-700">
                    {order.courier} · {order.payment} · {order.itemCount} item(s)
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[12.5px] font-bold text-slate-950">
                    {order.totalAmount}
                  </div>
                  {isCurrent && (
                    <span className="mt-0.5 inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#0f766e]">
                      <Check className="h-3 w-3" /> Linked
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {conversation?.order && (
          <div className="flex justify-between border-t border-slate-200 pt-3">
            <button
              type="button"
              onClick={() => {
                onSelectOrder(conversation.id, null);
                onClose();
              }}
              className="text-[12px] font-semibold text-rose-700 hover:underline cursor-pointer"
            >
              Unlink current order
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-300 px-4 py-1.5 text-[12px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

export function ConversationToolModal({ tool, conversation, onClose, onShowToast }) {
  if (!tool || !conversation) return null;

  if (tool === "export") {
    return (
      <ModalShell
        title="Export Conversation PDF"
        subtitle={`Generate audit-ready transcript for ${conversation.customerName}`}
        icon={FileDown}
        onClose={onClose}
      >
        <div className="space-y-4 text-[12.5px]">
          <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex justify-between">
              <span className="text-slate-600">Customer</span>
              <span className="font-bold text-slate-950">{conversation.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Messages Included</span>
              <span className="font-bold text-slate-950">
                {conversation.messages.length} messages
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Order Metadata</span>
              <span className="font-mono font-bold text-slate-950">
                {conversation.order ? `#${conversation.order.id}` : "None"}
              </span>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-300 px-4 py-2 text-[12px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onShowToast(
                  `Exported WhatsApp_${conversation.phone}_${conversation.order?.id || "Transcript"}.pdf`
                );
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0f766e] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#0d5e58] cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (tool === "related") {
    return (
      <ModalShell
        title="Related Chats & Orders"
        subtitle={`ERP timeline linked to ${conversation.phone}`}
        icon={GitBranch}
        onClose={onClose}
      >
        <div className="space-y-3 text-[12.5px]">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-slate-950">
                {conversation.order ? `#${conversation.order.id}` : "No Primary Order"}
              </span>
              <span className="rounded-full bg-[#0f766e] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                Active Thread
              </span>
            </div>
            <p className="mt-1 text-[11.5px] text-slate-700">
              Current conversation · {conversation.messages.length} messages · Assigned to{" "}
              {conversation.assignedTo || "Pool"}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-slate-800">#60471204</span>
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-700">
                Completed · Oct 2026
              </span>
            </div>
            <p className="mt-1 text-[11.5px] text-slate-700">
              Previous Festive Lawn 3PC order · PKR 7,890.00 · Delivered via TCS
            </p>
          </div>
        </div>
      </ModalShell>
    );
  }

  if (tool === "diagnostics") {
    return (
      <ModalShell
        title="Message Diagnostics"
        subtitle="Real-time WABA delivery health & webhook telemetry"
        icon={Activity}
        onClose={onClose}
      >
        <div className="space-y-2.5 text-[12.5px]">
          <div className="flex items-center justify-between rounded-xl border border-[#9fd4c8] bg-[#d8efe9] px-3.5 py-2.5">
            <span className="flex items-center gap-2 font-bold text-[#0b4f4a]">
              <CheckCircle2 className="h-4 w-4 text-[#0f766e]" />
              24-Hour Session Window
            </span>
            <span className="font-mono font-bold text-[#0b4f4a]">
              {conversation.windowRemaining}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium text-slate-600">Avg Webhook RTT</div>
              <div className="mt-0.5 font-mono text-[15px] font-bold text-slate-950">114 ms</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-medium text-slate-600">Delivery Rate</div>
              <div className="mt-0.5 font-mono text-[15px] font-bold text-[#0f766e]">
                {conversation.deliveryFailed ? "50.0%" : "100%"}
              </div>
            </div>
          </div>
        </div>
      </ModalShell>
    );
  }

  const safety = conversation.contactSafety || {
    optedIn: true,
    riskLevel: "Low",
    lastChecked: "16 Dec 2026, 15:00 PKT",
    spamScore: "0.00",
  };

  return (
    <ModalShell
      title="Contact Safety Verification"
      subtitle="Pre-send Meta compliance, opt-in & anti-spam verification"
      icon={ShieldCheck}
      onClose={onClose}
    >
      <div className="space-y-3 text-[12.5px]">
        <div
          className={`flex items-center gap-2.5 rounded-xl border p-3.5 ${
            safety.optedIn
              ? "border-[#9fd4c8] bg-[#d8efe9] text-[#0b4f4a]"
              : "border-amber-300 bg-amber-50 text-amber-950"
          }`}
        >
          {safety.optedIn ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0f766e]" />
          ) : (
            <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700" />
          )}
          <div>
            <div className="font-bold">
              {safety.optedIn ? "Contact Verified & Safe to Message" : "Opt-In Review Recommended"}
            </div>
            <div className="text-[11.5px] font-medium opacity-90">
              Last checked {safety.lastChecked}
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 px-3.5">
          <div className="flex justify-between py-2.5">
            <span className="font-medium text-slate-700">Opt-in Status</span>
            <span className="font-bold text-slate-950">
              {safety.optedIn ? "Confirmed" : "Unverified"}
            </span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="font-medium text-slate-700">Risk Level</span>
            <span className="font-bold text-[#0f766e]">{safety.riskLevel}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="font-medium text-slate-700">Block / Spam Score</span>
            <span className="font-mono font-bold text-slate-950">{safety.spamScore}</span>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
