"use client";

import { useState, useEffect } from "react";
import DualPortraitCanvas from "@/components/DualPortraitCanvas";

// Reemplaza estas URLs con tus enlaces finales de Vercel cuando los publiques
const DEV_PORTFOLIO_URL = "https://github.com/rcm84";
const MINISTRY_PORTFOLIO_URL = "https://youtube.com/@reinonreforma";

type RealmMode = "center" | "human" | "tech";

export default function TwoRealmsLanding() {
  const [realm, setRealm] = useState<RealmMode>("center");

  useEffect(() => {
    let lastWheelTime = 0;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime < 450) return;

      if (e.deltaY > 25) {
        lastWheelTime = now;
        setRealm((prev) => (prev === "human" ? "center" : "tech"));
      } else if (e.deltaY < -25) {
        lastWheelTime = now;
        setRealm((prev) => (prev === "tech" ? "center" : "human"));
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 40) return;
      if (deltaY > 0) {
        setRealm((prev) => (prev === "human" ? "center" : "tech"));
      } else {
        setRealm((prev) => (prev === "tech" ? "center" : "human"));
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        setRealm((prev) => (prev === "human" ? "center" : "tech"));
      } else if (e.key === "ArrowUp") {
        setRealm((prev) => (prev === "tech" ? "center" : "human"));
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollState = realm === "tech" ? 1 : realm === "human" ? -1 : 0;

  return (
    <main className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden select-none px-5 sm:px-10 py-6">
      {/* Fondo 3D con giro de rostro sincronizado */}
      <DualPortraitCanvas scrollState={scrollState} />

      {/* Viñeta oscura para garantizar contraste total del texto */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black/75 via-black/35 to-black/85 pointer-events-none" />

      {/* HEADER SUPERIOR CON ESPACIO SEGURO */}
      <header className="relative z-20 flex items-center justify-between border-b border-white/10 pb-4">
        <button
          onClick={() => setRealm("center")}
          className="flex items-center gap-3 text-left group"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-white/80 group-hover:scale-125 transition-transform" />
          <span className="text-sm sm:text-base font-medium tracking-wide text-white/90">
            Two Realms by Raymer
          </span>
        </button>

        {/* Selector rápido de vista */}
        <nav className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
          <button
            onClick={() => setRealm("human")}
            className={`px-2.5 py-1 rounded border transition-colors ${
              realm === "human"
                ? "border-amber-400/70 bg-amber-400/15 text-amber-300"
                : "border-white/10 text-white/50 hover:text-white"
            }`}
          >
            01 · Spirit
          </button>
          <button
            onClick={() => setRealm("tech")}
            className={`px-2.5 py-1 rounded border transition-colors ${
              realm === "tech"
                ? "border-sky-400/70 bg-sky-400/15 text-sky-300"
                : "border-white/10 text-white/50 hover:text-white"
            }`}
          >
            02 · Systems
          </button>
        </nav>
      </header>

      {/* TÍTULO PRINCIPAL */}
      <section className="relative z-10 text-center mt-4 sm:mt-6 pointer-events-none">
        <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-white/55 mb-2">
          {realm === "center" && "LIVING INTERSECTION • 01 / 02"}
          {realm === "human" && "HUMAN & PROPHETIC CALLING • 01"}
          {realm === "tech" && "AI & SYSTEMS ARCHITECTURE • 02"}
        </p>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]">
          Two expressions.
          <br />
          One mission.
        </h1>
        <p className="mt-2.5 text-xs sm:text-sm text-white/70 max-w-md mx-auto">
          Building what transforms people and systems.
        </p>
      </section>

      {/* CONTENEDOR EXCLUSIVO DE PANELES */}
      <section className="relative z-20 w-full max-w-4xl mx-auto my-auto min-h-[230px] flex items-end">
        {/* PANEL 1: THE HUMAN REALM */}
        <div
          className={`w-full rounded-2xl border border-amber-400/25 bg-black/75 backdrop-blur-md p-5 sm:p-6 ${
            realm === "human" ? "realm-panel-active" : "realm-panel-hidden absolute inset-x-0 bottom-0"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono text-amber-300/90 mb-2">
            <span>● THE HUMAN REALM</span>
            <span>01</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            People before platforms.
          </h2>
          <p className="text-xs sm:text-sm text-white/70 mt-1 mb-4">
            A life of faith, family, restoration and creative expression.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
            {[
              { num: "01", label: "Family", href: MINISTRY_PORTFOLIO_URL },
              { num: "02", label: "Deliverance", href: MINISTRY_PORTFOLIO_URL },
              { num: "03", label: "Arts", href: MINISTRY_PORTFOLIO_URL },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:border-amber-400/60 hover:bg-amber-400/10 transition-all text-sm text-white"
              >
                <span>
                  <span className="font-mono text-xs text-amber-400 mr-2">{item.num}</span>
                  {item.label}
                </span>
                <span className="text-amber-300">↗</span>
              </a>
            ))}
          </div>

          <a
            href={MINISTRY_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-200 hover:bg-amber-400/25 transition-colors text-sm font-medium"
          >
            <span>Enter Reino en Reforma portfolio</span>
            <span>↗</span>
          </a>
        </div>

        {/* PANEL 2: THE TECHNOLOGY REALM */}
        <div
          className={`w-full rounded-2xl border border-sky-400/25 bg-black/75 backdrop-blur-md p-5 sm:p-6 ${
            realm === "tech" ? "realm-panel-active" : "realm-panel-hidden absolute inset-x-0 bottom-0"
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono text-sky-300/90 mb-2">
            <span>● THE TECHNOLOGY REALM</span>
            <span>02</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white">
            Systems built to serve.
          </h2>
          <p className="text-xs sm:text-sm text-white/70 mt-1 mb-4">
            Practical technology for healthier, more capable human systems.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
            {[
              { num: "01", label: "Skills", href: DEV_PORTFOLIO_URL },
              { num: "02", label: "Automation", href: DEV_PORTFOLIO_URL },
              { num: "03", label: "Health Systems", href: DEV_PORTFOLIO_URL },
              { num: "04", label: "AI Systems", href: DEV_PORTFOLIO_URL },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-white/15 bg-white/5 hover:border-sky-400/60 hover:bg-sky-400/10 transition-all text-xs sm:text-sm text-white"
              >
                <span>
                  <span className="font-mono text-[11px] text-sky-400 mr-1.5">{item.num}</span>
                  {item.label}
                </span>
                <span className="text-sky-300">↗</span>
              </a>
            ))}
          </div>

          <a
            href={DEV_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-sky-400/15 border border-sky-400/40 text-sky-200 hover:bg-sky-400/25 transition-colors text-sm font-medium"
          >
            <span>Enter Raymer Castañeda engineering portfolio</span>
            <span>↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER CON INDICADOR DE SCROLL LIMPIO Y ESPACIADO */}
      <footer className="relative z-20 pt-3 pb-4 text-center">
        <div className="inline-flex flex-col items-center gap-1.5">
          <div className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
            <span
              className={`w-1 h-2 rounded-full bg-white transition-transform duration-300 ${
                realm === "tech"
                  ? "translate-y-3 bg-sky-400"
                  : realm === "human"
                  ? "translate-y-0 bg-amber-400"
                  : "translate-y-1.5"
              }`}
            />
          </div>
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
            {realm === "center" && "SCROLL UP FOR SPIRIT • SCROLL DOWN FOR SYSTEMS"}
            {realm === "human" && "SCROLL DOWN TO RETURN OR ENTER SYSTEMS"}
            {realm === "tech" && "SCROLL UP TO RETURN OR ENTER SPIRIT"}
          </p>
        </div>
      </footer>
    </main>
  );
}
