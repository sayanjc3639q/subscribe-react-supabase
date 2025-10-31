const IMAGEKIT_ENDPOINT = import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT || "";

export function getImageKitUrl(localPath, { width = 320, quality = 85 } = {}) {
  if (
    IMAGEKIT_ENDPOINT &&
    !IMAGEKIT_ENDPOINT.includes("your_id")
  ) {
    const cleanBase = IMAGEKIT_ENDPOINT.replace(/\/$/, "");
    const cleanPath = localPath.startsWith("/") ? localPath : `/${localPath}`;
    return `${cleanBase}${cleanPath}?tr=w-${width},q-${quality},f-auto`;
  }
  return localPath;
}
