"use client";

import { useState, useMemo } from "react";
import { CheckCircle2 } from "lucide-react";
import ConversationSidebar from "@/components/ConversationSidebar";
import ChatThreadPanel from "@/components/ChatThreadPanel";
import CustomerDetailsPanel from "@/components/CustomerDetailsPanel";
import ErpStatusBar from "@/components/ErpStatusBar";
import {
  NewConversationModal,
  LinkOrderModal,
  ConversationToolModal,
} from "@/components/WorkspaceModals";
import {
  CURRENT_USER,
  WHATSAPP_ACCOUNTS,
  INITIAL_CONVERSATIONS,
  EXTRA_CONVERSATIONS,
  AVAILABLE_ORDERS,
} from "@/data/mockWorkspaceData";

export default function WhatsAppWorkspaceApp() {
  const [selectedAccount, setSelectedAccount] = useState(WHATSAPP_ACCOUNTS[0]);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [loadedExtra, setLoadedExtra] = useState(false);

  const [selectedId, setSelectedId] = useState("conv-nadia");

  // Customer & Order Details sidebar is hidden by default until toggled
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Queue filters (inside collapsible drawer)
  const [searchQuery, setSearchQuery] = useState("");
  const [queueTab, setQueueTab] = useState("all");
  const [otherView, setOtherView] = useState("default");
  const [dateRange, setDateRange] = useState("7d");

  // Modals & feedback
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [linkOrderOpen, setLinkOrderOpen] = useState(false);
  const [activeToolModal, setActiveToolModal] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const selectedConversation = useMemo(
    () => conversations.find((c) => c.id === selectedId) || null,
    [conversations, selectedId]
  );

  const mineCount = useMemo(
    () => conversations.filter((c) => c.assignedTo === CURRENT_USER.name).length,
    [conversations]
  );

  const poolCount = useMemo(() => {
    const initialPoolInList = INITIAL_CONVERSATIONS.filter((c) => c.inPool).length;
    const currentPoolInList = conversations.filter((c) => c.inPool).length;
    return 714 + (currentPoolInList - initialPoolInList);
  }, [conversations]);

  const allChatsCount =
    7319 + Math.max(0, conversations.length - INITIAL_CONVERSATIONS.length);

  const filteredConversations = useMemo(() => {
    return conversations.filter((conv) => {
      if (queueTab === "mine" && conv.assignedTo !== CURRENT_USER.name) {
        return false;
      }
      if (queueTab === "pool" && !conv.inPool) {
        return false;
      }

      if (otherView === "unread_open") {
        if (!(conv.unreadCount > 0 && conv.status === "OPEN")) return false;
      } else if (otherView === "awaiting_response") {
        if (!conv.awaitingResponse) return false;
      } else if (otherView === "failed_unknown") {
        if (!(conv.deliveryFailed || conv.customerName === "...")) return false;
      }

      if (dateRange === "today" && conv.lastMessageDateKey !== "today") {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matchesName = conv.customerName.toLowerCase().includes(q);
        const matchesPhone = conv.phone.toLowerCase().includes(q);
        const matchesOrder = conv.order?.id?.toLowerCase().includes(q);
        const matchesPreview = conv.lastMessageText.toLowerCase().includes(q);
        if (!matchesName && !matchesPhone && !matchesOrder && !matchesPreview) {
          return false;
        }
      }

      return true;
    });
  }, [conversations, queueTab, otherView, dateRange, searchQuery]);

  const handleSelectConversation = (id) => {
    setSelectedId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  };

  const handleAssignToMe = (id) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, assignedTo: CURRENT_USER.name, inPool: false, unreadCount: 0 }
          : c
      )
    );
    showToast(`Assigned to ${CURRENT_USER.name}. Composer unlocked.`);
  };

  const handleReleaseToPool = (id) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, assignedTo: null, inPool: true } : c
      )
    );
    showToast("Conversation released back to the unassigned Pool.");
  };

  const handleMarkResolved = (id) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = c.status === "RESOLVED" ? "OPEN" : "RESOLVED";
        return {
          ...c,
          status: nextStatus,
          awaitingResponse: nextStatus === "RESOLVED" ? false : c.awaitingResponse,
        };
      })
    );
    showToast("Conversation status updated.");
  };

  const handleReassignAgent = (id, agentName) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, assignedTo: agentName, inPool: false } : c
      )
    );
    showToast(`Conversation reassigned to ${agentName}.`);
  };

  const handleChangeStatus = (id, status) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    showToast(`Conversation marked as ${status}.`);
  };

  const handleSendMessage = (id, payload) => {
    const newMsgId = String(265900 + Math.floor(Math.random() * 900));
    const nowTime = "04:56 pm";
    const normalized =
      typeof payload === "string"
        ? { type: "text", text: payload }
        : payload;

    const previewFallback =
      normalized.text ||
      (normalized.type === "image"
        ? "📷 Photo"
        : normalized.type === "video"
        ? "🎥 Video"
        : normalized.type === "document"
        ? `📄 ${normalized.media?.fileName || "Document"}`
        : normalized.type === "voice"
        ? `🎤 Voice message (${normalized.media?.durationLabel || "0:01"})`
        : "");

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextMsg = {
          id: newMsgId,
          direction: "outbound",
          senderName: CURRENT_USER.name,
          type: normalized.type || "text",
          text: normalized.text || "",
          media: normalized.media || null,
          replyTo: normalized.replyTo || null,
          time: nowTime,
          dateGroup: "16 DEC 2026",
          status: "Delivered",
          wamid: `wamid.HBgM${c.phone}FQIAERgS${newMsgId}`,
        };
        return {
          ...c,
          lastMessageText: previewFallback,
          lastMessageTime: "1s ago",
          lastMessageDateKey: "today",
          awaitingResponse: false,
          unreadCount: 0,
          messages: [...c.messages, nextMsg],
        };
      })
    );
  };

  const handleLinkOrder = (convId, orderObj) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, order: orderObj } : c))
    );
    showToast(
      orderObj
        ? `Linked Order #${orderObj.id} to conversation.`
        : "Unlinked order from conversation."
    );
  };

  const handleCreateNewConversation = ({
    customerName,
    phone,
    city,
    orderId,
    initialMessage,
  }) => {
    const linkedOrder = orderId
      ? AVAILABLE_ORDERS.find((o) => o.id === orderId) || null
      : null;
    const initials =
      customerName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((s) => s[0].toUpperCase())
        .join("") || "WA";

    const newId = `conv-new-${Date.now()}`;
    const newConv = {
      id: newId,
      customerName,
      initials,
      avatarTone: "primary",
      phone,
      city,
      customerTier: "Not recorded",
      status: "OPEN",
      assignedTo: CURRENT_USER.name,
      inPool: false,
      unreadCount: 0,
      windowRemaining: "23h 59m left",
      windowActive: true,
      lastMessageText: initialMessage,
      lastMessageTime: "1s ago",
      lastMessageDateKey: "today",
      deliveryFailed: false,
      awaitingResponse: false,
      order: linkedOrder,
      contactSafety: {
        optedIn: true,
        riskLevel: "Low",
        lastChecked: "16 Dec 2026, 16:09 PKT",
        spamScore: "0.00",
      },
      messages: [
        {
          id: String(266000 + Math.floor(Math.random() * 500)),
          direction: "outbound",
          senderName: CURRENT_USER.name,
          text: initialMessage,
          time: "04:09 pm",
          dateGroup: "16 DEC 2026",
          status: "Delivered",
          templateName: "motifz_support_outreach_v1",
          wamid: `wamid.HBgM${phone}FQIAERgSNEW01`,
        },
      ],
    };

    setConversations((prev) => [newConv, ...prev]);
    setSelectedId(newId);
    showToast(`Started new WhatsApp thread with ${customerName}.`);
  };

  const handleLoadMore = () => {
    if (loadedExtra) return;
    setConversations((prev) => [...prev, ...EXTRA_CONVERSATIONS]);
    setLoadedExtra(true);
    showToast("Loaded additional conversations from Motifz_Erp archive.");
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast(`Synced ${selectedAccount.name} (${selectedAccount.phone}) queue.`);
    }, 600);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#f5f7fa]">
      {/* Full-Height Workspace Without Top Black Header */}
      <main className="flex min-h-0 flex-1 overflow-hidden">
        <ConversationSidebar
          accounts={WHATSAPP_ACCOUNTS}
          selectedAccount={selectedAccount}
          onSelectAccount={(acc) => {
            setSelectedAccount(acc);
            showToast(`Switched WhatsApp number to ${acc.name} (${acc.phone}).`);
          }}
          conversations={filteredConversations}
          selectedId={selectedId}
          onSelect={handleSelectConversation}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          queueTab={queueTab}
          onQueueTabChange={setQueueTab}
          otherView={otherView}
          onOtherViewChange={setOtherView}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          counts={{
            mine: mineCount,
            pool: poolCount,
            all: allChatsCount,
          }}
          totalDisplayedCount={loadedExtra ? 52 : 50}
          hasMore={!loadedExtra}
          onLoadMore={handleLoadMore}
          onRefresh={handleRefresh}
          onOpenNewChat={() => setNewChatOpen(true)}
          isRefreshing={isRefreshing}
        />

        <ChatThreadPanel
          conversation={selectedConversation}
          currentUser={CURRENT_USER}
          detailsOpen={detailsOpen}
          onToggleDetails={() => setDetailsOpen((prev) => !prev)}
          onOpenToolModal={setActiveToolModal}
          onAssignToMe={handleAssignToMe}
          onReleaseToPool={handleReleaseToPool}
          onMarkResolved={handleMarkResolved}
          onReassignAgent={handleReassignAgent}
          onChangeStatus={handleChangeStatus}
          onSendMessage={handleSendMessage}
          onCloseSelection={() => {
            setSelectedId(null);
            setDetailsOpen(false);
          }}
          onShowToast={showToast}
        />

        <CustomerDetailsPanel
          isOpen={detailsOpen && Boolean(selectedConversation)}
          onClose={() => setDetailsOpen(false)}
          conversation={selectedConversation}
          onOpenLinkOrder={() => setLinkOrderOpen(true)}
          onShowToast={showToast}
        />
      </main>

      <ErpStatusBar currentUser={CURRENT_USER} />

      {newChatOpen && (
        <NewConversationModal
          onClose={() => setNewChatOpen(false)}
          onCreate={handleCreateNewConversation}
        />
      )}

      {linkOrderOpen && selectedConversation && (
        <LinkOrderModal
          conversation={selectedConversation}
          onClose={() => setLinkOrderOpen(false)}
          onSelectOrder={handleLinkOrder}
        />
      )}

      {activeToolModal && selectedConversation && (
        <ConversationToolModal
          tool={activeToolModal}
          conversation={selectedConversation}
          onClose={() => setActiveToolModal(null)}
          onShowToast={showToast}
        />
      )}

      {toast && (
        <div className="fixed bottom-10 right-5 z-50 flex items-center gap-2 rounded-full border border-slate-700 bg-[#111827] px-4 py-2 text-[12.5px] font-medium text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2dd4bf]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
