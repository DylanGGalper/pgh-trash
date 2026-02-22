import { useState } from 'react';

export function useSchedule() {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [data, setData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  async function fetchSchedule(address) {
    setStatus('loading');
    setData(null);
    setErrorMessage('');

    try {
      const res = await fetch(`/api/schedule?address=${encodeURIComponent(address)}`);
      const json = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(json.error || 'Something went wrong. Please try again.');
        return;
      }

      setData(json);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  }

  return { status, data, errorMessage, fetchSchedule };
}
