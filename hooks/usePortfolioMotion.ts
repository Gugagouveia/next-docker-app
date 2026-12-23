"use client";
import { useEffect } from "react";

/** Native scrolling, a single scheduled frame, and viewport-scoped animation. */
export function usePortfolioMotion(onSectionChange: (id: string) => void) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollFrame = 0; let pointerFrame = 0;
    const updateScroll = () => {
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--reading-progress", `${max > 0 ? scrollY / max : 0}`);
      if (!reduced.matches) root.style.setProperty("--hero-shift", `${Math.min(scrollY, innerHeight) * .12}px`);
      scrollFrame = 0;
    };
    const onScroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); };
    const onPointer = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType !== "mouse" || pointerFrame) return;
      const { clientX, clientY } = event;
      pointerFrame = requestAnimationFrame(() => {
        root.style.setProperty("--pointer-x", `${clientX / innerWidth * 100}%`);
        root.style.setProperty("--pointer-y", `${clientY / innerHeight * 100}%`);
        const target = document.elementFromPoint(clientX, clientY)?.closest<HTMLElement>("[data-spotlight]");
        if (target) {
          const rect = target.getBoundingClientRect();
          target.style.setProperty("--spot-x", `${clientX - rect.left}px`);
          target.style.setProperty("--spot-y", `${clientY - rect.top}px`);
        }
        pointerFrame = 0;
      });
    };
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
        if (entry.isIntersecting) entry.target.querySelectorAll('[data-reveal="title"]').forEach(title => title.classList.add("is-visible"));
        if (entry.isIntersecting && entry.intersectionRect.height > 100) onSectionChange(entry.target.id);
      });
    }, { rootMargin: "-18% 0px -42% 0px", threshold: [0, .1, .4] });
    sections.forEach(section => sectionObserver.observe(section));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target);
      });
    }, { threshold: .1 });
    document.querySelectorAll('[data-reveal]:not([data-reveal="title"])').forEach(element => revealObserver.observe(element));
    // Dynamically imported sections must join the same observation lifecycle.
    const mutationObserver = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches("section[id]")) sectionObserver.observe(node);
        if (node.matches('[data-reveal]:not([data-reveal="title"])')) revealObserver.observe(node);
        node.querySelectorAll("section[id]").forEach(section => sectionObserver.observe(section));
        node.querySelectorAll('[data-reveal]:not([data-reveal="title"])').forEach(element => revealObserver.observe(element));
      }));
    });
    mutationObserver.observe(document.querySelector("main")!, { childList: true, subtree: true });
    document.body.classList.add("motion-ready"); updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll, { passive: true }); window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      sectionObserver.disconnect(); revealObserver.disconnect(); mutationObserver.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(scrollFrame); cancelAnimationFrame(pointerFrame); document.body.classList.remove("motion-ready");
    };
  }, [onSectionChange]);
}
