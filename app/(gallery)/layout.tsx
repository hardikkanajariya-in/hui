// This route group exists for future gallery sub-pages (e.g., /about, /contact).
// The main gallery page is at app/page.tsx.
export default function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
