import { fillDown, hashString, peakDetail, ridge, seeded, trees, yAt, type Pt } from '@/lib/landscape';

/**
 * A small Himalayan landscape for a song, drawn from its title — the same
 * song always gets the same picture. Time of day, peaks, sun or moon, and
 * details (village, terraces, river, birds) all vary from song to song.
 */

const S = 400; // square canvas

type Time = 'dawn' | 'day' | 'dusk' | 'night';

interface Palette {
  skyTop: string;
  skyBottom: string;
  light: string; // sun or moon
  far: string;
  farFace: string;
  snow: string;
  snowShade: string;
  mid: string;
  mist: string;
  forest: string;
  near: string;
  river: string;
  wall: string;
  roof: string;
  window?: string;
  bird: string;
}

const PALETTES: Record<Time, Palette> = {
  dawn: {
    skyTop: '#E6C3B4', skyBottom: '#F8EADF', light: '#F2B27F',
    far: '#C3B4C3', farFace: '#A796AD', snow: '#FFF7F2', snowShade: '#EBD8D9',
    mid: '#998FA6', mist: '#F8EADF', forest: '#5E6B71', near: '#394946',
    river: '#F3D6C2', wall: '#EFE6DD', roof: '#5B6970', bird: '#5E5866',
  },
  day: {
    skyTop: '#C6D6E2', skyBottom: '#EEF1F0', light: '#FFFFFF',
    far: '#B9C6D0', farFace: '#9FAFBC', snow: '#FFFFFF', snowShade: '#D9E2EA',
    mid: '#93A5B3', mist: '#F1F2EE', forest: '#56695E', near: '#33463B',
    river: '#DCE7EE', wall: '#E8E5DD', roof: '#5B6970', bird: '#4A5157',
  },
  dusk: {
    skyTop: '#C27766', skyBottom: '#F0C39A', light: '#F9E3BA',
    far: '#9A7385', farFace: '#7C596B', snow: '#F6DACF', snowShade: '#DDB5B2',
    mid: '#6F5469', mist: '#E8B38E', forest: '#443D53', near: '#292636',
    river: '#EFC39C', wall: '#E7D3C1', roof: '#3A3446', bird: '#3F3346',
  },
  night: {
    skyTop: '#0D131B', skyBottom: '#223148', light: '#E2C27A',
    far: '#3A4A5F', farFace: '#2B394B', snow: '#C7D2DC', snowShade: '#97A6B5',
    mid: '#27344A', mist: '#223148', forest: '#192332', near: '#0E151E',
    river: '#3A4A5F', wall: '#2A3444', roof: '#161E2A', window: '#E2C27A', bird: '#000000',
  },
};

const TIMES: Time[] = ['dawn', 'day', 'dusk', 'night'];

export interface SongArtProps {
  seed: string;
  /** Accessible name; leave empty when the art sits next to the song title */
  label?: string;
  className?: string;
}

export default function SongArt({ seed, label, className }: SongArtProps) {
  const h = hashString(seed);
  const r = seeded(h);
  const time = TIMES[h % 4];
  const p = PALETTES[time];
  const id = `art${h.toString(36)}`;

  /* --- the great range: 2 or 3 snow peaks --- */
  const peaks = 2 + Math.floor(r() * 2);
  const seg = S / peaks;
  const far: Pt[] = [[0, 196 + r() * 34]];
  const apexIdx: number[] = [];
  for (let i = 0; i < peaks; i++) {
    const ax = i * seg + seg * (0.3 + r() * 0.4);
    const ay = 92 + r() * 72;
    far.push([ax, ay]);
    apexIdx.push(far.length - 1);
    if (i < peaks - 1) far.push([(i + 1) * seg + (r() - 0.5) * 20, 188 + r() * 34]);
  }
  far.push([S, 196 + r() * 34]);
  const peakShapes = apexIdx.map((i) => peakDetail(far[i], far[i - 1], far[i + 1], 0.38 + r() * 0.12));

  /* --- sun or moon --- */
  const lightX = 70 + r() * 260;
  const lightY = time === 'day' ? 62 + r() * 30 : time === 'night' ? 58 + r() * 40 : 128 + r() * 34;
  const lightR = time === 'dusk' ? 34 : time === 'dawn' ? 28 : time === 'day' ? 17 : 15;

  /* --- middle range, deodar ridge, near hill --- */
  const midPts: Pt[] = [[0, 238 + r() * 26]];
  for (let x = 80; x < S; x += 80) midPts.push([x, 226 + r() * 46]);
  midPts.push([S, 238 + r() * 26]);
  const mid = ridge(midPts, 12, 4, h + 3);

  const forestPts: Pt[] = [[0, 290 + r() * 16]];
  for (let x = 100; x < S; x += 100) forestPts.push([x, 278 + r() * 26]);
  forestPts.push([S, 290 + r() * 16]);
  const forest = ridge(forestPts, 10, 3, h + 5);

  const nearPts: Pt[] = [[0, 342 + r() * 14], [140, 330 + r() * 16], [270, 336 + r() * 14], [S, 326 + r() * 18]];
  const near = ridge(nearPts, 14, 2.5, h + 7);

  /* --- details, chosen per song --- */
  const hasVillage = r() < 0.55;
  const hasRiver = !hasVillage || r() < 0.3;
  const hasTerraces = r() < 0.45;
  const hasBirds = time !== 'night' && r() < 0.6;
  const villageX = 190 + r() * 130;
  const houses = hasVillage
    ? [0, 1, 2].slice(0, 2 + Math.floor(r() * 2)).map((k) => {
        const x = villageX + k * 22;
        return { x, y: yAt(near, x) - 6 + k };
      })
    : [];

  const stars = time === 'night'
    ? Array.from({ length: 22 }, () => ({ x: r() * S, y: r() * 150, rad: 0.6 + r() * 1.1, o: 0.35 + r() * 0.55 }))
    : [];

  const riverStart = 80 + r() * 120;
  const riverPath = `M${riverStart} ${S} C ${riverStart + 70} 380, ${riverStart - 40} 366, ${riverStart + 40} ${yAt(near, riverStart + 40) + 4}`;

  const terraces = hasTerraces
    ? [0, 1, 2, 3].map((k) => {
        const pts: Pt[] = [];
        const from = hasVillage ? villageX - 70 : 40;
        for (let x = from - k * 4; x <= from + 150 + k * 6; x += 12) pts.push([x, yAt(near, x) + 9 + k * 9]);
        return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')}`;
      })
    : [];

  const birds = hasBirds
    ? [0, 1, 2].map((k) => {
        const bx = 60 + r() * 280;
        const by = 40 + r() * 60;
        const w = 4 + k;
        return `M${bx.toFixed(1)} ${by.toFixed(1)} q${w} -${w} ${w * 2} 0 q${w} -${w} ${w * 2} 0`;
      }).join(' ')
    : '';

  return (
    <svg
      className={className}
      viewBox={`0 0 ${S} ${S}`}
      preserveAspectRatio="xMidYMid slice"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.skyTop} />
          <stop offset="1" stopColor={p.skyBottom} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={p.light} stopOpacity={time === 'night' ? 0.25 : 0.6} />
          <stop offset="1" stopColor={p.light} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.mist} stopOpacity="0" />
          <stop offset="0.5" stopColor={p.mist} stopOpacity={time === 'night' ? 0.5 : 0.75} />
          <stop offset="1" stopColor={p.mist} stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width={S} height={S} fill={`url(#${id}-sky)`} />

      {stars.map((s, i) => (
        <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.rad.toFixed(2)} fill="#FFFFFF" opacity={s.o.toFixed(2)} />
      ))}

      {/* sun or moon, behind the peaks */}
      <circle cx={lightX} cy={lightY} r={lightR * 2.8} fill={`url(#${id}-glow)`} />
      {time === 'night' ? (
        <path
          d={`M${lightX} ${lightY - lightR} A${lightR} ${lightR} 0 1 0 ${lightX + lightR * 0.95} ${lightY + lightR * 0.3} A${lightR * 0.8} ${lightR * 0.8} 0 0 1 ${lightX} ${lightY - lightR} Z`}
          fill={p.light}
        />
      ) : (
        <circle cx={lightX} cy={lightY} r={lightR} fill={p.light} opacity={time === 'day' ? 0.9 : 1} />
      )}

      {birds ? <path d={birds} fill="none" stroke={p.bird} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" /> : null}

      {/* the great range */}
      <path d={fillDown(far, S)} fill={p.far} />
      {peakShapes.map((pk, i) => <path key={`f${i}`} d={pk.face} fill={p.farFace} opacity="0.6" />)}
      {peakShapes.map((pk, i) => <path key={`c${i}`} d={pk.cap} fill={p.snow} />)}
      {peakShapes.map((pk, i) => <path key={`s${i}`} d={pk.capShade} fill={p.snowShade} />)}

      <rect x="0" y="170" width={S} height="80" fill={`url(#${id}-mist)`} />

      <path d={fillDown(mid, S)} fill={p.mid} />
      <rect x="0" y="232" width={S} height="64" fill={`url(#${id}-mist)`} />

      {/* deodar ridge */}
      <path d={fillDown(forest, S)} fill={p.forest} />
      <path d={trees(forest, 0, S, 8, 7, 15, h + 11)} fill={p.forest} />

      {/* near hill */}
      <path d={fillDown(near, S)} fill={p.near} />
      <path
        d={trees(near, 0, hasVillage ? villageX - 30 : S, 22, 12, 24, h + 13) + (hasVillage ? trees(near, villageX + 80, S, 22, 12, 22, h + 17) : '')}
        fill={p.near}
      />
      {terraces.map((d, i) => (
        <path key={`t${i}`} d={d} fill="none" stroke={p.forest} strokeWidth="1.4" opacity="0.85" />
      ))}
      {hasRiver ? <path d={riverPath} fill="none" stroke={p.river} strokeWidth="5" strokeLinecap="round" opacity="0.75" /> : null}

      {houses.map((hs, i) => (
        <g key={`h${i}`}>
          <rect x={hs.x - 7} y={hs.y} width="14" height="9" fill={p.wall} />
          <path d={`M${hs.x - 9.5} ${hs.y + 0.5} L${hs.x} ${hs.y - 6} L${hs.x + 9.5} ${hs.y + 0.5} Z`} fill={p.roof} />
          <rect x={hs.x - 2} y={hs.y + 3.5} width="4" height="5" fill={p.window ?? p.near} />
        </g>
      ))}
      {houses.length > 0 && time !== 'night' ? (
        <path
          d={`M${houses[0].x + 5} ${houses[0].y - 6} q-4 -7 1 -13 q5 -6 0 -13`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.55"
        />
      ) : null}
    </svg>
  );
}
