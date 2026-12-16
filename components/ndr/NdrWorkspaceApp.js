"use client";

import { useState, useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import NdrQueueSidebar from "@/components/ndr/NdrQueueSidebar";
import NdrParcelDetail from "@/components/ndr/NdrParcelDetail";
import NdrActionsDrawer from "@/components/ndr/NdrActionsDrawer";
import ErpStatusBar from "@/components/ErpStatusBar";
import { CURRENT_USER } from "@/data/mockWorkspaceData";
import { INITIAL_NDR_CASES } from "@/data/mockNdrData";

export default function NdrWorkspaceApp() {
  const [cases, setCases] = useState(INITIAL_NDR_CASES);
  const [selectedId, setSelectedId] = useState(INITIAL_NDR_CASES[0].id);
  const [actionsOpen, setActionsOpen] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [ownershipTab, setOwnershipTab] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("all");
  const [storeFilter, setStoreFilter] = useState("All stores");
  const [stateFilter, setStateFilter] = useState("open_work");

  // Session receipts
  const [receipts, setReceipts] = useState([]);
  const [autoAssignEnabled, setAutoAssignEnabled] = useState(true);
  const [page, setPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const addReceipt = ({ trackingNumber, title, summary, status = "Completed" }) => {
    const id = `REC-${Math.floor(10000 + Math.random() * 89999)}`;
    setReceipts((prev) => [
      {
        id,
        trackingNumber,
        title,
        summary,
        status,
        timestamp: "16 Dec 2026, 17:55 PKT",
      },
      ...prev,
    ]);
  };

  const selectedParcel = useMemo(
    () => cases.find((c) => c.id === selectedId) || null,
    [cases, selectedId]
  );

  const mineCount = useMemo(
    () => cases.filter((c) => c.owner === CURRENT_USER.name).length,
    [cases]
  );

  const unassignedCount = useMemo(() => {
    const initialUnassigned = INITIAL_NDR_CASES.filter((c) => c.isUnassigned).length;
    const currentUnassigned = cases.filter((c) => c.isUnassigned).length;
    return 686 + (currentUnassigned - initialUnassigned);
  }, [cases]);

  const filteredCases = useMemo(() => {
    return cases.filter((item) => {
      if (ownershipTab === "mine" && item.owner !== CURRENT_USER.name) {
        return false;
      }
      if (ownershipTab === "unassigned" && !item.isUnassigned) {
        return false;
      }
      if (ownerFilter !== "all" && item.owner !== ownerFilter) {
        return false;
      }
      if (storeFilter !== "All stores" && item.store !== storeFilter) {
        return false;
      }
      if (stateFilter === "exceptions" && !item.isException) {
        return false;
      } else if (
        stateFilter !== "open_work" &&
        stateFilter !== "all" &&
        stateFilter !== "needs_attention" &&
        item.caseState !== stateFilter
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matchTracking = item.trackingNumber.toLowerCase().includes(q);
        const matchOrder = item.orderNumber.toLowerCase().includes(q);
        const matchOwner = (item.owner || "unassigned").toLowerCase().includes(q);
        const matchCustomer = item.customer.name.toLowerCase().includes(q);
        if (!matchTracking && !matchOrder && !matchOwner && !matchCustomer) {
          return false;
        }
      }
      return true;
    });
  }, [cases, ownershipTab, ownerFilter, storeFilter, stateFilter, searchQuery]);

  const handleQueueWhatsApp = (parcelId) => {
    const targetIds = [parcelId];
    const targetParcels = cases.filter((c) => targetIds.includes(c.id));

    setCases((prev) =>
      prev.map((c) => {
        if (!targetIds.includes(c.id)) return c;
        return {
          ...c,
          whatsappStatus: "Queued",
          whatsappTimestamp: "16 Dec 2026, 17:55 PKT",
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          timeline: [
            {
              id: `tl-${Date.now()}-${c.id}`,
              title: "WhatsApp verification queued",
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: "Fresh WhatsApp verification prompt queued for customer.",
              tone: "teal",
            },
            ...c.timeline,
          ],
        };
      })
    );

    targetParcels.forEach((p) => {
      addReceipt({
        trackingNumber: p.trackingNumber,
        title: "WhatsApp Verification Queued",
        summary: `Queued English NDR prompt to ${p.customer.phone} (${p.customer.name}).`,
      });
    });

    showToast(`Queued WhatsApp verification for ${targetIds.length} parcel(s).`);
  };

  const handleRecordDecision = (parcelId, { instruction, evidence }) => {
    const parcel = cases.find((c) => c.id === parcelId);
    if (!parcel) return;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== parcelId) return c;
        const nextVer = c.decisionVersion + 1;
        return {
          ...c,
          customerDecision: instruction,
          decisionVersion: nextVer,
          decisionEvidence: evidence,
          statusBadge: "Customer verified",
          caseState: "customer_verified",
          workflowStatus: "Verified",
          workflowNote: "Staff decision recorded",
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          timeline: [
            {
              id: `tl-${Date.now()}`,
              title: `Customer decision recorded (v${nextVer})`,
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: `${instruction} — Evidence: ${evidence}`,
              tone: "teal",
            },
            ...c.timeline,
          ],
        };
      })
    );

    addReceipt({
      trackingNumber: parcel.trackingNumber,
      title: "Customer Decision Recorded",
      summary: `${instruction} (v${parcel.decisionVersion + 1}).`,
    });
    showToast(`Decision recorded for parcel ${parcel.trackingNumber}.`);
  };

  const handleSubmitAddressCorrection = (
    parcelId,
    { correctedAddress, evidence }
  ) => {
    const parcel = cases.find((c) => c.id === parcelId);
    if (!parcel) return;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== parcelId) return c;
        return {
          ...c,
          addressCorrectionStatus: "Recorded",
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          customer: {
            ...c.customer,
            address: correctedAddress,
          },
          timeline: [
            {
              id: `tl-${Date.now()}`,
              title: "Shipment address correction recorded",
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: `Updated address: ${correctedAddress} · Evidence: ${evidence}`,
              tone: "teal",
            },
            ...c.timeline,
          ],
        };
      })
    );

    addReceipt({
      trackingNumber: parcel.trackingNumber,
      title: "Address Proposal Recorded",
      summary: `Shipment-only address updated to: ${correctedAddress}`,
    });
    showToast(`Address correction recorded for ${parcel.trackingNumber}.`);
  };

  const handleLogManualCourierAdvice = (parcelId) => {
    const parcel = cases.find((c) => c.id === parcelId);
    if (!parcel) return;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== parcelId) return c;
        return {
          ...c,
          courierInstruction: "Manual advice logged",
          courierInstructionNote: `Logged by ${CURRENT_USER.shortName}`,
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          timeline: [
            {
              id: `tl-${Date.now()}`,
              title: "Manual courier advice logged",
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: `Logged manual ${c.courier} follow-up for: ${c.customerDecision}.`,
              tone: "teal",
            },
            ...c.timeline,
          ],
        };
      })
    );

    addReceipt({
      trackingNumber: parcel.trackingNumber,
      title: "Manual Courier Advice Logged",
      summary: `Recorded manual ${parcel.courier} instruction (${parcel.customerDecision}).`,
    });
    showToast(`Manual courier advice logged for ${parcel.trackingNumber}.`);
  };

  const handleTransferCase = (parcelId, newOwner) => {
    const parcel = cases.find((c) => c.id === parcelId);
    if (!parcel) return;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== parcelId) return c;
        return {
          ...c,
          owner: newOwner,
          isUnassigned: false,
          assignedAt: "16 Dec 2026, 17:55 PKT",
          assignedAge: "Just assigned",
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          timeline: [
            {
              id: `tl-${Date.now()}`,
              title: `Case transferred to ${newOwner}`,
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: `Ownership transferred from ${c.owner || "Pool"} to ${newOwner}.`,
              tone: "neutral",
            },
            ...c.timeline,
          ],
        };
      })
    );

    addReceipt({
      trackingNumber: parcel.trackingNumber,
      title: "Case Ownership Transferred",
      summary: `Transferred responsibility to ${newOwner}.`,
    });
    showToast(`Transferred parcel ${parcel.trackingNumber} to ${newOwner}.`);
  };

  const handleReleaseToPool = (parcelId) => {
    const parcel = cases.find((c) => c.id === parcelId);
    if (!parcel) return;

    setCases((prev) =>
      prev.map((c) => {
        if (c.id !== parcelId) return c;
        return {
          ...c,
          owner: null,
          isUnassigned: true,
          assignedAt: "Unassigned",
          assignedAge: "In pool",
          lastStaffAction: "16 Dec 2026, 17:55 PKT",
          timeline: [
            {
              id: `tl-${Date.now()}`,
              title: "Case released to unassigned pool",
              timestamp: "16 Dec 2026, 17:55 PKT",
              actor: CURRENT_USER.name,
              detail: `Released from ${c.owner || "Agent"} back to shared NDR pool.`,
              tone: "warning",
            },
            ...c.timeline,
          ],
        };
      })
    );

    addReceipt({
      trackingNumber: parcel.trackingNumber,
      title: "Case Released to Pool",
      summary: "Returned to unassigned NDR queue.",
      status: "Warning",
    });
    showToast(`Released parcel ${parcel.trackingNumber} to unassigned pool.`);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("NDR queue refreshed · All times PKT (UTC+5).");
    }, 550);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f5f7fa]">
      <main className="flex min-h-0 flex-1 overflow-hidden">
        <NdrQueueSidebar
          cases={filteredCases}
          selectedId={selectedId}
          onSelect={setSelectedId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          ownershipTab={ownershipTab}
          onOwnershipTabChange={setOwnershipTab}
          ownerFilter={ownerFilter}
          onOwnerFilterChange={setOwnerFilter}
          storeFilter={storeFilter}
          onStoreFilterChange={setStoreFilter}
          stateFilter={stateFilter}
          onStateFilterChange={setStateFilter}
          counts={{
            mine: mineCount,
            unassigned: unassignedCount,
            all: 727,
            needAttention: 723,
            exceptions: 4,
          }}
          page={page}
          onPageChange={setPage}
          isRefreshing={isRefreshing}
          onRefresh={handleRefresh}
        />

        <NdrParcelDetail
          parcel={selectedParcel}
          receipts={receipts}
          actionsOpen={actionsOpen}
          onToggleActions={() => setActionsOpen((prev) => !prev)}
          onShowToast={showToast}
        />

        <NdrActionsDrawer
          isOpen={actionsOpen && Boolean(selectedParcel)}
          onClose={() => setActionsOpen(false)}
          parcel={selectedParcel}
          currentUserName={CURRENT_USER.name}
          checkedCount={0}
          autoAssignEnabled={autoAssignEnabled}
          onToggleAutoAssign={() => {
            setAutoAssignEnabled((prev) => !prev);
            showToast(
              `Automatic human assignment turned ${!autoAssignEnabled ? "ON" : "OFF"}.`
            );
          }}
          onQueueWhatsApp={handleQueueWhatsApp}
          onRecordDecision={handleRecordDecision}
          onSubmitAddressCorrection={handleSubmitAddressCorrection}
          onLogManualCourierAdvice={handleLogManualCourierAdvice}
          onTransferCase={handleTransferCase}
          onReleaseToPool={handleReleaseToPool}
        />
      </main>

      <ErpStatusBar currentUser={CURRENT_USER} />

      {toast && (
        <div className="fixed bottom-10 right-5 z-50 flex items-center gap-2 rounded-full border border-slate-700 bg-[#111827] px-4 py-2 text-[12.5px] font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
