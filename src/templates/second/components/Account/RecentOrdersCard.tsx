"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { UserOrder } from "@/templates/second/types/account";
import Badge from "@/templates/second/components/ui/Badge";
import EmptyState from "@/templates/second/components/ui/EmptyState";
import Modal from "@/templates/second/components/ui/Modal";
import { formatMoney } from "@/lib/format";

interface RecentOrdersCardProps {
  orders: UserOrder[];
  title?: string;
  subtitle?: string;
  onViewAllClick?: () => void;
  showAll?: boolean;
  maxPreviewCount?: number;
  viewAllLabel?: string;
  className?: string;
  targetHeight?: number;
}

export default function RecentOrdersCard({
  orders,
  title = "Recent Orders",
  subtitle = "Track recent shipments and order receipts",
  onViewAllClick,
  showAll = false,
  maxPreviewCount = 3,
  viewAllLabel = "View All Orders",
  className = "",
  targetHeight,
}: RecentOrdersCardProps) {
  const [selectedOrder, setSelectedOrder] = useState<UserOrder | null>(null);
  const displayOrders = showAll ? orders : orders.slice(0, maxPreviewCount);

  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const checkScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const isOverflowing = el.scrollHeight > el.clientHeight + 4;
    setHasOverflow(isOverflowing);
    setCanScrollUp(el.scrollTop > 10);
    setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 10);
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [displayOrders, targetHeight]);

  const handleScrollUp = () => {
    listRef.current?.scrollBy({ top: -140, behavior: "smooth" });
  };

  const handleScrollDown = () => {
    listRef.current?.scrollBy({ top: 140, behavior: "smooth" });
  };

  const handleViewAll = () => {
    if (onViewAllClick) {
      onViewAllClick();
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      style={targetHeight ? { height: `${targetHeight}px` } : undefined}
      className={`rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs flex flex-col justify-between ${
        showAll ? "lg:h-[525px]" : ""
      } ${className}`}
    >
      <div className="flex flex-col gap-5 flex-1 min-h-0">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border/40 pb-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-ink tracking-tight">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Scroll Navigation Buttons (Visible when orders overflow height) */}
            {hasOverflow && (
              <div className="flex items-center gap-1 bg-surface-alt/70 p-1 rounded-lg border border-border/50">
                <button
                  type="button"
                  onClick={handleScrollUp}
                  disabled={!canScrollUp}
                  className="p-1 rounded text-ink hover:text-brand hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink transition-colors cursor-pointer disabled:cursor-not-allowed"
                  title="Scroll up"
                  aria-label="Scroll up"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleScrollDown}
                  disabled={!canScrollDown}
                  className="p-1 rounded text-ink hover:text-brand hover:bg-surface disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink transition-colors cursor-pointer disabled:cursor-not-allowed"
                  title="Scroll down"
                  aria-label="Scroll down"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            )}

            {onViewAllClick && !showAll && (
              <button
                type="button"
                onClick={handleViewAll}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-strong transition-colors cursor-pointer"
              >
                <span>{viewAllLabel}</span>
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Orders List */}
        {displayOrders.length === 0 ? (
          <EmptyState
            title="You have no recent orders."
            actionLabel="Start Shopping"
            actionHref="/"
            variant="plain"
          />
        ) : (
          <div
            ref={(node) => {
              listRef.current = node;
              if (node) checkScroll();
            }}
            className="flex-1 min-h-0 overflow-y-auto pr-1 sm:pr-2 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-muted"
          >
            <div className="flex flex-col divide-y divide-border/30">
            {displayOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 first:pt-0 last:pb-0 hover:bg-surface-alt/40 px-2 rounded-lg transition-colors"
              >
                {/* Left: Thumbnail & Details */}
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative h-14 w-14 shrink-0 rounded-lg border border-border/50 bg-surface-alt p-1.5 flex items-center justify-center">
                    <Image
                      src={order.primaryProductImage}
                      alt={order.primaryProductName}
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-ink truncate">
                      {order.primaryProductName}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                      <span className="font-mono">{order.orderNumber}</span>
                      <span>·</span>
                      <span>{order.date}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Status, Price & Action */}
                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pl-18 sm:pl-0">
                  <Badge status={order.status} />
                  <div className="text-base font-bold text-ink">
                    {formatMoney(order.totalAmount)}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="p-1.5 text-muted hover:text-brand rounded-lg hover:bg-surface-alt transition-colors cursor-pointer"
                    title="View order details"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}

        {/* Order Details Modal */}
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          eyebrow="Order Summary"
          title={selectedOrder?.orderNumber}
          footer={
            <>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2.5 rounded-lg border border-border text-ink hover:bg-surface-alt font-semibold text-sm transition-colors cursor-pointer"
              >
                Close
              </button>
              {selectedOrder && (
                <Link
                  href={`/contact?subject=Order%20${selectedOrder.orderNumber}`}
                  className="px-5 py-2.5 rounded-lg bg-brand text-white hover:bg-brand-strong font-semibold text-sm transition-colors"
                >
                  Get Help with Order
                </Link>
              )}
            </>
          }
        >
          {selectedOrder && (
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex justify-between items-center bg-surface-alt/60 p-3 rounded-lg">
                <span className="text-muted">Status</span>
                <Badge status={selectedOrder.status} />
              </div>

              <div className="flex justify-between items-center">
                <span className="text-muted">Order Date</span>
                <span className="font-semibold text-ink">{selectedOrder.date}</span>
              </div>

              {selectedOrder.trackingNumber && (
                <div className="flex justify-between items-center">
                  <span className="text-muted">Tracking Code</span>
                  <span className="font-mono font-semibold text-brand">
                    {selectedOrder.trackingNumber}
                  </span>
                </div>
              )}

              {selectedOrder.deliveryAddress && (
                <div className="flex flex-col gap-1 border-t border-border/30 pt-3">
                  <span className="text-xs font-semibold text-muted uppercase">
                    Shipping Address
                  </span>
                  <p className="text-ink">{selectedOrder.deliveryAddress}</p>
                </div>
              )}

              {selectedOrder.paymentMethod && (
                <div className="flex justify-between items-center border-t border-border/30 pt-3">
                  <span className="text-muted">Payment Method</span>
                  <span className="font-semibold text-ink">
                    {selectedOrder.paymentMethod}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center border-t border-border/40 pt-3 text-base font-bold text-ink">
                <span>Total Amount</span>
                <span>{formatMoney(selectedOrder.totalAmount)}</span>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
