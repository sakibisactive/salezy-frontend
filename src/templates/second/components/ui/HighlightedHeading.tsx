import type { ElementType, ReactNode } from "react";

interface HighlightedHeadingProps {
  text: string;
  /** Substring of `text` to accent. Case-insensitive; ignored when absent. */
  highlight?: string;
  as?: ElementType;
  className?: string;
  highlightClassName?: string;
}

/**
 * Renders a heading with one accented phrase.
 *
 * The phrase comes from the data rather than a hardcoded word match, so
 * editing the copy — or translating it — does not silently lose the accent.
 */
export default function HighlightedHeading({
  text,
  highlight,
  as: Tag = "h2",
  className = "",
  highlightClassName = "text-brand",
}: HighlightedHeadingProps) {
  let content: ReactNode = text;

  if (highlight) {
    const index = text.toLowerCase().indexOf(highlight.toLowerCase());
    if (index !== -1) {
      content = (
        <>
          {text.slice(0, index)}
          <span className={highlightClassName}>{text.slice(index, index + highlight.length)}</span>
          {text.slice(index + highlight.length)}
        </>
      );
    }
  }

  return <Tag className={className}>{content}</Tag>;
}
