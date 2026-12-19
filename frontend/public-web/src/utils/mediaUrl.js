const API_ORIGIN = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

export function resolveMediaUrl(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  if (
    /^https?:\/\//i.test(url) ||
    url.startsWith("data:") ||
    url.startsWith("blob:")
  ) {
    return url;
  }

  if (url.startsWith("/assets/") || url.startsWith("assets/")) {
    return url;
  }

  if (url.startsWith("/uploads/") || url.startsWith("uploads/")) {
    return `${API_ORIGIN}${url.startsWith("/") ? url : `/${url}`}`;
  }

  if (url.startsWith("/")) {
    return url;
  }

  return url;
}
