interface LoaderProps {
  /** "screen" fills the viewport, "inline" sits inside its parent, "button" is tiny */
  size?: "screen" | "inline" | "button";
  label?: string;
}

export default function Loader({ size = "inline", label }: LoaderProps) {
  const sizeMap = {
    screen: "w-8 h-8 border-2",
    inline: "w-6 h-6 border-2",
    button: "w-4 h-4 border-[1.5px]",
  };

  const wrapper =
    size === "screen"
      ? "fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas/85 backdrop-blur-sm"
      : size === "button"
      ? "inline-flex items-center justify-center"
      : "flex flex-col items-center justify-center py-8";

  return (
    <div className={wrapper} role="status" aria-live="polite">
      <div
        className={`${sizeMap[size]} rounded-full border-border-strong border-t-current animate-spin`}
      />
      {label && (
        <p className="mt-3 text-xs font-mono text-ink-muted">{label}</p>
      )}
    </div>
  );
}
