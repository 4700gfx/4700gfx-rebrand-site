// Loads /js/track.js with the tracking IDs set in Vercel. With no IDs set, it still records
// where each visitor came from (for the lead emails) and loads no outside script.
//   NEXT_PUBLIC_GA_ID           Google Analytics 4 measurement ID, like G-XXXXXXXXXX
//   NEXT_PUBLIC_META_PIXEL_ID   Meta Pixel (dataset) ID, numbers only
//   NEXT_PUBLIC_TIKTOK_PIXEL_ID TikTok Pixel ID
const clean = (v?: string) => (v || '').replace(/[^A-Za-z0-9-]/g, '');

export default function Tracking() {
  const cfg = {
    ga: clean(process.env.NEXT_PUBLIC_GA_ID),
    meta: clean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    tiktok: clean(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
  };
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `window.GFX_TRACK=${JSON.stringify(cfg)};` }} />
      <script src="/js/track.js" defer />
    </>
  );
}
