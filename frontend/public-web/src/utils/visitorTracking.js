
const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const VISITOR_KEY = 'website_visitor_id';

function getVisitorId() {
  let visitorId = localStorage.getItem(VISITOR_KEY);

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, visitorId);
  }

  return visitorId;
}

export async function trackWebsiteVisit(page) {
  try {
    const visitorId = getVisitorId();

    await fetch(`${API_URL}/website-visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        visitorId,
        page,
        referrer: document.referrer || '',
      }),
      keepalive: true,
    });
  } catch (error) {
    console.error('Website visit tracking error:', error);
  }
}
