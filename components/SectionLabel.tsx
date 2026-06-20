type SectionLabelProps = {
  children: string;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-ink/55">
      {children}
    </p>
  );
}
