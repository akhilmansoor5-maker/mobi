export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  return `${base}${path}${width ? `?w=${width}` : ""}`;
}
