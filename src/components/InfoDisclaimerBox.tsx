interface InfoDisclaimerBoxProps {
  children: React.ReactNode;
  title?: string;
}

export default function InfoDisclaimerBox({ children, title }: InfoDisclaimerBoxProps) {
  return (
    <div className="rounded-xl border border-stone-200 bg-sand-100 p-6">
      {title && (
        <h3 className="mb-3 font-semibold text-stone-800">{title}</h3>
      )}
      <p className="text-sm leading-relaxed text-stone-600">{children}</p>
    </div>
  );
}
