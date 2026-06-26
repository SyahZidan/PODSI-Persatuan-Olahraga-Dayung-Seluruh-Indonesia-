export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-['Bebas_Neue'] tracking-wider text-[#1B2E5E]">{title}</h1>
        <p className="text-slate-500 max-w-md">
          Halaman ini sedang dalam tahap pengembangan sesuai dengan desain sistem PODSI.
        </p>
      </div>
    </div>
  );
}
