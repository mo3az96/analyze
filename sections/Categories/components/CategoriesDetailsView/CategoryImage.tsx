export function CategoryImage({ name, thumb }: { name: string; thumb: string }) {
  return (
    <div className="w-[200px] aspect-square bg-info-8 rounded-[24px] overflow-hidden flex items-center justify-center shrink-0">
      <img src={thumb} alt={name} />
    </div>
  );
}
