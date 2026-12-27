// Akela Patience: Klondike, the card game for one person and one long afternoon. A card is suit * 13 + rank.
export const suit = (c) => Math.floor(c / 13), rank = (c) => c % 13, red = (c) => suit(c) === 1 || suit(c) === 2;
export function deal(draw = 1, r = Math.random) { const d = [...Array(52).keys()]; for (let i = 51; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } const piles = [], down = []; for (let i = 0; i < 7; i++) { piles.push(d.splice(0, i + 1)); down.push(i); } return { draw, stock: d, waste: [], home: [0, 0, 0, 0], piles, down, moves: 0 }; }
const copy = (g) => ({ ...g, stock: [...g.stock], waste: [...g.waste], home: [...g.home], piles: g.piles.map((p) => [...p]), down: [...g.down] });
export function turn(g) { const o = copy(g); if (!g.stock.length && !g.waste.length) return null; if (!g.stock.length) { o.stock = o.waste.reverse(); o.waste = []; } else for (let i = 0; i < g.draw && o.stock.length; i++) o.waste.push(o.stock.pop()); o.moves++; return o; }
const fits = (c, p) => (p.length ? red(c) !== red(p.at(-1)) && rank(c) === rank(p.at(-1)) - 1 : rank(c) === 12);
export const cards = (g, from, i) => (from === 'w' ? g.waste.slice(-1) : from[0] === 'h' ? (g.home[from[1]] ? [+from[1] * 13 + g.home[from[1]] - 1] : []) : i >= g.down[from[1]] ? g.piles[from[1]].slice(i) : []);
// from: 'w' waste, 'h0' home, 'p0' pile; i is the place in the pile. to: 'h' or 'p0'.
export function move(g, from, i, to) { const l = cards(g, from, i), c = l[0]; if (c === undefined || from === to) return null; if (to[0] === 'h') { if (l.length > 1 || from[0] === 'h' || g.home[suit(c)] !== rank(c)) return null; } else if (!fits(c, g.piles[to[1]])) return null; const o = copy(g); if (from === 'w') o.waste.pop(); else if (from[0] === 'h') o.home[from[1]]--; else { const p = o.piles[from[1]]; p.length = i; if (p.length && o.down[from[1]] >= p.length) o.down[from[1]] = p.length - 1; } if (to[0] === 'h') o.home[suit(c)]++; else o.piles[to[1]].push(...l); o.moves++; return o; }
export const won = (g) => g.home.every((n) => n === 13);
export const total = (g) => g.stock.length + g.waste.length + g.home.reduce((a, b) => a + b) + g.piles.flat().length;
export function moves(g) { const o = [], src = [['w', 0]]; g.piles.forEach((p, k) => { for (let i = g.down[k]; i < p.length; i++) src.push(['p' + k, i]); }); for (const [f, i] of src) { if (move(g, f, i, 'h')) o.push([f, i, 'h']); for (let k = 0; k < 7; k++) { if (f[0] === 'p' && i === 0 && !g.piles[k].length) continue; if (move(g, f, i, 'p' + k)) o.push([f, i, 'p' + k]); } } return o; }
// A useful move: home first, then something that opens a hidden card, then the waste.
export function advise(g) { const m = moves(g); return m.find((q) => q[2] === 'h') ?? m.find((q) => q[0][0] === 'p' && q[1] === g.down[q[0][1]] && q[1] > 0) ?? m.find((q) => q[0] === 'w') ?? null; }
// A simple player who follows the advice. A deal that this player can finish is certainly winnable.
export function finish(g) { let idle = 0; while (!won(g) && idle < 60 && g.moves < 600) { const a = advise(g); if (a) { g = move(g, ...a); idle = 0; } else { const t = turn(g); if (!t) break; g = t; idle++; } } return won(g); }
export function sure(r = Math.random) { for (;;) { const g = deal(1, r); if (finish(g)) return g; } }
export const easy = (g) => !g.stock.length && !g.waste.length && g.down.every((n) => !n);
