"use client";

type FeaturedImageControlProps = {
  imageUrl: string | null;
  onSelect: (url: string | null) => void;
};

export function FeaturedImageControl({
  imageUrl,
  onSelect,
}: FeaturedImageControlProps) {
  const handleClick = () => {
    const simulated = "https://placehold.co/600x400/e2e8f0/64748b?text=Featured";
    onSelect(imageUrl ? null : simulated);
  };

  if (imageUrl) {
    return (
      <div className="space-y-2">
        <div className="overflow-hidden rounded border border-slate-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl} alt="Featured" className="h-auto w-full" />
        </div>
        <button
          type="button"
          onClick={handleClick}
          className="text-sm text-blue-600 hover:underline"
        >
          Remove featured image
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full rounded border border-dashed border-slate-300 py-8 text-sm text-slate-600 transition hover:border-slate-400 hover:bg-slate-50"
    >
      Set featured image
    </button>
  );
}
