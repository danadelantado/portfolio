import { useEffect, useRef, useState } from "react";

/** Typewriter effect that rotates through several lines. */
export function useTyping(lines: string[], speed = 45, pause = 1600) {
  const [text, setText] = useState("");
  const state = useRef({ line: 0, char: 0, deleting: false });

  useEffect(() => {
    state.current = { line: 0, char: 0, deleting: false };
    setText("");
    let timer: number;
    const tick = () => {
      const s = state.current;
      const full = lines[s.line];
      if (!s.deleting) {
        s.char++;
        setText(full.slice(0, s.char));
        if (s.char === full.length) {
          s.deleting = true;
          timer = window.setTimeout(tick, pause);
          return;
        }
      } else {
        s.char--;
        setText(full.slice(0, s.char));
        if (s.char === 0) {
          s.deleting = false;
          s.line = (s.line + 1) % lines.length;
        }
      }
      timer = window.setTimeout(tick, s.deleting ? speed / 2 : speed);
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, [lines, speed, pause]);

  return text;
}

/** Marks the element as visible once it enters the viewport. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible };
}

/** Active section based on scroll position, for the menu. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);

  return active;
}
