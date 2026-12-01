/** Resolve a supplied local image name from public/images. */
export const asset = (path: string) => path.startsWith("/") ? path : `/images/${path}`;
