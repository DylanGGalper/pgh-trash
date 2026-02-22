export default function ErrorMessage({ message }) {
  return (
    <div
      role="alert"
      className="rounded-xl bg-red-50 border border-red-200 px-5 py-4 flex gap-3 items-start"
    >
      <span className="text-xl mt-0.5" aria-hidden="true">⚠️</span>
      <div>
        <p className="font-semibold text-red-700 text-sm">Address not found</p>
        <p className="text-red-600 text-sm mt-1">{message}</p>
        {message?.toLowerCase().includes('city-limits') && (
          <a
            href="https://www.pittsburghpa.gov/Resident-Services/Trash-Recycling"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 text-xs text-red-700 underline"
          >
            View the city's official trash &amp; recycling info →
          </a>
        )}
      </div>
    </div>
  );
}
