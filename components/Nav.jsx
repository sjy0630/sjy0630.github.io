"use client";

import { useEffect, useRef } from "react";
import styles from "./Nav.module.css";

// Ordinary fragment links and a native disclosure also work before hydration.
function enhanceNav(header) {
  const track = header.querySelector("[data-track]");
  const menu = header.querySelector("details");
  const items = Array.from(track.querySelectorAll("a"), (link) => ({
    link,
    mobileLink: menu.querySelector(`a[href="${link.hash}"]`),
    target: document.getElementById(link.hash.slice(1)),
  })).filter(({ target }) => target);
  if (!items.length) return;

  let current;
  let frame;
  let preview;
  function moveMarker(link) {
    track.style.setProperty("--marker-x", `${link.offsetLeft}px`);
    track.style.setProperty("--marker-width", `${link.offsetWidth}px`);
  }

  // Preview a destination without losing the current reading position.
  function previewLink(event) {
    if (event.pointerType === "touch" || !event.target.matches("a")) return;
    preview = event.target;
    moveMarker(preview);
  }
  function restoreMarker() {
    preview = null;
    moveMarker(current.link);
  }

  function update(resized = false) {
    // Use a reading line near the top. The last section may be too short
    // to reach it, especially on a large monitor.
    const line = Math.max(110, Math.min(innerHeight * 0.24, 210));
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atEnd
      ? items.find(({ link, target }) => link.hash === location.hash && target.getBoundingClientRect().top >= 68) || items.at(-1)
      : items.findLast(({ target }) => target.getBoundingClientRect().top <= line) || items[0];
    if (current === active && !resized) return;

    moveMarker(preview || active.link);
    if (current === active) return;
    current?.link.removeAttribute("aria-current");
    current?.mobileLink.removeAttribute("aria-current");
    active.link.setAttribute("aria-current", "location");
    active.mobileLink.setAttribute("aria-current", "location");
    current = active;
  }

  function onScroll() {
    if (preview) restoreMarker();
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      update();
    });
  }

  function dismiss(event) {
    if (menu.open && (!menu.contains(event.target) || event.target.closest("a"))) {
      menu.open = false;
    }
  }
  function onKey(event) {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
  function onFocus(event) {
    if (!menu.contains(event.target)) menu.open = false;
  }

  const resize = new ResizeObserver(() => update(true));
  track.addEventListener("pointerover", previewLink);
  track.addEventListener("pointerleave", restoreMarker);
  track.addEventListener("focusin", previewLink);
  track.addEventListener("focusout", restoreMarker);
  resize.observe(track);
  resize.observe(document.body);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", onScroll);
  document.addEventListener("click", dismiss);
  document.addEventListener("keydown", onKey);
  document.addEventListener("focusin", onFocus);
  update();
  return () => {
    resize.disconnect();
    track.removeEventListener("pointerover", previewLink);
    track.removeEventListener("pointerleave", restoreMarker);
    track.removeEventListener("focusin", previewLink);
    track.removeEventListener("focusout", restoreMarker);
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("hashchange", onScroll);
    document.removeEventListener("click", dismiss);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("focusin", onFocus);
  };
}

export default function Nav({ name, ui, hasPublications, hasPosts }) {
  const header = useRef(null);
  useEffect(() => enhanceNav(header.current), [ui, hasPosts, hasPublications]);

  const zh = ui.switchLang === "en";
  const links = [
    "about", "news", "research", "projects", "experience",
    hasPublications && "publications", "honors", hasPosts && "writing",
  ].filter(Boolean).map((id) => (
    <a href={`#${id}`} key={id}>{ui.nav[id === "writing" ? "notes" : id]}</a>
  ));

  return (
    <header ref={header} className={styles.header} data-nav="">
      <div className={`page-shell ${styles.bar}`}>
        <a href={ui.homeHref} className={`font-serif ${styles.name}`}>{name}</a>
        <nav className={styles.nav} aria-label={zh ? "页面导航" : "Main navigation"}>
          <div data-track="" className={styles.track}>{links}</div>
          <a className={styles.language} href={ui.switchHref} lang={ui.switchLang} hrefLang={ui.switchLang}>
            {ui.switchLabel}
          </a>
          <details className={styles.menu}>
            <summary aria-label={zh ? "页面目录" : "Sections"} />
            <div className={styles.panel}>{links}</div>
          </details>
        </nav>
      </div>
    </header>
  );
}
