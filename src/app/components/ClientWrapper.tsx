"use client";

import { useEffect } from "react";
import { useStore } from "../store/useStore";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const dark = useStore((s) => s.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return <>{children}</>;
}
