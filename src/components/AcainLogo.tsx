export function AcainLogo({ className = "", variant = "default" }: { className?: string; variant?: "default" | "light" }) {
  if (variant === "light") {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <img src="/icon.png" alt="" className="h-19 w-19 object-contain" aria-hidden />
        <span className="font-bold text-base leading-tight text-white">
          Academia do{" "}
          <span className="text-accent">Intérprete</span>
        </span>
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="Academia do Intérprete"
      className={`h-20 w-auto object-contain ${className}`}
    />
  );
}
