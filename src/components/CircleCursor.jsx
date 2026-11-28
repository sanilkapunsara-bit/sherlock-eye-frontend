import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label[for], summary";

export default function CircleCursor() {
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const pos = { x: -100, y: -100, tx: -100, ty: -100, ready: false };
    let rafId = 0;

    const tick = () => {
      if (reducedMotion.matches) {
        pos.x = pos.tx;
        pos.y = pos.ty;
      } else {
        pos.x += (pos.tx - pos.x) * 0.28;
        pos.y += (pos.ty - pos.y) * 0.28;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (Math.abs(pos.tx - pos.x) > 0.2 || Math.abs(pos.ty - pos.y) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      if (!pos.ready) {
        pos.x = e.clientX;
        pos.y = e.clientY;
        pos.ready = true;
      }
      setVisible(true);
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      setInteractive(!!target);
      schedule();
    };

    const onPointerDown = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      setPressed(true);
    };

    const onPointerUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[100] hidden md:block transition-opacity duration-150 ease-[var(--ease-out)] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`-ml-3 -mt-3 flex size-6 items-center justify-center rounded-full border transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] motion-reduce:transition-none ${
          pressed
            ? "scale-75 border-primary bg-primary/15"
            : interactive
              ? "scale-125 border-primary bg-primary/10"
              : "scale-100 border-foreground/75 bg-foreground/[0.04]"
        }`}
      >
        <span
          className={`size-1 rounded-full transition-colors duration-150 ${
            interactive || pressed ? "bg-primary" : "bg-foreground/80"
          }`}
        />
      </div>
    </div>
  );
}
