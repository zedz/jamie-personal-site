"use client";

import { useEffect, useState } from "react";

export type SiteLanguage = "zh" | "en";

const STORAGE_KEY = "jz-lang";

export function useSiteLanguage(defaultLanguage: SiteLanguage = "en") {
  const [language, setLanguage] = useState<SiteLanguage>(defaultLanguage);
  const [restored, setRestored] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") {
        setLanguage(saved);
      }
    } catch {
      // Storage can be unavailable in privacy-restricted browsers.
    } finally {
      setRestored(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
    if (!restored) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The visible language switch still works without persistence.
    }
  }, [language, restored]);

  return { language, setLanguage };
}
