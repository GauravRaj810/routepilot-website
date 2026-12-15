"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Globally with Confidence.",
  "via International Logistics.",
  "with 24/7 BPO Operations.",
  "through Smart IT Solutions.",
];

export default function TypewriterHeadline() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];
    const speed = deleting ? 38 : 72;

    const timer = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else if (!deleting && charIndex === current.length) {
        setTimeout(() => setDeleting(true), 1500);
      } else if (deleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else if (deleting && charIndex === 0) {
        setDeleting(false);
        setPhraseIndex((p) => (p + 1) % PHRASES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, phraseIndex]);

  return (
    <span className="text-sky-400 block h-[2.45em] overflow-hidden">
      {PHRASES[phraseIndex].slice(0, charIndex)}
      <span className="inline-block w-[3px] h-[0.88em] bg-sky-400 ml-1 align-middle animate-pulse" />
    </span>
  );
}
