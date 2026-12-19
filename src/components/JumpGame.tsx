import React, { useEffect, useRef } from 'react';

const W = 640;
const H = 220;
const GROUND = 178;
const SCALE = 3;
const PLAYER_X = 64;
const PLAYER_SIZE = 10 * SCALE;
const JUMP_V = -11.5;
const GRAVITY = 0.62;

const HEAD = [
  '...rrrr...',
  '..rrrrrr..',
  '..ssssss..',
  '..skssks..',
  '..ssssss..',
  '.bbbbbbbb.',
  'sbbbbbbbbs',
  '.bbbbbbbb.',
];
const LEGS_A = ['..bb..bb..', '..kk..kk..'];
const LEGS_B = ['.bb....bb.', '.kk....kk.'];

interface Obstacle { x: number; w: number; h: number }
interface Coin { x: number; y: number }
interface Cloud { x: number; y: number; w: number }

interface GameState {
  status: 'idle' | 'run' | 'over';
  y: number;
  vy: number;
  obs: Obstacle[];
  coins: Coin[];
  clouds: Cloud[];
  speed: number;
  dist: number;
  score: number;
  next: number;
  overAt: number;
  hi: number;
}

const readHi = () => {
  try {
    return parseInt(localStorage.getItem('koma_hi') ?? '0', 10) || 0;
  } catch {
    return 0;
  }
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

const createState = (): GameState => ({
  status: 'idle',
  y: GROUND - PLAYER_SIZE,
  vy: 0,
  obs: [],
  coins: [],
  clouds: Array.from({ length: 6 }, (_, i) => ({
    x: i * 120 + rand(0, 40),
    y: rand(26, 86),
    w: rand(34, 62),
  })),
  speed: 5.2,
  dist: 0,
  score: 0,
  next: 320,
  overAt: 0,
  hi: readHi(),
});

const update = (s: GameState, dt: number, cheat: boolean) => {
  for (const cl of s.clouds) {
    cl.x -= (s.status === 'run' ? s.speed * 0.16 : 0.2) * dt;
    if (cl.x + cl.w < -10) cl.x = W + 20;
  }
  if (s.status !== 'run') return;

  s.speed = Math.min(11, 5.2 + s.score / 350);
  const move = s.speed * dt;
  s.dist += move;
  s.score += move * 0.1;

  s.vy += GRAVITY * dt;
  s.y += s.vy * dt;
  if (s.y >= GROUND - PLAYER_SIZE) {
    s.y = GROUND - PLAYER_SIZE;
    s.vy = 0;
  }

  s.obs.forEach((o) => (o.x -= move));
  s.coins.forEach((c) => (c.x -= move));
  s.obs = s.obs.filter((o) => o.x + o.w > -10);
  s.coins = s.coins.filter((c) => c.x > -20);

  s.next -= move;
  if (s.next <= 0) {
    const h = Math.round(rand(26, 46));
    const w = Math.round(rand(20, 28));
    s.obs.push({ x: W + 20, w, h });
    if (Math.random() < 0.3) s.obs.push({ x: W + 20 + w + 22, w: 22, h: Math.round(rand(26, 40)) });
    if (Math.random() < 0.6) s.coins.push({ x: W + 20 + rand(60, 140), y: GROUND - rand(64, 112) });
    s.next = rand(260, 460) + s.speed * 18;
  }

  const px = PLAYER_X + 4;
  const py = s.y + 4;
  const pw = PLAYER_SIZE - 8;

  s.coins = s.coins.filter((c) => {
    const hit = px < c.x + 14 && px + pw > c.x && py < c.y + 14 && py + pw > c.y;
    if (hit) s.score += 50;
    return !hit;
  });

  if (!cheat) {
    for (const o of s.obs) {
      const ox = o.x + 2;
      const oy = GROUND - o.h + 2;
      if (px < ox + o.w - 4 && px + pw > ox && py < oy + o.h && py + pw > oy) {
        s.status = 'over';
        s.overAt = performance.now();
        const final = Math.floor(s.score);
        if (final > s.hi) {
          s.hi = final;
          try {
            localStorage.setItem('koma_hi', String(final));
          } catch {
            /* ignore */
          }
        }
        break;
      }
    }
  }
};

const drawSprite = (
  ctx: CanvasRenderingContext2D,
  rows: string[],
  x: number,
  y: number,
  pal: Record<string, string>
) => {
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const c = row[rx];
      if (c === '.') continue;
      ctx.fillStyle = pal[c];
      ctx.fillRect(x + rx * SCALE, y + ry * SCALE, SCALE, SCALE);
    }
  });
};

const drawText = (
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  color: string,
  size = 13,
  align: CanvasTextAlign = 'center'
) => {
  ctx.font = `700 ${size}px "Bricolage Grotesque", "Noto Sans JP", sans-serif`;
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
};

const draw = (ctx: CanvasRenderingContext2D, s: GameState, now: number, cheat: boolean) => {
  ctx.fillStyle = '#FBF7EF';
  ctx.fillRect(0, 0, W, H);

  // Faint sketch-grid
  ctx.strokeStyle = 'rgba(23, 22, 27, 0.06)';
  ctx.lineWidth = 1;
  const gridOffset = s.dist % 32;
  for (let gx = -gridOffset; gx < W; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, GROUND);
    ctx.stroke();
  }
  for (let gy = 32; gy < GROUND; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  for (const cl of s.clouds) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#17161B';
    ctx.lineWidth = 2;
    ctx.fillRect(Math.round(cl.x), Math.round(cl.y), cl.w, 16);
    ctx.strokeRect(Math.round(cl.x), Math.round(cl.y), cl.w, 16);
  }

  // Ground
  ctx.fillStyle = '#17161B';
  ctx.fillRect(0, GROUND, W, 3);
  ctx.fillStyle = 'rgba(23, 22, 27, 0.14)';
  const off = s.dist % 44;
  for (let x = -off; x < W; x += 44) ctx.fillRect(x, GROUND + 14, 18, 3);

  // Obstacles (Tangerine blocks with ink outline)
  for (const o of s.obs) {
    const top = GROUND - o.h;
    ctx.fillStyle = '#17161B';
    ctx.fillRect(o.x + 3, top + 3, o.w, o.h - 3);
    ctx.fillStyle = '#FF6B2C';
    ctx.fillRect(o.x, top, o.w, o.h);
    ctx.strokeStyle = '#17161B';
    ctx.lineWidth = 2;
    ctx.strokeRect(o.x, top, o.w, o.h);
  }

  // Coins
  for (const c of s.coins) {
    ctx.fillStyle = '#2455FF';
    ctx.fillRect(c.x, c.y, 14, 14);
    ctx.strokeStyle = '#17161B';
    ctx.lineWidth = 2;
    ctx.strokeRect(c.x, c.y, 14, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(c.x + 3, c.y + 3, 4, 4);
  }

  // Player
  const capColor = cheat ? `hsl(${(now / 4) % 360}, 90%, 55%)` : '#FF6B2C';
  const onGround = s.y >= GROUND - PLAYER_SIZE - 0.5;
  const stepFrame = Math.floor(s.dist / 14) % 2 === 0;
  const legs = s.status === 'run' && onGround && stepFrame ? LEGS_B : LEGS_A;
  drawSprite(ctx, [...HEAD, ...legs], PLAYER_X, s.y, {
    r: capColor,
    s: '#F5C9A6',
    k: '#17161B',
    b: '#2455FF',
  });

  drawText(ctx, `Score ${String(Math.floor(s.score)).padStart(4, '0')}`, 16, 26, '#17161B', 13, 'left');
  drawText(ctx, `Best ${String(s.hi).padStart(4, '0')}`, W - 16, 26, '#2455FF', 13, 'right');
  if (cheat) drawText(ctx, 'Invincible Mode', W / 2, 26, '#2455FF', 12);

  if (s.status === 'idle') {
    drawText(ctx, 'Space / クリック / タップでスタート', W / 2, 106, '#17161B', 15);
  } else if (s.status === 'over') {
    drawText(ctx, 'ゲームオーバー', W / 2, 86, '#17161B', 20);
    drawText(ctx, 'もう一度あそぶ: Space / クリック', W / 2, 114, '#5E5A64', 13);
    if (s.score >= 300) {
      drawText(ctx, 'Hint: ↑↑↓↓←→←→ B A', W / 2, 142, '#2455FF', 12);
    }
  }
};

export const JumpGame: React.FC<{ cheat?: boolean }> = ({ cheat = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef<GameState>(createState());
  const cheatRef = useRef(cheat);
  cheatRef.current = cheat;

  const act = () => {
    const s = state.current;
    if (s.status === 'run') {
      if (s.y >= GROUND - PLAYER_SIZE - 0.5) s.vy = JUMP_V;
      return;
    }
    if (s.status === 'over' && performance.now() - s.overAt < 450) return;
    const hi = s.hi;
    state.current = { ...createState(), status: 'run', hi };
    state.current.vy = JUMP_V;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(2.5, (now - last) / 16.667);
      last = now;
      update(state.current, dt, cheatRef.current);
      draw(ctx, state.current, now, cheatRef.current);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        tabIndex={0}
        role="application"
        aria-label="ジャンプミニゲーム。スペースキー、クリック、タップでジャンプします。"
        onPointerDown={(e) => {
          e.currentTarget.focus({ preventScroll: true });
          act();
        }}
        onKeyDown={(e) => {
          if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
            e.preventDefault();
            act();
          }
        }}
        className="block w-full cursor-pointer rounded-xl border-2 border-ink bg-paper"
        style={{ touchAction: 'manipulation' }}
      />
      <p className="mt-3 text-xs text-muted">
        スペース / クリック / タップでジャンプします。青いブロックを取ると +50 点です。
      </p>
    </div>
  );
};
