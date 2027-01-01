import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';
import { cards } from '../../lib/pages';

// Share cards (1200x630) for every page, drawn at build time in the brand colors with the regular logo.
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(cards()).map(k => ({ card: `${k}.png` })); }

const LOGO = path.join(process.cwd(), 'public/img/logo.png');
const RAJ = path.join(process.cwd(), 'app/lib/fonts/Rajdhani-Bold.ttf');
const WORK = path.join(process.cwd(), 'app/lib/fonts/WorkSans-Medium.ttf');

export async function GET(_req: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const c = cards()[card.replace(/\.png$/, '')];
  if (!c) return new Response('Not found', { status: 404 });
  const logo = `data:image/png;base64,${fs.readFileSync(LOGO).toString('base64')}`;
  const size = c.title.length > 48 ? 66 : c.title.length > 30 ? 80 : 96;
  const line = 'rgba(122,146,153,.14)';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#0A0A08', color: '#FFFFFF', position: 'relative',
        backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: '60px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={logo} width={190} height={114} alt="" />
          <div style={{ display: 'flex', fontFamily: 'Rajdhani', fontSize: 24, letterSpacing: 4, color: '#7A9299', textTransform: 'uppercase' }}>4700gfx.org</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'Rajdhani', fontSize: 28, letterSpacing: 5, color: '#7A9299', textTransform: 'uppercase', marginBottom: 22 }}>
            <div style={{ width: 44, height: 2, background: '#7A9299', marginRight: 18 }} />{`// ${c.kicker}`}
          </div>
          <div style={{ display: 'flex', fontFamily: 'Rajdhani', fontSize: size, lineHeight: 0.95, textTransform: 'uppercase', maxWidth: 1040, textWrap: 'balance' }}>{c.title}</div>
        </div>
        <div style={{ display: 'flex', fontFamily: 'Work Sans', fontSize: 24, color: 'rgba(232,232,232,.72)' }}>Custom websites for startups and Miami businesses</div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [
      { name: 'Rajdhani', data: fs.readFileSync(RAJ), weight: 700, style: 'normal' },
      { name: 'Work Sans', data: fs.readFileSync(WORK), weight: 500, style: 'normal' },
    ] },
  );
}
