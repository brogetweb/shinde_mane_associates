
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackWebsiteVisit } from '../../utils/visitorTracking';

export default function VisitTracker() {
  const location = useLocation();

  useEffect(() => {
    const page =
      location.pathname + location.search;

    trackWebsiteVisit(page);
  }, [location.pathname, location.search]);

  return null;
}
