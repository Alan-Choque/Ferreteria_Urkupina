"use client";
import React from "react";
type Toast = { id: number; message: string };
type Ctx = { show: (message: string) => void };

const ToastCtx = React.createContext<Ctx | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const idRef = React.useRef(1);

  const show = React.useCallback((message: string) => {
    const id = idRef.current++;
    setToasts((t) => [...t, { id, message }]);
    // auto-hide en 2.2s
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
  }, []);

  return (
    <ToastCtx.Provider value={{ show }}>
      {children}
      {/* Portal simple */}
      <div className="pointer-events-none fixed inset-0 z-[9999] flex flex-col items-end gap-2 p-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="px-4 py-3 text-sm bg-white border pointer-events-auto rounded-xl border-neutral-200 shadow-card"
            role="status" aria-live="polite"
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastCtx);
  if (!ctx) throw new Error("useToast debe usarse dentro de <ToastProvider>");
  return ctx;
}
