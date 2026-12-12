"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MobileMenu } from "./mobile-menu";

type MenuState = { open: boolean; setOpen: (open: boolean) => void };
const MenuContext = createContext<MenuState | null>(null);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpenState] = useState(false);
  const setOpen = useCallback((v: boolean) => setOpenState(v), []);
  const close = useCallback(() => setOpenState(false), []);
  const value = useMemo(() => ({ open, setOpen }), [open, setOpen]);
  return (
    <MenuContext.Provider value={value}>
      {children}
      <MobileMenu open={open} onClose={close} />
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used inside MenuProvider");
  return ctx;
}
