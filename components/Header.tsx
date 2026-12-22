"use client";
import { ArrowUpRight, Menu, X, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Magnet from "./react-bits/Magnet";
import { nav } from "../lib/content";
export function Brand() {
  return (
    <a href="/#home" className="brand" aria-label="Tornexus home">
      <img width="50" height="29" src="/tornexus-icon-white.svg" alt="" />
      <img
        width="171"
        height="18"
        src="/tornexus-wordmark-angular-white.svg"
        alt="Tornexus"
      />
    </a>
  );
}
export function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("home");
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function scroll() {
      header.current?.toggleAttribute("data-scrolled", scrollY > 48);
      set(
        nav
          .filter(
            ([, id]) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <
              innerHeight * 0.42,
          )
          .at(-1)?.[1] || "home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between h-full">
        <Brand />
        <button
          className="menu"
          ref={button}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "open" : ""}>
          {nav.map(([label, id]) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              href={"#" + id}
            >
              {label}
            </a>
          ))}
          <a className="btn primary mobile" href="#contact">
            Request Consultation <ArrowUpRight />
          </a>
        </nav>
        <Magnet
          wrapperClassName="desktop"
          padding={24}
          magnetStrength={15}
          maxOffset={5}
          spring={{ stiffness: 240, damping: 26 }}
        >
          <a className="btn primary" href="#contact">
            Request Consultation <ArrowUpRight />
          </a>
        </Magnet>
      </div>
    </header>
  );
}
export function InstrumentBar() {
  const [paused, set] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("paused", paused);
    window.dispatchEvent(new Event("motionchange"));
    return () => {
      document.documentElement.classList.remove("paused");
    };
  }, [paused]);
  return (
    <div className="instrument mono flex justify-between items-center">
      <span>
        Cebu, Philippines <span className="instrument-year">/ Est. 2026</span>
      </span>
      <button type="button" onClick={() => set(!paused)}>
        {paused ? (
          <Play size={14} aria-hidden="true" />
        ) : (
          <Pause size={14} aria-hidden="true" />
        )}
        {paused ? "Resume animation" : "Pause animation"}
      </button>
    </div>
  );
}
