type PseudocodePanelProps = {
  lines: readonly string[];
  activeLine?: number;
};

export function PseudocodePanel({ lines, activeLine }: PseudocodePanelProps) {
  return (
    <ol className="rounded py-2 font-mono text-sm border-secondary-foreground border-2">
      {lines.map((line, index) => (
        <li
          key={index}
          aria-current={index === activeLine ? "step" : undefined}
          className={`whitespace-pre px-3 py-0.5 ${
            index === activeLine ? "bg-accent text-accent-foreground" : ""
          }`}
        >
          {line}
        </li>
      ))}
    </ol>
  );
}
