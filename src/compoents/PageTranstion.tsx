"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  children: React.ReactNode;
};

const PageTransition = ({ children }: Props) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stripsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!overlayRef.current) return;

    document.body.style.overflow = "hidden";

    overlayRef.current.innerHTML = "";
    stripsRef.current = [];

    // Create vertical strips
    for (let i = 0; i < 20; i++) {
      const strip = document.createElement("div");
      strip.className = "strip";
      overlayRef.current.appendChild(strip);
      stripsRef.current.push(strip);
    }

    // Start full width
    gsap.set(stripsRef.current, {
      scaleX: 1,
      transformOrigin: "left",
    });

    // Animate left → right wipe
    gsap.to(stripsRef.current, {
      scaleX: 0,
      duration: 1.7,
      stagger: 0.05,
      ease: "power4.inOut",
      transformOrigin: "right",
      onComplete: () => {
        document.body.style.overflow = "auto";
        overlayRef.current?.remove();
      },
    });
  }, []);

  return (
    <>
      <div ref={overlayRef} className="strip-overlay" />
      {children}
    </>
  );
};

export default PageTransition;
