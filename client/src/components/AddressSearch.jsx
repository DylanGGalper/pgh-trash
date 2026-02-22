import { useState } from 'react';

export default function AddressSearch({ onSearch, loading }) {
  const [address, setAddress] = useState('');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) {
      setValidationError('Please enter your street address.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-3">
        <label htmlFor="address" className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
          Street Address
        </label>
        <input
          id="address"
          type="text"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder="e.g. 1199 Penn Ave"
          autoComplete="street-address"
          className={`w-full px-4 py-3 text-base rounded-lg border-2 outline-none transition-colors
            focus:border-pgh-gold
            ${validationError ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'}
          `}
          disabled={loading}
          aria-describedby={validationError ? 'address-error' : undefined}
        />
        {validationError && (
          <p id="address-error" className="text-sm text-red-600" role="alert">
            {validationError}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-6 rounded-lg font-bold text-base bg-pgh-gold text-pgh-black
            hover:bg-pgh-gold-dark active:scale-95 transition-all
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Looking up…' : 'Find My Schedule'}
        </button>
        <p className="text-xs text-gray-500 text-center">
          Pittsburgh city-limits residential addresses only.
          Large apartment buildings may not be covered.
        </p>
      </div>
    </form>
  );
}
