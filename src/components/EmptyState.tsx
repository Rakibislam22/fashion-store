// Shown when a category filter returns zero products
export default function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-5xl mb-4">🔍</span>
      <h3 className="font-display text-xl mb-2">Nothing here yet</h3>
      <p className="font-sans text-sm text-base-content/60">{message}</p>
    </div>
  );
}
