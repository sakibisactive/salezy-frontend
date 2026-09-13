"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ModalPortalProps {
  children: ReactNode;
  isOpen?: boolean;
}

/** No-op subscribe: mount state never changes after the first client render. */
const subscribe = () => () => {};

export default function ModalPortal({ children, isOpen = true }: ModalPortalProps) {
  // `false` on the server, `true` once hydrated — without a setState in an
  // effect, which would cause a cascading re-render.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;
    // Lock background scroll only while the modal is actually open.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-[2px] animate-fade-in">
      {children}
    </div>,
    document.body
  );
}
