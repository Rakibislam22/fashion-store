"use client";

// Pill-style category filter chips
export default function CategoryFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-10">
      {["All", ...categories].map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-5 py-2 text-sm font-sans border transition-colors ${
            active === cat
              ? "bg-primary text-primary-content border-primary"
              : "bg-base-100 text-base-content border-base-300 hover:border-primary"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
