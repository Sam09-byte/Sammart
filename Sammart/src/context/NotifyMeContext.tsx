import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface Subscription {
  productId: number;
  phone: string;
  email: string;
  subscribedAt: string;
}

interface NotifyMeContextType {
  pendingProductId: number | null;
  openNotifyMe: (productId: number) => void;
  closeNotifyMe: () => void;
  subscriptions: Subscription[];
  subscribe: (productId: number, phone: string, email: string) => void;
  isSubscribed: (productId: number) => boolean;
}

const NotifyMeContext = createContext<NotifyMeContextType | null>(null);

function loadSubscriptions(): Subscription[] {
  try {
    return JSON.parse(localStorage.getItem("sammart_notify") ?? "[]");
  } catch {
    return [];
  }
}

export function NotifyMeProvider({ children }: { children: ReactNode }) {
  const [pendingProductId, setPendingProductId] = useState<number | null>(null);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(loadSubscriptions);

  const openNotifyMe = useCallback((productId: number) => setPendingProductId(productId), []);
  const closeNotifyMe = useCallback(() => setPendingProductId(null), []);

  const subscribe = useCallback((productId: number, phone: string, email: string) => {
    setSubscriptions(prev => {
      const already = prev.find(s => s.productId === productId && s.phone === phone);
      if (already) return prev;
      const next = [...prev, { productId, phone, email, subscribedAt: new Date().toISOString() }];
      localStorage.setItem("sammart_notify", JSON.stringify(next));
      return next;
    });
  }, []);

  const isSubscribed = useCallback(
    (productId: number) => subscriptions.some(s => s.productId === productId),
    [subscriptions],
  );

  return (
    <NotifyMeContext.Provider value={{ pendingProductId, openNotifyMe, closeNotifyMe, subscriptions, subscribe, isSubscribed }}>
      {children}
    </NotifyMeContext.Provider>
  );
}

export function useNotifyMe() {
  const ctx = useContext(NotifyMeContext);
  if (!ctx) throw new Error("useNotifyMe must be used inside NotifyMeProvider");
  return ctx;
}
