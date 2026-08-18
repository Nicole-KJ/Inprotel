type SectionLabelProps = {
  index: string;
  label: string;
};

export function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 font-mono text-sm text-cyan">
      <span className="h-px w-8 bg-gradient-to-r from-cyan to-teal" />
      <span className="tracking-[0.3em] uppercase">
        {index} / {label}
      </span>
    </div>
  );
}
