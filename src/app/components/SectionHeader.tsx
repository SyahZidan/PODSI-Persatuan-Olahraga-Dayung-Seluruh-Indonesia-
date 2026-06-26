interface SectionHeaderProps {
  label: string;
  title: string;
  titleAccent?: string;
  description?: string;
  center?: boolean;
}

export function SectionHeader({ label, title, titleAccent, description, center }: SectionHeaderProps) {
  return (
    <div className={`mb-10 space-y-3 ${center ? 'text-center' : ''}`}>
      <span className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.28em] text-[#D4AF37] ${center ? 'justify-center' : ''}`}>
        <div className="w-8 h-0.5 bg-[#D4AF37]" /> {label}
      </span>
      <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-[#1B2E5E] md:text-4xl">
        {title}{' '}
        {titleAccent && <span className="text-[#D4AF37]">{titleAccent}</span>}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base text-slate-500 ${center ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
}
