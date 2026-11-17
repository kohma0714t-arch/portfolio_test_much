import React, { useEffect, useRef } from 'react';

const W = 640;
const H = 200;
const GROUND = 164;
const SCALE = 3;
const PLAYER_X = 60;
const PLAYER_SIZE = 10 * SCALE;
const JUMP_V = -11.5;
const GRAVITY = 0.62;

const HEAD = ['...rrrr...', '..rrrrrr..', '..ssssss..', '..skssks..', '..ssssss..', '.bbbbbbbb.', 'sbbbbbbbbs', '.bbbbbbbb.'];
const LEGS_A = ['..bb..bb..', '..kk..kk..'];
const LEGS_B = ['.bb....bb.', '.kk....kk.'];

interface Obstacle { x: number; w: number; h: number }
interface Coin { x: number; y: number }
interface Star { x: number; y: number; s: number }

interface GameState {
  status: 'idle' | 'run' | 'over';
  y: number;
  vy: number;
  obs: Obstacle[];
  coins: Coin[];
  stars: Star[];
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
  stars: Array.from({ length: 28 }, () => ({ x: rand(0, W), y: rand(8, GROUND - 40), s: Math.random() < 0.3 ? 4 : 2 })),
  speed: 5.2,
  dist: 0,
  score: 0,
  next: 320,
  overAt: 0,
  hi: readHi(),
});

const isCheat = () => document.documentElement.dataset.cheat === 'on';

const update = (s: GameState, dt: number) => {
  for (const st of s.stars) {
    st.x -= (s.status === 'run' ? s.speed * 0.15 : 0.15) * dt * st.s * 0.5;
    if (st.x < -4) st.x = W + 4;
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
    const hit = px < c.x + 12 && px + pw > c.x && py < c.y + 12 && py + pw > c.y;
    if (hit) s.score += 50;
    return !hit;
  });

  if (!isCheat()) {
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
          window.dispatchEvent(new CustomEvent('koma-hiscore', { detail: final }));
        }
        break;
      }
    }
  }
};

const drawSprite = (ctx: CanvasRenderingContext2D, rows: string[], x: number, y: number, pal: Record<string, string>) => {
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const c = row[rx];
      if (c === '.') continue;
      ctx.fillStyle = pal[c];
      ctx.fillRect(x + rx * SCALE, y + ry * SCALE, SCALE, SCALE);
    }
  });
};

const text = (ctx: CanvasRenderingContext2D, str: string, x: number, y: number, color: string, size = 10, align: CanvasTextAlign = 'center') => {
  ctx.font = `${size}px "Press Start 2P", monospace`;
  ctx.textAlign = align;
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
};

const draw = (ctx: CanvasRenderingContext2D, s: GameState, now: number) => {
  const cheat = isCheat();
  ctx.fillStyle = '#0F0F24';
  ctx.fillRect(0, 0, W, H);

  for (const st of s.stars) {
    ctx.fillStyle = st.s === 4 ? '#3DE8FF' : '#8A8AB5';
    ctx.fillRect(Math.round(st.x), Math.round(st.y), st.s, st.s);
  }

  ctx.fillStyle = '#F4F1DE';
  ctx.fillRect(0, GROUND, W, 4);
  ctx.fillStyle = '#222247';
  const off = s.dist % 40;
  for (let x = -off; x < W; x += 40) ctx.fillRect(x, GROUND + 14, 20, 4);
  for (let x = -off * 0.5 + 20; x < W; x += 56) ctx.fillRect(x, GROUND + 28, 12, 4);

  for (const o of s.obs) {
    const top = GROUND - o.h;
    ctx.fillStyle = '#000';
    ctx.fillRect(o.x - 2, top - 2, o.w + 4, o.h + 2);
    ctx.fillStyle = '#FF4D8D';
    ctx.fillRect(o.x, top, o.w, o.h);
    ctx.fillStyle = '#FF9BBD';
    ctx.fillRect(o.x, top, o.w, 4);
    ctx.fillStyle = '#B3224F';
    ctx.fillRect(o.x + o.w - 4, top + 4, 4, o.h - 4);
  }

  for (const c of s.coins) {
    ctx.fillStyle = '#000';
    ctx.fillRect(c.x - 2, c.y - 2, 16, 16);
    ctx.fillStyle = '#FFD93B';
    ctx.fillRect(c.x, c.y, 12, 12);
    ctx.fillStyle = '#FFF08A';
    ctx.fillRect(c.x + 2, c.y + 2, 4, 8);
  }

  const capColor = cheat ? `hsl(${(now / 4) % 360}, 90%, 60%)` : '#FF4D8D';
  const onGround = s.y >= GROUND - PLAYER_SIZE - 0.5;
  const stepFrame = Math.floor(s.dist / 14) % 2 === 0;
  const legs = s.status === 'run' && onGround && stepFrame ? LEGS_B : LEGS_A;
  if (!(cheat && Math.floor(now / 90) % 2 === 0 && s.status === 'run')) {
    drawSprite(ctx, [...HEAD, ...legs], PLAYER_X, s.y, { r: capColor, s: '#FFD9B0', k: '#111111', b: '#3DE8FF' });
  }

  text(ctx, `SCORE ${String(Math.floor(s.score)).padStart(5, '0')}`, 12, 22, '#F4F1DE', 9, 'left');
  text(ctx, `HI ${String(s.hi).padStart(5, '0')}`, W - 12, 22, '#3DE8FF', 9, 'right');
  if (cheat) text(ctx, 'CHEAT', W / 2, 22, '#FFD93B', 9);

  if (s.status === 'idle') {
    if (Math.floor(now / 500) % 2 === 0) text(ctx, 'PRESS SPACE / CLICK / TAP', W / 2, 96, '#FFD93B', 12);
  } else if (s.status === 'over') {
    text(ctx, 'GAME OVER', W / 2, 78, '#FF4D8D', 18);
    if (Math.floor(now / 500) % 2 === 0) text(ctx, 'RETRY: SPACE / CLICK / TAP', W / 2, 108, '#F4F1DE', 9);
    if (s.score >= 300) text(ctx, 'HINT: UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT B A', W / 2, 134, '#5CFF7A', 7);
  }
};

export const JumpGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef<GameState>(createState());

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
      update(state.current, dt);
      draw(ctx, state.current, now);
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!raf) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="px-box p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="px-label text-lime">BONUS STAGE : JUMP!</p>
        <p className="px-label hidden text-muted sm:block">COIN +50</p>
      </div>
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
        className="block w-full cursor-pointer border-4 border-night"
        style={{ imageRendering: 'pixelated', touchAction: 'manipulation' }}
      />
      <p className="mt-3 font-dot text-sm text-muted">
        スペース / クリック / タップでジャンプ。障害物を避けてコインを集めよう。
      </p>
    </div>
  );
};

