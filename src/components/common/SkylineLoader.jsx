import './SkylineLoader.css';

const VIEW_W = 260;
const VIEW_H = 170;
const GROUND_Y = 148;

const BUILDINGS = [
  { x: 4, w: 24, h: 44, roof: 'flat' },
  { x: 32, w: 20, h: 68, roof: 'antenna' },
  { x: 56, w: 30, h: 102, roof: 'crane' },
  { x: 90, w: 22, h: 58, roof: 'setback' },
  { x: 116, w: 26, h: 80, roof: 'flat' },
  { x: 146, w: 20, h: 48, roof: 'flat' },
  { x: 170, w: 24, h: 64, roof: 'antenna' },
  { x: 198, w: 24, h: 40, roof: 'flat' },
  { x: 224, w: 20, h: 36, roof: 'flat' },
];

const windowsFor = (building) => {
  const winW = 3;
  const winH = 4;
  const gapX = 3;
  const gapY = 4;
  const sideMargin = 4;
  const topMargin = 8;
  const bottomMargin = 4;

  const topY = GROUND_Y - building.h;
  const innerW = building.w - sideMargin * 2;
  const innerH = building.h - topMargin - bottomMargin;

  const cols = Math.max(1, Math.floor((innerW + gapX) / (winW + gapX)));
  const rows = Math.max(1, Math.floor((innerH + gapY) / (winH + gapY)));

  const contentW = cols * winW + (cols - 1) * gapX;
  const contentH = rows * winH + (rows - 1) * gapY;
  const startX = building.x + sideMargin + (innerW - contentW) / 2;
  const startY = topY + topMargin + (innerH - contentH) / 2;

  const windows = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      windows.push({
        key: `${row}-${col}`,
        x: startX + col * (winW + gapX),
        y: startY + row * (winH + gapY),
        delay: `${((row * cols + col) % 6) * 220}ms`,
      });
    }
  }
  return windows;
};

function Roof({ building }) {
  const topY = GROUND_Y - building.h;
  const midX = building.x + building.w / 2;

  if (building.roof === 'antenna') {
    return (
      <g className="skyline-loader__roof">
        <line x1={midX} y1={topY} x2={midX} y2={topY - 14} stroke="#ffffff" strokeWidth="1.5" />
        <circle className="skyline-loader__beacon" cx={midX} cy={topY - 14} r="2" />
      </g>
    );
  }

  if (building.roof === 'setback') {
    const blockW = building.w * 0.5;
    return (
      <rect
        x={midX - blockW / 2}
        y={topY - 9}
        width={blockW}
        height="9"
        className="skyline-loader__setback"
        fill="url(#skylineGradient)"
      />
    );
  }

  if (building.roof === 'crane') {
    const mastTop = topY - 40;
    const counterX = midX - 16;
    const jibX = midX + 32;
    const trolleyX = midX + 22;
    return (
      <g className="skyline-loader__crane">
        <line x1={midX} y1={topY} x2={midX} y2={mastTop} stroke="#ffffff" strokeWidth="2" />
        <line x1={counterX} y1={mastTop} x2={jibX} y2={mastTop} stroke="#ffffff" strokeWidth="2" />
        <rect x={counterX - 2} y={mastTop} width="6" height="5" fill="#d4d4d8" />
        <rect x={midX - 3} y={mastTop} width="8" height="6" fill="#2a2a30" />
        <line
          className="skyline-loader__hook"
          x1={trolleyX}
          y1={mastTop}
          x2={trolleyX}
          y2={mastTop + 16}
          stroke="#ffffff"
          strokeWidth="1.25"
        />
        <rect x={trolleyX - 1.5} y={mastTop + 16} width="3" height="3" fill="#ffffff" />
        <circle className="skyline-loader__beacon skyline-loader__beacon--warn" cx={midX} cy={mastTop} r="1.8" />
      </g>
    );
  }

  return null;
}

export default function SkylineLoader({ name = 'Suviksha Constructions', tagline = 'Building Excellence' }) {
  let letterIndex = 0;
  const words = name.split(' ');

  return (
    <div className="skyline-loader" role="status" aria-live="polite">
      <div className="skyline-loader__stage">
        <div className="skyline-loader__glow" aria-hidden="true" />
        <svg
          className="skyline-loader__svg"
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skylineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#2a2a30" />
            </linearGradient>
          </defs>

          <line x1="0" y1={GROUND_Y} x2={VIEW_W} y2={GROUND_Y} className="skyline-loader__ground" />

          {BUILDINGS.map((building, index) => (
            <g
              key={building.x}
              className="skyline-loader__building"
              style={{ animationDelay: `${index * 65}ms` }}
            >
              <rect
                x={building.x}
                y={GROUND_Y - building.h}
                width={building.w}
                height={building.h}
                fill="url(#skylineGradient)"
              />
              {windowsFor(building).map((win) => (
                <rect
                  key={win.key}
                  x={win.x}
                  y={win.y}
                  width="3"
                  height="4"
                  className="skyline-loader__window"
                  style={{ animationDelay: win.delay }}
                />
              ))}
              <Roof building={building} />
            </g>
          ))}
        </svg>
      </div>

      <div className="skyline-loader__wordmark">
        <p className="skyline-loader__name">
          {words.map((word, wordIdx) => (
            <span key={word + wordIdx} className="skyline-loader__word">
              {word.split('').map((char) => {
                const delay = `${900 + letterIndex * 38}ms`;
                letterIndex += 1;
                return (
                  <span key={letterIndex} className="skyline-loader__letter" style={{ animationDelay: delay }}>
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
        {tagline && <p className="skyline-loader__tagline">{tagline}</p>}
      </div>

      <div className="skyline-loader__bar">
        <div className="skyline-loader__bar-fill" />
      </div>

      <span className="sr-only">Loading {name}</span>
    </div>
  );
}
