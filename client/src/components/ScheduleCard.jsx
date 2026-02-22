const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function daysUntil(targetDayName) {
  const today = new Date().getDay(); // 0 = Sunday
  const target = DAYS.findIndex((d) => d.toLowerCase() === targetDayName?.toLowerCase());
  if (target === -1) return null;
  const diff = (target - today + 7) % 7;
  return diff === 0 ? 7 : diff; // if today is the day, show next week
}

function nextPickupDate(targetDayName) {
  const days = daysUntil(targetDayName);
  if (days === null) return null;
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function ScheduleCard({ data }) {
  const { address, trashDay, rawMatch } = data;
  const nextPickup = nextPickupDate(trashDay);

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
      {/* Header */}
      <div className="bg-pgh-black px-6 py-4">
        <p className="text-pgh-gold text-xs font-bold uppercase tracking-widest mb-1">Schedule Found</p>
        <p className="text-white text-sm font-medium truncate" title={address}>
          {address || 'Your address'}
        </p>
      </div>

      {/* Trash */}
      <div className="bg-white px-6 py-5 flex items-center gap-4 border-b border-gray-100">
        <span className="text-4xl" role="img" aria-label="Trash">🗑️</span>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-0.5">Trash Pickup</p>
          {trashDay ? (
            <p className="text-2xl font-bold text-pgh-black">{trashDay}s</p>
          ) : (
            <p className="text-sm text-gray-500">Day not available</p>
          )}
        </div>
      </div>

      {/* Recycling */}
      <div className="bg-white px-6 py-5 flex items-center gap-4 border-b border-gray-100">
        <span className="text-4xl" role="img" aria-label="Recycling">♻️</span>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-0.5">Recycling Pickup</p>
          {trashDay ? (
            <>
              <p className="text-2xl font-bold text-pgh-black">{trashDay}s</p>
              <p className="text-xs text-gray-500 mt-0.5">Every other week (bi-weekly)</p>
            </>
          ) : (
            <p className="text-sm text-gray-500">Day not available</p>
          )}
        </div>
      </div>

      {/* Next pickup */}
      {nextPickup && (
        <div className="bg-pgh-gold-light px-6 py-4 flex items-center gap-3">
          <span className="text-2xl" role="img" aria-label="Calendar">📅</span>
          <div>
            <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-0.5">Next Pickup</p>
            <p className="text-sm font-bold text-pgh-black">{nextPickup}</p>
          </div>
        </div>
      )}

      {/* Debug / detail (dev only) */}
      {rawMatch && Object.keys(rawMatch).length > 0 && (
        <details className="bg-gray-50 px-6 py-3 text-xs text-gray-400">
          <summary className="cursor-pointer select-none">Raw API data</summary>
          <pre className="mt-2 overflow-auto">{JSON.stringify(rawMatch, null, 2)}</pre>
        </details>
      )}
    </div>
  );
}
