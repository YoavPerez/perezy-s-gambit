import { useEffect, useState } from 'react';

/** Below Tailwind's `lg` breakpoint the board screens switch to the one-screen phone layout. */
const QUERY = '(max-width: 1023px)';

export function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return mobile;
}
