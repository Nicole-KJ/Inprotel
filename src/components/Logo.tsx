// TODO: swap the monogram block below for the real logo (e.g. <Image src="/logo.svg" .../>)
// once it's provided — everything else in the header/footer will keep working as-is.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-cyan to-teal font-display text-sm font-bold text-ink">
        IP
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        INPROTEL
      </span>
    </span>
  );
}
