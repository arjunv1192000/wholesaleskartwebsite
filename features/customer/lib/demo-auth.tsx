"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type DemoCustomer = {
  name: string;
  email: string;
  company?: string;
};

type DemoAuthContextValue = {
  customer: DemoCustomer | null;
  isReady: boolean;
  login: (customer: DemoCustomer) => void;
  logout: () => void;
};

const authKey = "wholesaleskart-demo-customer";
const DemoAuthContext = createContext<DemoAuthContextValue | null>(null);

export function DemoAuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<DemoCustomer | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(authKey);
      if (stored) setCustomer(JSON.parse(stored) as DemoCustomer);
    } catch {
      setCustomer(null);
    } finally {
      setIsReady(true);
    }
  }, []);

  const value = useMemo<DemoAuthContextValue>(
    () => ({
      customer,
      isReady,
      login: (nextCustomer) => {
        setCustomer(nextCustomer);
        window.localStorage.setItem(authKey, JSON.stringify(nextCustomer));
      },
      logout: () => {
        setCustomer(null);
        window.localStorage.removeItem(authKey);
      }
    }),
    [customer, isReady]
  );

  return <DemoAuthContext.Provider value={value}>{children}</DemoAuthContext.Provider>;
}

export function useDemoAuth() {
  const context = useContext(DemoAuthContext);
  if (!context) throw new Error("useDemoAuth must be used within DemoAuthProvider");
  return context;
}
