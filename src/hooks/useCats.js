import { useEffect, useState } from 'react';

// Fetches the full list of breeds from the cat API.
const API_URL = 'https://api.thecatapi.com/v1/breeds';

// ------------------------------------------------------------
// Custom hook that fetches the list of cat breeds once on mount.
//
// Returns:
//   cats   – array of breeds (only those that have an image)
//   status – 'loading' | 'ready' | 'error', so callers can render
//            a spinner or an error message instead of empty state.
// ------------------------------------------------------------
export function useCats() {
  const [cats, setCats] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    // `cancelled` guards against setState after unmount – if the
    // user navigates away mid-fetch we don't want to update state
    // on a component that no longer exists.
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(API_URL);
        const breeds = await res.json();
        if (cancelled) return;

        // Drop breeds the API has no image for so they don't
        // show up as broken images in the list.
        setCats(breeds.filter(c => c.reference_image_id));
        setStatus('ready');
      } catch (err) {
        console.error(err);
        if (!cancelled) setStatus('error');
      }
    })();

    // Cleanup runs on unmount – flips the guard above.
    return () => { cancelled = true; };
  }, []);

  return { cats, status };
}