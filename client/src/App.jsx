import AddressSearch from './components/AddressSearch.jsx';
import ScheduleCard from './components/ScheduleCard.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import { useSchedule } from './hooks/useSchedule.js';

export default function App() {
  const { status, data, errorMessage, fetchSchedule } = useSchedule();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-pgh-black py-5 px-4 shadow-md">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <span className="text-3xl" role="img" aria-label="Trash truck">🚛</span>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">
              Pittsburgh Trash &amp; Recycling
            </h1>
            <p className="text-pgh-gold text-xs font-medium">Pickup Schedule Lookup</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-4 py-8">
        <div className="max-w-lg mx-auto flex flex-col gap-6">
          {/* Search card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-base font-bold text-gray-800 mb-4">Enter your Pittsburgh address</h2>
            <AddressSearch
              onSearch={fetchSchedule}
              loading={status === 'loading'}
            />
          </div>

          {/* Results */}
          {status === 'loading' && (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 rounded-full border-4 border-pgh-gold border-t-transparent animate-spin" />
            </div>
          )}

          {status === 'success' && data && <ScheduleCard data={data} />}

          {status === 'error' && <ErrorMessage message={errorMessage} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-4 px-4">
        Schedule data provided by{' '}
        <a href="https://pgh.st" target="_blank" rel="noopener noreferrer" className="underline">
          PGH.ST
        </a>{' '}
        via Pittsburgh Dept. of Public Works.
      </footer>
    </div>
  );
}
