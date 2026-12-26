import { ImageResponse } from 'next/og';

// The picture shown when your link is shared.
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'webCircuitUK: websites built in Clevedon';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, color: 'white', background: 'linear-gradient(120deg,#163a6b,#0e0b24 55%,#4a1a6e)' }}>
      <div style={{ fontSize: 44, color: '#00e5ff' }}>webCircuitUK</div>
      <div style={{ fontSize: 92, marginTop: 20 }}>Your business, switched on.</div>
      <div style={{ fontSize: 38, marginTop: 30 }}>Websites built in Clevedon. Free demo.</div>
    </div>,
    size,
  );
}
