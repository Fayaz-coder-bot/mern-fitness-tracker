export default function QuoteCard({ quote }) {
  if (!quote) return null;
  return (
    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-lg shadow-sm p-5">
      <p className="text-2xl mb-2">💪</p>
      <p className="text-lg font-medium leading-snug">
        &ldquo;{quote.text}&rdquo;
      </p>
      <p className="text-xs text-blue-100 mt-3">Quote of the day</p>
    </div>
  );
}