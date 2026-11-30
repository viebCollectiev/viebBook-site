"use client";

import { useState } from "react";

type FlashcardProps = {
  front: string;
  back: string;
  className?: string;
  frontClassName?: string;
  backClassName?: string;
};

// A card that flips in 3D on click, Space or Enter. Reduced motion cross-fades instead.
export function Flashcard({ front, back, className = "", frontClassName = "", backClassName = "" }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={flipped ? `Antwort: ${back}` : `Frage: ${front}. Zum Umdrehen klicken.`}
      className={`group relative block w-full text-left [perspective:1200px] ${className}`}
    >
      <span
        className={`relative grid h-full w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <span
          className={`col-start-1 row-start-1 flex flex-col [backface-visibility:hidden] motion-reduce:transition-opacity ${frontClassName} ${
            flipped ? "motion-reduce:opacity-0" : ""
          }`}
        >
          {front}
        </span>
        <span
          className={`col-start-1 row-start-1 flex flex-col [backface-visibility:hidden] [transform:rotateY(180deg)] motion-reduce:[transform:none] ${backClassName} ${
            flipped ? "" : "motion-reduce:opacity-0"
          }`}
        >
          {back}
        </span>
      </span>
    </button>
  );
}
