import { Router } from 'express';
import fetch from 'node-fetch';

const router = Router();

const PGH_ST_API = 'http://www.pgh.st/api/data/location';

router.get('/', async (req, res) => {
  const { address } = req.query;

  if (!address || !address.trim()) {
    return res.status(400).json({ error: 'address query parameter is required' });
  }

  let pghData;
  try {
    const url = `${PGH_ST_API}?search=${encodeURIComponent(address.trim())}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      throw new Error(`PGH.ST returned ${response.status}`);
    }
    pghData = await response.json();
  } catch (err) {
    console.error('PGH.ST fetch error:', err.message);
    return res.status(502).json({ error: 'Unable to reach the schedule service. Please try again.' });
  }

  // PGH.ST returns an array of matching results
  const results = Array.isArray(pghData) ? pghData : pghData?.results ?? [];

  if (results.length === 0) {
    return res.status(404).json({
      error: 'Address not found. PGH.ST covers Pittsburgh city-limits residential addresses only.',
    });
  }

  // Use the first (best) match
  const match = results[0];

  // Field names from PGH.ST — adjust if API returns different keys
  const trashDay =
    match.day_of_week ?? match.day ?? match.pickup_day ?? match.weekday ?? null;
  const fullAddress =
    match.full_address ?? match.address ?? match.label ?? `${match.low ?? ''}-${match.high ?? ''} ${match.street_name ?? match.street ?? ''}`.trim();

  return res.json({
    found: true,
    address: fullAddress,
    trashDay,
    rawMatch: match,
  });
});

export default router;
