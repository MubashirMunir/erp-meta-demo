"use client";

import { useState } from "react";
import {
  MapPin,
  Award,
  Copy,
  Check,
  Package,
  Truck,
  CreditCard,
  ExternalLink,
  Link2,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  X,
} from "lucide-react";

const AVATAR_TONES = {
  primary: "bg-[#0f766e] text-white",
  indigo: "bg-[#3730a3] text-white",
  sky: "bg-[#0369a1] text-white",
  amber: "bg-[#b45309] text-white",
  rose: "bg-[#be123c] text-white",
  violet: "bg-[#6d28d9] text-white",
  slate: "bg-[#334155] text-white",
};

export default function CustomerDetailsPanel({
  isOpen,
  onClose,
  conversation,
  onOpenLinkOrder,
  onShowToast,
}) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [itemsExpanded, setItemsExpanded] = useState(false);

  const handleCopy = (key, value, label) => {
    if (!value) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    onShowToast(`${label} (${value}) copied to clipboard`);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const order = conversation?.order || null;
  const avatarTone = conversation
    ? AVATAR_TONES[conversation.avatarTone] || AVATAR_TONES.primary
    : AVATAR_TONES.primary;

  return (
    <>
      {/* Backdrop for slide-over drawer on compact screens (< xl) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/30 xl:hidden"
        />
      )}

      <aside
        aria-hidden={!isOpen}
        className={`shrink-0 overflow-hidden border-l bg-[#eef2f6] transition-all duration-250 ease-out max-xl:fixed max-xl:bottom-7 max-xl:right-0 max-xl:top-0 max-xl:z-40 max-xl:shadow-2xl ${
          isOpen
            ? "w-[344px] border-slate-300 opacity-100"
            : "w-0 border-transparent opacity-0 pointer-events-none"
        }`}
      >
        <div className="custom-scrollbar flex h-full w-[344px] flex-col overflow-y-auto p-4">
          {/* High-Contrast Drawer Header */}
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-slate-900">
                Customer &amp; Order Details
              </h3>
              {conversation && (
                <span className="rounded-full bg-[#0f766e] px-2 py-0.5 text-[10px] font-semibold text-white">
                  Synced
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              title="Close details sidebar"
              aria-label="Close details sidebar"
              className="flex h-7.5 w-7.5 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {/* Card 1: Customer Profile — High Contrast */}
            <div className="rounded-2xl border border-slate-300/90 bg-white p-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12.5px] font-bold ${avatarTone}`}
                >
                  {conversation ? conversation.initials : "WA"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-bold text-slate-950">
                    {conversation
                      ? conversation.customerName
                      : "No conversation selected"}
                  </div>
                  {conversation ? (
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="font-mono text-[12px] font-semibold text-slate-700">
                        {conversation.phone}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("phone", conversation.phone, "Phone number")
                        }
                        className="flex h-5.5 w-5.5 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950 cursor-pointer"
                        title="Copy phone number"
                      >
                        {copiedKey === "phone" ? (
                          <Check className="h-3.5 w-3.5 text-[#0f766e]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="mt-0.5 text-[12px] text-slate-600">—</div>
                  )}
                </div>
              </div>

              <div className="mt-3.5 space-y-2.5 border-t border-slate-200 pt-3 text-[12.5px]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-slate-600" />
                    City
                  </span>
                  <span className="font-bold text-slate-950">
                    {conversation ? conversation.city : "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Award className="h-3.5 w-3.5 text-slate-600" />
                    Customer tier
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      conversation && conversation.customerTier !== "Not recorded"
                        ? "bg-[#0f766e] text-white"
                        : "bg-slate-200 text-slate-800"
                    }`}
                  >
                    {conversation ? conversation.customerTier : "Not recorded"}
                  </span>
                </div>
              </div>
            </div>

            {/* Card 2: Linked Order Details — High Contrast */}
            <div className="rounded-2xl border border-slate-300/90 bg-white p-4 shadow-2xs">
              {order ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[15px] font-bold text-slate-950">
                        #{order.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("order", order.id, "Order ID")}
                        className="flex h-5.5 w-5.5 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200/70 hover:text-slate-950 cursor-pointer"
                        title="Copy Order ID"
                      >
                        {copiedKey === "order" ? (
                          <Check className="h-3.5 w-3.5 text-[#0f766e]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        order.status === "Delivered"
                          ? "bg-[#0f766e] text-white"
                          : order.status === "Dispatched"
                          ? "bg-sky-700 text-white"
                          : "bg-amber-600 text-white"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setItemsExpanded((prev) => !prev)}
                    className="mt-3 flex w-full items-center justify-between rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-[12.5px] font-semibold text-slate-900 transition-colors hover:bg-slate-200/80 cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-[#0f766e]" />
                      <span>{order.itemCount} item(s)</span>
                    </span>
                    {itemsExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-700" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-700" />
                    )}
                  </button>

                  {itemsExpanded && order.items && (
                    <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                      {order.items.map((item) => (
                        <div key={item.sku} className="text-[12px]">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="mt-1 flex items-center justify-between text-[11px] text-slate-700">
                            <span className="font-mono font-medium">
                              {item.sku} · Qty {item.qty}
                            </span>
                            <span className="font-bold text-slate-950">
                              {item.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#9fd4c8] bg-[#d8efe9] px-3 py-2 text-[12px] font-semibold text-[#0b4f4a]">
                    <Package className="h-4 w-4 shrink-0 text-[#0f766e]" />
                    <span className="truncate font-mono text-[11.5px] font-bold">
                      {order.shipmentCode}
                    </span>
                    <span className="opacity-60">·</span>
                    <span className="truncate font-bold">
                      {order.shipmentStatus}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-[12.5px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <Truck className="h-3.5 w-3.5 text-slate-600" />
                        Courier
                      </span>
                      <span className="font-bold text-slate-950">
                        {order.courier}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-700">Courier reference</span>
                      <div className="flex items-center gap-1">
                        <span className="font-mono text-[12px] font-bold text-slate-950">
                          {order.courierReference}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              "courierRef",
                              order.courierReference,
                              "Courier reference"
                            )
                          }
                          className="flex h-5.5 w-5.5 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200/70 hover:text-slate-950 cursor-pointer"
                        >
                          {copiedKey === "courierRef" ? (
                            <Check className="h-3.5 w-3.5 text-[#0f766e]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-slate-700">Provider booking</span>
                      <span className="font-mono text-[12px] font-bold text-slate-950">
                        {order.providerBooking}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700">
                        <CreditCard className="h-3.5 w-3.5 text-slate-600" />
                        Payment
                      </span>
                      <span className="font-bold text-slate-950">
                        {order.payment}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="font-bold text-slate-800">Total amount</span>
                      <span className="font-mono text-[15px] font-extrabold tabular-nums text-slate-950">
                        {order.totalAmount}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-200 pt-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        onShowToast(
                          `Opening Order #${order.id} in EliteERP Main Orders...`
                        )
                      }
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-2 text-[12.5px] font-bold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-200/80 cursor-pointer"
                    >
                      <span>Open in Main Orders</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-700" />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenLinkOrder}
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0f766e] px-3 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#0d5e58] cursor-pointer"
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      <span>Link / switch order</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] font-bold text-slate-900">
                      No linked order
                    </span>
                    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                      —
                    </span>
                  </div>

                  <div className="mt-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-100 px-3 py-2.5 text-[12px] font-medium text-slate-700">
                    Link an order to show shipment, courier tracking, and COD details.
                  </div>

                  <div className="mt-3 space-y-2 text-[12.5px]">
                    <div className="text-[12px] font-medium text-slate-600">
                      No shipment recorded
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-700">Payment</span>
                      <span className="font-semibold text-slate-700">—</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-700">Total amount</span>
                      <span className="font-semibold text-slate-700">—</span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-200 pt-3">
                    <button
                      type="button"
                      disabled
                      className="flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-[12px] font-semibold text-slate-500 cursor-not-allowed"
                    >
                      <span>Open in Main Orders</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>

                    {conversation && (
                      <button
                        type="button"
                        onClick={onOpenLinkOrder}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0f766e] px-3 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#0d5e58] cursor-pointer"
                      >
                        <Link2 className="h-3.5 w-3.5" />
                        <span>Link an order</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
