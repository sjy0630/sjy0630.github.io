"use client";

import { useEffect } from "react";

export default function HtmlLang({ lang }) {
  useEffect(() => {
    if (lang) document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
