"use client";

import { useEffect, useRef, useState } from "react";

interface TextSegment {
  text: string;
  italic?: boolean;
}

interface ScrollRevealHeadingProps {
  as?: "h1" | "h2";
  segments: TextSegment[];
  className?: string;
  tone?: "dark" | "light";
  immediate?: boolean;
}

export function ScrollRevealHeading({
  as = "h2",
  segments,
  className = "",
  tone = "dark",
  immediate = false,
}: ScrollRevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  // Flatten segments into individual word tokens preserving italic state
  const tokens: { word: string; italic?: boolean; key: number }[] = [];
  let counter = 0;
  for (const segment of segments) {
    const words = segment.text.trim().split(/\s+/).filter(Boolean);
    for (const word of words) {
      tokens.push({ word, italic: segment.italic, key: counter++ });
    }
  }

  const Tag = as;
  const unrevealedOpacity = tone === "light" ? "opacity-45" : "opacity-25";

  return (
    <Tag
      ref={containerRef}
      className={`font-display font-normal tracking-[-0.025em] [text-wrap:balance] ${className}`}
    >
      {tokens.map((token, idx) => (
        <span key={token.key}>
          <span
            style={{
              transitionDelay: immediate ? "0ms" : `${Math.min(idx * 35, 420)}ms`,
            }}
            className={`inline-block transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              revealed
                ? "opacity-100 translate-y-0"
                : `${unrevealedOpacity} translate-y-1`
            }`}
          >
            {token.italic ? (
              <em className="italic font-normal">{token.word}</em>
            ) : (
              token.word
            )}
          </span>
          {idx < tokens.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
