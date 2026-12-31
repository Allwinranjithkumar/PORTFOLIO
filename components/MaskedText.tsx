import { Fragment } from "react";

/**
 * Splits a line into words that sit behind their own mask, with an accent
 * period at the end. GSAP targets [data-word] and [data-period].
 */
export default function MaskedText({ text }: { text: string }) {
  const hasPeriod = text.endsWith(".");
  const words = (hasPeriod ? text.slice(0, -1) : text).split(" ");

  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="-mb-[0.16em] -mr-[0.06em] inline-block overflow-hidden pb-[0.16em] pr-[0.06em] align-bottom">
        <span data-word className="inline-block">
          {word}
          {hasPeriod && i === words.length - 1 && (
            <span data-period className="inline-block origin-bottom text-accent">
              .
            </span>
          )}
        </span>
      </span>
    </Fragment>
  ));
}
