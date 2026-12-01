"use client";

import { useEffect, useState } from "react";

const defaultPhrases = ["For Achieve", "For Compliance", "For Excellence"];

export default function TypewriterText({ phrases }) {
  const typewriterPhrases = phrases?.length ? phrases : defaultPhrases;
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleText, setVisibleText] = useState(
    () => typewriterPhrases[0] ?? defaultPhrases[0],
  );
  const [deleting, setDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const phrase = typewriterPhrases[phraseIndex];
    let timer;

    if (!deleting && !isPaused) {
      if (visibleText !== phrase) {
        timer = window.setTimeout(() => {
          setVisibleText(phrase.slice(0, visibleText.length + 1));
        }, 80);
      } else {
        timer = window.setTimeout(() => setIsPaused(true), 2000);
      }
    } else if (isPaused) {
      timer = window.setTimeout(() => {
        setIsPaused(false);
        setDeleting(true);
      }, 100);
    } else if (visibleText !== "") {
      timer = window.setTimeout(() => {
        setVisibleText(phrase.slice(0, visibleText.length - 1));
      }, 40);
    } else {
      timer = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % typewriterPhrases.length);
      }, 0);
    }

    return () => window.clearTimeout(timer);
  }, [deleting, phraseIndex, visibleText, isPaused, typewriterPhrases]);

  return (
    <span className="inline-block whitespace-nowrap font-bold text-red-700">
      {visibleText}
      <span className="ml-1 inline-block h-[0.85em] animate-pulse border-r-2 border-red-600 align-middle sm:border-r-[3px]" />
    </span>
  );
}
