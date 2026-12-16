"use client";

import { useState } from "react";
import {
  CheckCircle2,
  X,
  MessageSquare,
  ShieldAlert,
  Truck,
  MapPin,
  UserCheck,
  ArrowRightLeft,
  Undo2,
  ChevronDown,
  ChevronUp,
  FileCheck,
} from "lucide-react";
import {
  NDR_AGENTS,
  CUSTOMER_INSTRUCTION_OPTIONS,
} from "@/data/mockNdrData";

export default function NdrActionsDrawer({
  isOpen,
  onClose,
  parcel,
  currentUserName,
  checkedCount,
  autoAssignEnabled,
  onToggleAutoAssign,
  onQueueWhatsApp,
  onRecordDecision,
  onSubmitAddressCorrection,
  onLogManualCourierAdvice,
  onTransferCase,
  onReleaseToPool,
}) {
  const [actionTab, setActionTab] = useState("customer");

  // Customer tab state
  const [overrideReason, setOverrideReason] = useState("");
  const [instruction, setInstruction] = useState(CUSTOMER_INSTRUCTION_OPTIONS[0]);
  const [verifiedDecision, setVerifiedDecision] = useState(false);
  const [decisionEvidence, setDecisionEvidence] = useState("");

  // Courier tab state
  const [addressOpen, setAddressOpen] = useState(true);
  const [correctedAddress, setCorrectedAddress] = useState("");
  const [addressEvidence, setAddressEvidence] = useState("");
  const [verifiedAddress, setVerifiedAddress] = useState(false);
  const [showEvidencePreview, setShowEvidencePreview] = useState(false);

  // Assignment tab state
  const [transferOpen, setTransferOpen] = useState(false);
  const [targetAgent, setTargetAgent] = useState(NDR_AGENTS[4].name);

  if (!parcel) return null;

  const isOwnedByOther =
    Boolean(parcel.owner) && parcel.owner !== currentUserName;
  const overrideValid = !isOwnedByOther || overrideReason.trim().length >= 10;

  const canRecordDecision =
    overrideValid && verifiedDecision && decisionEvidence.trim().length >= 5;
  const canRecordAddress =
    overrideValid &&
    correctedAddress.trim().length >= 8 &&
    addressEvidence.trim().length >= 10 &&
    verifiedAddress;

  const handleDecisionSubmit = (e) => {
    e.preventDefault();
    if (!canRecordDecision) return;
    onRecordDecision(parcel.id, {
      instruction,
      evidence: decisionEvidence.trim(),
      overrideReason: overrideReason.trim() || null,
    });
    setVerifiedDecision(false);
    setDecisionEvidence("");
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!canRecordAddress) return;
    onSubmitAddressCorrection(parcel.id, {
      correctedAddress: correctedAddress.trim(),
      evidence: addressEvidence.trim(),
    });
    setCorrectedAddress("");
    setAddressEvidence("");
    setVerifiedAddress(false);
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
        />
      )}

      <aside
        aria-hidden={!isOpen}
        className={`shrink-0 overflow-hidden border-l bg-white transition-all duration-250 ease-out max-lg:fixed max-lg:bottom-7 max-lg:right-0 max-lg:top-0 max-lg:z-40 max-lg:shadow-2xl ${
          isOpen
            ? "w-[324px] border-slate-200/90 opacity-100 xl:w-[356px]"
            : "w-0 border-transparent opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-full w-[324px] flex-col xl:w-[356px]">
          {/* Top Header (62px) */}
          <div className="flex h-[62px] shrink-0 items-center justify-between border-b border-slate-200/80 px-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eff6ff] text-[#2563eb]">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Controlled Actions
                </div>
                <h3 className="text-[14px] font-bold text-slate-950">
                  Verify &amp; Resolve
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close actions panel"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Segmented Pill Tabs */}
          <div className="shrink-0 border-b border-slate-200/80 bg-slate-50/70 px-4 py-2.5">
            <div className="grid grid-cols-3 gap-1 rounded-full bg-slate-200/80 p-0.5">
              {[
                { id: "customer", label: "Customer" },
                { id: "courier", label: "Courier" },
                { id: "assignment", label: "Assignment" },
              ].map((t) => {
                const active = actionTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActionTab(t.id)}
                    className={`rounded-full py-1.5 text-[12px] font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-white text-[#2563eb] shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Tab Body */}
          <div className="custom-scrollbar flex-1 overflow-y-auto bg-[#f5f7fa] p-4">
            {/* TAB 1: CUSTOMER */}
            {actionTab === "customer" && (
              <div className="space-y-3.5">
                {isOwnedByOther && (
                  <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-amber-950">
                        <ShieldAlert className="h-4 w-4 text-amber-700" />
                        Supervisor override
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-amber-800">
                        Owner: {parcel.owner}
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={overrideReason}
                      onChange={(e) => setOverrideReason(e.target.value)}
                      placeholder="Reason for acting on behalf of current owner (min 10 chars)..."
                      className="mt-2 w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-500 focus:border-[#2563eb] focus:outline-none"
                    />
                    <div className="mt-1 flex justify-between text-[10.5px] font-medium">
                      <span
                        className={
                          overrideValid ? "text-[#2563eb]" : "text-amber-800"
                        }
                      >
                        {overrideValid
                          ? "Override reason ready"
                          : "Enter at least 10 characters"}
                      </span>
                      <span className="font-mono text-slate-600">
                        {overrideReason.trim().length}/10+
                      </span>
                    </div>
                  </div>
                )}

                {/* Queue WhatsApp Verification Card */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-950">
                      Customer verification
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700">
                      {checkedCount > 0 ? `${checkedCount} checked` : "Focused parcel"}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={!overrideValid}
                    onClick={() => onQueueWhatsApp(parcel.id)}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>
                      Queue WhatsApp · {checkedCount > 0 ? `${checkedCount} selected` : "1 parcel"}
                    </span>
                  </button>
                </div>

                {/* Staff Decision Form Card */}
                <form
                  onSubmit={handleDecisionSubmit}
                  className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-950">
                      Staff decision
                    </span>
                    <span className="rounded-full bg-[#eff6ff] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#2563eb]">
                      v{parcel.decisionVersion}
                    </span>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11.5px] font-semibold text-slate-700">
                      Verified customer instruction
                    </label>
                    <select
                      value={instruction}
                      onChange={(e) => setInstruction(e.target.value)}
                      className="h-9.5 w-full rounded-xl border border-slate-300 bg-white px-3 text-[12.5px] font-medium text-slate-900 focus:border-[#2563eb] focus:outline-none"
                    >
                      {CUSTOMER_INSTRUCTION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={verifiedDecision}
                      onChange={(e) => setVerifiedDecision(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#2563eb]"
                    />
                    <span>I verified this instruction for parcel {parcel.trackingNumber}.</span>
                  </label>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11.5px]">
                      <label className="font-semibold text-slate-700">
                        Verification evidence
                      </label>
                      <span className="font-mono text-[10.5px] text-slate-500">
                        {decisionEvidence.length} / 1000
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      maxLength={1000}
                      value={decisionEvidence}
                      onChange={(e) => setDecisionEvidence(e.target.value)}
                      placeholder="Who confirmed, how and when (e.g. WhatsApp call 17:15 PKT)..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-500 focus:border-[#2563eb] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!canRecordDecision}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FileCheck className="h-4 w-4" />
                    <span>Record customer decision</span>
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: COURIER */}
            {actionTab === "courier" && (
              <div className="space-y-3.5">
                <div className="space-y-2.5 rounded-2xl border border-slate-200/90 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-950">
                      Courier instruction
                    </span>
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10.5px] font-bold text-amber-900">
                      Manual
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowEvidencePreview((prev) => !prev)}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-[12.5px] font-bold text-slate-800 transition-colors hover:bg-slate-100 cursor-pointer"
                  >
                    <FileCheck className="h-4 w-4 text-slate-600" />
                    <span>
                      {showEvidencePreview
                        ? "Hide customer evidence"
                        : "Review customer evidence"}
                    </span>
                  </button>

                  {showEvidencePreview && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[12px]">
                      <div className="font-bold text-slate-900">
                        {parcel.customerDecision}
                      </div>
                      <p className="mt-1 text-slate-700">
                        {parcel.decisionEvidence ||
                          "No customer verification evidence recorded yet."}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={parcel.decisionVersion === 0}
                    onClick={() => onLogManualCourierAdvice(parcel.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Truck className="h-4 w-4" />
                    <span>Log manual courier advice</span>
                  </button>
                </div>

                {/* Correct Shipment Address Card */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white">
                  <button
                    type="button"
                    onClick={() => setAddressOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#2563eb]" />
                      <span className="text-[13px] font-bold text-slate-950">
                        Correct shipment address
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                        {parcel.addressCorrectionStatus}
                      </span>
                      {addressOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500" />
                      )}
                    </div>
                  </button>

                  {addressOpen && (
                    <form
                      onSubmit={handleAddressSubmit}
                      className="space-y-3 border-t border-slate-200/80 p-4"
                    >
                      <div>
                        <div className="text-[11px] font-semibold text-slate-600">
                          Current shipment address
                        </div>
                        <div className="mt-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-semibold text-slate-900">
                          {parcel.customer.address}
                        </div>
                      </div>

                      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11.5px] font-medium text-amber-900">
                        Manual mode: record the verified proposal here, then update the courier manually.
                      </div>

                      <div>
                        <label className="mb-1 block text-[11.5px] font-semibold text-slate-700">
                          Customer-verified corrected address
                        </label>
                        <textarea
                          rows={2}
                          value={correctedAddress}
                          onChange={(e) => setCorrectedAddress(e.target.value)}
                          placeholder="Enter complete corrected delivery address..."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-500 focus:border-[#2563eb] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[11.5px] font-semibold text-slate-700">
                          Verification evidence (min 10 chars)
                        </label>
                        <textarea
                          rows={2}
                          value={addressEvidence}
                          onChange={(e) => setAddressEvidence(e.target.value)}
                          placeholder="Who confirmed, how, when, and reference..."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[12px] text-slate-900 placeholder:text-slate-500 focus:border-[#2563eb] focus:outline-none"
                        />
                      </div>

                      <label className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[12px] font-medium text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={verifiedAddress}
                          onChange={(e) => setVerifiedAddress(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#2563eb]"
                        />
                        <span>I freshly verified this corrected address with the customer.</span>
                      </label>

                      <button
                        type="submit"
                        disabled={!canRecordAddress}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <MapPin className="h-4 w-4" />
                        <span>Record address proposal</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: ASSIGNMENT */}
            {actionTab === "assignment" && (
              <div className="space-y-3.5">
                <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-slate-950">
                      Case ownership
                    </span>
                    <span className="rounded-full bg-[#eff6ff] px-2.5 py-0.5 text-[10.5px] font-bold text-[#2563eb]">
                      {parcel.owner || "Unassigned"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTransferOpen((prev) => !prev)}
                      className="flex items-center justify-center gap-1.5 rounded-full bg-[#2563eb] px-3 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#1d4ed8] cursor-pointer"
                    >
                      <ArrowRightLeft className="h-3.5 w-3.5" />
                      <span>Transfer case</span>
                    </button>

                    <button
                      type="button"
                      disabled={!parcel.owner}
                      onClick={() => onReleaseToPool(parcel.id)}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-2 text-[12px] font-bold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Undo2 className="h-3.5 w-3.5 text-slate-600" />
                      <span>Release to pool</span>
                    </button>
                  </div>

                  {transferOpen && (
                    <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <label className="block text-[11px] font-bold text-slate-700">
                        Select new case owner
                      </label>
                      <select
                        value={targetAgent}
                        onChange={(e) => setTargetAgent(e.target.value)}
                        className="h-9 w-full rounded-full border border-slate-300 bg-white px-3 text-[12px] font-medium text-slate-900 focus:border-[#2563eb] focus:outline-none"
                      >
                        {NDR_AGENTS.map((a) => (
                          <option key={a.id} value={a.name}>
                            {a.name} ({a.openCount} open)
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          onTransferCase(parcel.id, targetAgent);
                          setTransferOpen(false);
                        }}
                        className="w-full rounded-full bg-slate-900 py-1.5 text-[12px] font-bold text-white hover:bg-slate-800 cursor-pointer"
                      >
                        Confirm transfer to {targetAgent}
                      </button>
                    </div>
                  )}

                  <div className="space-y-2.5 border-t border-slate-200 pt-3 text-[12px]">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-medium text-slate-600">
                        <UserCheck className="h-3.5 w-3.5 text-slate-500" />
                        Responsibility
                      </span>
                      <span className="font-bold text-slate-950">
                        {parcel.owner ? "Human owner assigned" : "In unassigned pool"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-600">Assigned at</span>
                      <span className="font-mono text-[11.5px] font-bold text-slate-900">
                        {parcel.assignedAt}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-600">Last staff action</span>
                      <span className="font-mono text-[11.5px] font-bold text-slate-900">
                        {parcel.lastStaffAction}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Automatic Human Assignment Toggle Card */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-bold text-slate-950">
                        Automatic human assignment
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                        Routes unassigned cases to the eligible agent with the fewest open NDR cases.
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={autoAssignEnabled}
                      onClick={onToggleAutoAssign}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        autoAssignEnabled ? "bg-[#2563eb]" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white transition-transform ${
                          autoAssignEnabled ? "translate-x-5.5" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
