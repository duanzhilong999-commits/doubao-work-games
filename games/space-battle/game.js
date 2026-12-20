/*
 * 负数2维空间大战
 * 核心理念：这是一个与现实空间完全对立的"负空间"
 * 元素：重力反转、空间扭曲、镜像、负能量场、空间裂隙、反重力、引力透镜
 */

const C = document.getElementById('c');
const X = C.getContext('2d');
const W = C.width, H = C.height;

const $score = document.getElementById('score');
const $level = document.getElementById('level');
const $hp = document.getElementById('hp');
const $start = document.getElementById('startScreen');
const $over = document.getElementById('overScreen');
const $final = document.getElementById('finalScore');

const keys = {};
document.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code === 'KeyP' && game.running && !game.over) game.paused = !game.paused;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
});
document.addEventListener('keyup', e => { keys[e.code] = false; });

// ========== 负数2维空间环境 ==========
let deepStars = [];
let negNebulae = [];    // 负星云（吸收光线）
let voidDust = [];       // 虚空尘埃
let gravityWells = [];   // 重力井（吸引物体）
let rifts = [];          // 空间裂隙（传送门）
let antiFields = [];     // 负能量场（反转控制）
let echoStars = [];      // 回声星（在负空间中闪烁的幽灵星）
let distortionGrid = []; // 空间扭曲网格
let wormholes = [];      // 虫洞

function initSpaceEnv() {
    // 远景暗星 - 在负空间中看起来更暗
    deepStars = [];
    for (let i = 0; i < 100; i++) {
        deepStars.push({
            x: Math.random() * W, y: Math.random() * H,
            size: Math.random() * 0.8 + 0.2,
            speed: Math.random() * 0.3 + 0.1,
            phase: Math.random() * 6.28,
            brightness: Math.random() * 0.2 + 0.05
        });
    }

    // 负星云 - 吸收光线，呈深紫色
    negNebulae = [];
    for (let i = 0; i < 4; i++) {
        negNebulae.push({
            x: Math.random() * W, y: Math.random() * H,
            rx: 120 + Math.random() * 100, ry: 80 + Math.random() * 80,
            alpha: 0.025 + Math.random() * 0.02,
            speed: Math.random() * 0.12 + 0.04,
            pulse: Math.random() * 6.28
        });
    }

    // 虚空尘埃 - 随机漂浮
    voidDust = [];
    for (let i = 0; i < 35; i++) {
        voidDust.push({
            x: Math.random() * W, y: Math.random() * H,
            size: Math.random() * 1.2 + 0.3,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.3 + 0.05
        });
    }

    // 重力井 - 吸引物体，产生可见扭曲
    gravityWells = [];
    for (let i = 0; i < 2; i++) {
        gravityWells.push({
            x: 150 + Math.random() * (W - 300),
            y: 100 + Math.random() * (H - 200),
            radius: 80 + Math.random() * 60,
            strength: 0.3 + Math.random() * 0.3,
            angle: Math.random() * 6.28,
            particles: Array.from({length: 20}, () => ({
                angle: Math.random() * 6.28,
                dist: 30 + Math.random() * 70,
                speed: (0.01 + Math.random() * 0.02) * (Math.random() > 0.5 ? 1 : -1),
                size: Math.random() * 2 + 1
            }))
        });
    }

    // 空间裂隙 - 随机出现和消失的传送门
    rifts = [];
    for (let i = 0; i < 3; i++) {
        rifts.push({
            x: Math.random() * W, y: Math.random() * H,
            radius: 20 + Math.random() * 25,
            active: true,
            timer: Math.random() * 600,
            maxTimer: 300 + Math.random() * 400,
            phase: 0
        });
    }

    // 负能量场 - 反转玩家控制
    antiFields = [];
    for (let i = 0; i < 2; i++) {
        antiFields.push({
            x: Math.random() * (W - 100) + 50,
            y: Math.random() * (H - 100) + 50,
            radius: 60 + Math.random() * 40,
            pulse: Math.random() * 6.28
        });
    }

    // 回声星 - 幽灵般的闪烁星
    echoStars = [];
    for (let i = 0; i < 8; i++) {
        echoStars.push({
            x: Math.random() * W, y: Math.random() * H,
            phase: Math.random() * 6.28,
            period: 3000 + Math.random() * 4000,
            lastFlash: Date.now(),
            color: ['#ff4488','#44ff88','#8844ff','#ffaa44'][Math.floor(Math.random()*4)]
        });
    }

    // 空间扭曲网格 - 可视化的空间曲率
    distortionGrid = [];
    for (let y = 0; y < H; y += 60) {
        for (let x = 0; x < W; x += 60) {
            distortionGrid.push({
                baseX: x, baseY: y,
                x: x, y: y,
                offset: 0,
                phase: Math.random() * 6.28
            });
        }
    }

    // 虫洞
    wormholes = [];
    for (let i = 0; i < 2; i++) {
        wormholes.push({
            x: Math.random() * W, y: Math.random() * H,
            radius: 15 + Math.random() * 15,
            angle: 0,
            active: true,
            timer: Math.random() * 400,
            maxTimer: 200 + Math.random() * 300
        });
    }
}

function drawDeepStars(now) {
    for (let i = 0; i < deepStars.length; i++) {
        const s = deepStars[i];
        s.y += s.speed;
        if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        const twinkle = Math.sin(now * 0.0015 + s.phase) * 0.1;
        X.globalAlpha = Math.max(0.02, s.brightness + twinkle);
        X.fillStyle = '#445566';
        X.fillRect(s.x, s.y, s.size, s.size);
    }
    X.globalAlpha = 1;
}

function drawNegNebulae() {
    for (let i = 0; i < negNebulae.length; i++) {
        const n = negNebulae[i];
        n.y += n.speed;
        n.pulse += 0.01;
        if (n.y > H + n.ry) { n.y = -n.ry; n.x = Math.random() * W; }

        X.save();
        X.translate(n.x, n.y);
        const pulseAlpha = n.alpha * (0.7 + Math.sin(n.pulse) * 0.3);
        X.globalAlpha = pulseAlpha;
        const grad = X.createRadialGradient(0, 0, 0, 0, 0, n.rx);
        grad.addColorStop(0, 'rgba(80, 20, 120, 1)');
        grad.addColorStop(0.5, 'rgba(40, 10, 80, 0.6)');
        grad.addColorStop(1, 'transparent');
        X.fillStyle = grad;
        X.fillRect(-n.rx, -n.ry, n.rx * 2, n.ry * 2);
        X.restore();
    }
    X.globalAlpha = 1;
}

function drawVoidDust() {
    for (let i = 0; i < voidDust.length; i++) {
        const d = voidDust[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = W;
        if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H;
        if (d.y > H) d.y = 0;
        X.globalAlpha = d.alpha;
        X.fillStyle = '#667788';
        X.fillRect(d.x, d.y, d.size, d.size);
    }
    X.globalAlpha = 1;
}

function drawGravityWells(time) {
    for (let i = 0; i < gravityWells.length; i++) {
        const g = gravityWells[i];
        g.angle += 0.005;

        // 事件视界
        X.fillStyle = '#000000';
        X.beginPath();
        X.arc(g.x, g.y, 15, 0, 6.28);
        X.fill();

        // 吸积盘
        for (let j = 0; j < g.particles.length; j++) {
            const p = g.particles[j];
            p.angle += p.speed;
            const px = g.x + Math.cos(p.angle) * p.dist;
            const py = g.y + Math.sin(p.angle) * p.dist * 0.5;
            const alpha = 0.3 + (1 - p.dist / 100) * 0.4;
            X.globalAlpha = alpha;
            X.fillStyle = `hsl(${280 + p.dist * 2}, 60%, 50%)`;
            X.fillRect(px - p.size/2, py - p.size/2, p.size, p.size);
        }

        // 引力场范围
        X.globalAlpha = 0.05;
        X.strokeStyle = '#6644aa';
        X.lineWidth = 1;
        X.beginPath();
        X.arc(g.x, g.y, g.radius, 0, 6.28);
        X.stroke();

        X.globalAlpha = 1;
    }
}

function drawRifts(time) {
    for (let i = 0; i < rifts.length; i++) {
        const r = rifts[i];
        r.timer--;
        r.phase += 0.05;

        if (r.timer < 0) {
            r.active = !r.active;
            r.timer = r.active ? r.maxTimer * 0.5 : r.maxTimer;
        }

        if (!r.active) continue;

        const alpha = 0.3 + Math.sin(r.phase) * 0.2;
        X.globalAlpha = alpha;

        // 裂隙核心
        const grad = X.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.radius);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, '#aa44ff');
        grad.addColorStop(0.7, '#4400aa');
        grad.addColorStop(1, 'transparent');
        X.fillStyle = grad;
        X.beginPath();
        X.arc(r.x, r.y, r.radius, 0, 6.28);
        X.fill();

        // 旋转边缘
        X.strokeStyle = '#cc66ff';
        X.lineWidth = 2;
        X.beginPath();
        for (let a = 0; a < 6.28; a += 0.2) {
            const dist = r.radius + Math.sin(a * 5 + r.phase) * 5;
            const px = r.x + Math.cos(a) * dist;
            const py = r.y + Math.sin(a) * dist;
            if (a === 0) X.moveTo(px, py);
            else X.lineTo(px, py);
        }
        X.closePath();
        X.stroke();

        X.globalAlpha = 1;
    }
}

function drawAntiFields(time) {
    for (let i = 0; i < antiFields.length; i++) {
        const af = antiFields[i];
        af.pulse += 0.02;

        const alpha = 0.04 + Math.sin(af.pulse) * 0.02;
        X.globalAlpha = alpha;

        const grad = X.createRadialGradient(af.x, af.y, 0, af.x, af.y, af.radius);
        grad.addColorStop(0, 'rgba(255, 50, 50, 1)');
        grad.addColorStop(0.5, 'rgba(200, 0, 0, 0.5)');
        grad.addColorStop(1, 'transparent');
        X.fillStyle = grad;
        X.beginPath();
        X.arc(af.x, af.y, af.radius, 0, 6.28);
        X.fill();

        // 警告符号
        X.globalAlpha = 0.15;
        X.fillStyle = '#ff0000';
        X.font = '16px sans-serif';
        X.textAlign = 'center';
        X.fillText('⚠', af.x, af.y + 5);

        X.globalAlpha = 1;
    }
}

function drawEchoStars(time) {
    for (let i = 0; i < echoStars.length; i++) {
        const e = echoStars[i];
        const elapsed = time - e.lastFlash;
        const cycle = elapsed % e.period;
        const intensity = Math.pow(Math.max(0, Math.sin((cycle / e.period) * Math.PI)), 3);

        if (intensity > 0.15) {
            X.globalAlpha = intensity * 0.7;
            X.fillStyle = e.color;
            X.beginPath();
            X.arc(e.x, e.y, 2, 0, 6.28);
            X.fill();

            // 光晕
            X.globalAlpha = intensity * 0.3;
            X.beginPath();
            X.arc(e.x, e.y, 6, 0, 6.28);
            X.fill();
        }
    }
    X.globalAlpha = 1;
}

function drawDistortionGrid() {
    X.globalAlpha = 0.08;
    X.strokeStyle = '#443366';
    X.lineWidth = 0.5;

    // 垂直线
    for (let x = 0; x <= W; x += 60) {
        X.beginPath();
        for (let y = 0; y <= H; y += 10) {
            let offsetX = 0;
            let offsetY = 0;

            // 重力井影响
            for (let i = 0; i < gravityWells.length; i++) {
                const g = gravityWells[i];
                const dx = x - g.x;
                const dy = y - g.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < g.radius * 2) {
                    const force = g.strength * (1 - dist / (g.radius * 2));
                    offsetX -= (dx / dist) * force * 15;
                    offsetY -= (dy / dist) * force * 15;
                }
            }

            const px = x + offsetX;
            const py = y + offsetY;
            if (y === 0) X.moveTo(px, py);
            else X.lineTo(px, py);
        }
        X.stroke();
    }

    // 水平线
    for (let y = 0; y <= H; y += 60) {
        X.beginPath();
        for (let x = 0; x <= W; x += 10) {
            let offsetX = 0;
            let offsetY = 0;

            for (let i = 0; i < gravityWells.length; i++) {
                const g = gravityWells[i];
                const dx = x - g.x;
                const dy = y - g.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < g.radius * 2) {
                    const force = g.strength * (1 - dist / (g.radius * 2));
                    offsetX -= (dx / dist) * force * 15;
                    offsetY -= (dy / dist) * force * 15;
                }
            }

            const px = x + offsetX;
            const py = y + offsetY;
            if (x === 0) X.moveTo(px, py);
            else X.lineTo(px, py);
        }
        X.stroke();
    }

    X.globalAlpha = 1;
}

function drawWormholes(time) {
    for (let i = 0; i < wormholes.length; i++) {
        const w = wormholes[i];
        w.timer--;
        w.angle += 0.03;

        if (w.timer < 0) {
            w.active = !w.active;
            w.timer = w.active ? w.maxTimer * 0.5 : w.maxTimer;
        }

        if (!w.active) continue;

        const alpha = 0.4 + Math.sin(time * 0.003) * 0.2;
        X.globalAlpha = alpha;

        // 虫洞漩涡
        for (let ring = 0; ring < 3; ring++) {
            const r = w.radius + ring * 8;
            const rotOffset = w.angle * (ring + 1) * 0.5;
            X.strokeStyle = ring === 0 ? '#ff88ff' : '#8844ff';
            X.lineWidth = 2 - ring * 0.5;
            X.beginPath();
            for (let a = 0; a < 6.28; a += 0.3) {
                const dist = r + Math.sin(a * 4 + rotOffset) * 3;
                const px = w.x + Math.cos(a) * dist;
                const py = w.y + Math.sin(a) * dist;
                if (a === 0) X.moveTo(px, py);
                else X.lineTo(px, py);
            }
            X.closePath();
            X.stroke();
        }

        // 核心
        const coreGrad = X.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.radius * 0.5);
        coreGrad.addColorStop(0, '#ffffff');
        coreGrad.addColorStop(0.5, '#aa66ff');
        coreGrad.addColorStop(1, 'transparent');
        X.fillStyle = coreGrad;
        X.beginPath();
        X.arc(w.x, w.y, w.radius * 0.5, 0, 6.28);
        X.fill();

        X.globalAlpha = 1;
    }
}

// ========== 游戏对象 ==========
const MAX_BULLETS = 180;
const MAX_ENEMIES = 25;
const MAX_PARTS = 120;

let bullets = [];
let enemies = [];
let parts = [];
let stars = [];
let items = [];

function newBullet(x, y, vy, owner) {
    if (bullets.length < MAX_BULLETS) bullets.push({ x, y, vy, owner, alive: true });
}

function newEnemy(type) {
    if (enemies.length < MAX_ENEMIES) {
        const e = { type, alive: true };
        if (type === 0) { e.w = 36; e.h = 36; e.hp = 20; e.maxHp = 20; e.spd = 1.5; e.sc = 10; e.col = '#cc3333'; }
        else if (type === 1) { e.w = 26; e.h = 30; e.hp = 12; e.maxHp = 12; e.spd = 3; e.sc = 20; e.col = '#dd8800'; }
        else { e.w = 50; e.h = 44; e.hp = 50; e.maxHp = 50; e.spd = 0.8; e.sc = 50; e.col = '#8833cc'; }
        e.x = Math.random() * (W - e.w);
        e.y = -e.h;
        e.sineOff = Math.random() * 6.28;
        e.shootT = Math.floor(Math.random() * 40 + 30);
        e.pat = Math.random() > 0.5 ? 0 : 1;
        enemies.push(e);
    }
}

function newPart(x, y, col) {
    if (parts.length < MAX_PARTS) {
        const angle = Math.random() * 6.28;
        const spd = Math.random() * 3 + 1;
        parts.push({ x, y, vx: Math.cos(angle)*spd, vy: Math.sin(angle)*spd, life: 1, decay: 0.03+Math.random()*0.02, col, alive: true });
    }
}

function newItem(x, y) {
    if (items.length < 8) items.push({ x, y, alive: true });
}

// ========== 玩家 ==========
let P = {};
let inverted = false;
let invertTimer = 0;

function initPlayer() {
    P = { x: W/2-20, y: H-80, w: 40, h: 50, hp: 100, maxHp: 100, cd: 0, inv: 0, alive: true };
    inverted = false;
    invertTimer = 0;
}

// ========== 前景亮星 ==========
function initStars() {
    stars = [];
    for (let i = 0; i < 50; i++) {
        stars.push({ x: Math.random()*W, y: Math.random()*H, s: Math.random()*1.5+0.5, sp: Math.random()*0.8+0.3 });
    }
}

// ========== 游戏状态 ==========
let game = { running: false, paused: false, over: false, score: 0, level: 1, killed: 0, perLvl: 8, spawnT: 0, interval: 1400 };

function initGame() {
    $score.textContent = '0';
    $level.textContent = '1';
    $hp.style.width = '100%';
    game = { running: true, paused: false, over: false, score: 0, level: 1, killed: 0, perLvl: 8, spawnT: 0, interval: 1400 };
    initPlayer();
    bullets = [];
    enemies = [];
    parts = [];
    items = [];
    initStars();
    initSpaceEnv();
    $start.classList.add('hidden');
    $over.classList.add('hidden');
}

function endGame() {
    game.over = true;
    game.running = false;
    P.alive = false;
    $final.textContent = game.score;
    $over.classList.remove('hidden');
    for (let i = 0; i < 25; i++) newPart(P.x+P.w/2, P.y+P.h/2, i%2? '#ff6600':'#ffcc00');
}

// ========== 主循环 ==========
let lastT = 0;
const TICK = 1000 / 60;

function loop(ts) {
    if (!game.running) return;
    if (game.paused) { requestAnimationFrame(loop); return; }

    const dt = ts - lastT;
    if (dt < TICK - 2) { requestAnimationFrame(loop); return; }
    lastT = ts - (dt % TICK);

    if (game.over) return;
    if (P.hp <= 0 && P.alive) { endGame(); return; }
    if (!P.alive) return;

    const now = Date.now();

    // 清屏
    X.fillStyle = '#020208';
    X.fillRect(0, 0, W, H);

    // ========== 负数2维空间环境 ==========
    drawDistortionGrid();
    drawGravityWells();
    drawNegNebulae();
    drawDeepStars(now);
    drawVoidDust();
    drawEchoStars(now);
    drawRifts(now);
    drawAntiFields(now);
    drawWormholes(now);

    // ========== 前景亮星 ==========
    X.fillStyle = '#aabbcc';
    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y += s.sp;
        if (s.y > H) { s.y = 0; s.x = Math.random()*W; }
        X.globalAlpha = 0.5 + s.s * 0.15;
        X.fillRect(s.x, s.y, s.s, s.s);
    }
    X.globalAlpha = 1;

    // ========== 重力井影响玩家 ==========
    for (let i = 0; i < gravityWells.length; i++) {
        const g = gravityWells[i];
        const dx = g.x - (P.x + P.w/2);
        const dy = g.y - (P.y + P.h/2);
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < g.radius * 1.5 && dist > 10) {
            const force = g.strength * 0.15 * (1 - dist / (g.radius * 1.5));
            P.x += (dx / dist) * force;
            P.y += (dy / dist) * force;
            P.x = Math.max(0, Math.min(W - P.w, P.x));
            P.y = Math.max(0, Math.min(H - P.h, P.y));
        }
    }

    // ========== 负能量场影响 ==========
    let wasInverted = false;
    for (let i = 0; i < antiFields.length; i++) {
        const af = antiFields[i];
        const dx = af.x - (P.x + P.w/2);
        const dy = af.y - (P.y + P.h/2);
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < af.radius) {
            if (!inverted) {
                inverted = true;
                invertTimer = 120; // 2秒反转
            }
        }
    }

    if (inverted) {
        invertTimer--;
        if (invertTimer <= 0) inverted = false;
    }

    // ========== 玩家移动 ==========
    const spd = 4.5;
    const dir = inverted ? -1 : 1;
    if (keys['ArrowLeft'] || keys['KeyA'])  P.x = Math.max(0, P.x - spd * dir);
    if (keys['ArrowRight']|| keys['KeyD'])  P.x = Math.min(W-P.w, P.x + spd * dir);
    if (keys['ArrowUp']   || keys['KeyW'])  P.y = Math.max(0, P.y - spd * dir);
    if (keys['ArrowDown'] || keys['KeyS'])  P.y = Math.min(H-P.h, P.y + spd * dir);

    if (P.cd > 0) P.cd--;
    if (keys['Space'] && P.cd <= 0) {
        newBullet(P.x + P.w/2 - 2, P.y, -8, 0);
        if (game.score > 500) {
            newBullet(P.x + 4, P.y + 15, -8, 0);
            newBullet(P.x + P.w - 6, P.y + 15, -8, 0);
        }
        P.cd = 12;
    }

    if (P.inv > 0) P.inv--;
    X.globalAlpha = (P.inv > 0 && P.inv % 4 < 2) ? 0.4 : 1;

    // 飞船
    X.fillStyle = inverted ? '#aa4444' : '#2266dd';
    X.beginPath();
    X.moveTo(P.x + P.w/2, P.y);
    X.lineTo(P.x + P.w, P.y + P.h);
    X.lineTo(P.x + P.w/2, P.y + P.h - 8);
    X.lineTo(P.x, P.y + P.h);
    X.closePath();
    X.fill();
    X.strokeStyle = inverted ? '#ff8888' : '#44aaff';
    X.lineWidth = 1;
    X.stroke();

    X.fillStyle = '#88ddff';
    X.fillRect(P.x + P.w/2 - 4, P.y + 16, 8, 10);

    X.fillStyle = inverted ? '#ff4444' : '#2288ff';
    const fh = Math.random() * 8 + 6;
    X.beginPath();
    X.moveTo(P.x + P.w/2 - 5, P.y + P.h - 4);
    X.lineTo(P.x + P.w/2, P.y + P.h - 4 + fh);
    X.lineTo(P.x + P.w/2 + 5, P.y + P.h - 4);
    X.closePath();
    X.fill();

    X.globalAlpha = 1;

    // ========== 子弹 ==========
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        if (!b.alive) { bullets.splice(i, 1); continue; }
        b.y += b.vy;
        if (b.y < -20 || b.y > H + 20) { bullets.splice(i, 1); continue; }
        X.fillStyle = b.owner === 0 ? '#44ddff' : '#ff4444';
        X.fillRect(b.x, b.y, 4, 12);
    }

    // ========== 生成敌人 ==========
    if (Date.now() - game.spawnT > game.interval) {
        let t = 0;
        const r = Math.random();
        if (game.level >= 2 && r < 0.2) t = 1;
        else if (game.level >= 3 && r < 0.1) t = 2;
        newEnemy(t);
        game.spawnT = Date.now();
    }

    // ========== 敌人 ==========
    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (!e.alive) { enemies.splice(i, 1); continue; }
        if (e.pat === 0) { e.y += e.spd; }
        else { e.y += e.spd; e.x += Math.sin(e.y * 0.03 + e.sineOff) * 1.2; }

        // 重力井影响敌人
        for (let gi = 0; gi < gravityWells.length; gi++) {
            const g = gravityWells[gi];
            const dx = g.x - (e.x + e.w/2);
            const dy = g.y - (e.y + e.h/2);
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < g.radius * 1.5 && dist > 10) {
                const force = g.strength * 0.1 * (1 - dist / (g.radius * 1.5));
                e.x += (dx / dist) * force;
                e.y += (dy / dist) * force;
            }
        }

        e.x = Math.max(0, Math.min(W - e.w, e.x));

        e.shootT--;
        if (e.shootT <= 0 && e.y > 20 && e.y < H * 0.6) {
            newBullet(e.x + e.w/2 - 2, e.y + e.h, 3.5, 1);
            e.shootT = e.type === 0 ? 60 : e.type === 1 ? 45 : 30;
        }

        if (e.y > H + 20) { enemies.splice(i, 1); continue; }

        X.fillStyle = e.col;
        X.fillRect(e.x, e.y, e.w, e.h);
        X.strokeStyle = e.col;
        X.lineWidth = 1;
        X.strokeRect(e.x, e.y, e.w, e.h);

        if (e.hp < e.maxHp) {
            X.fillStyle = '#330000';
            X.fillRect(e.x, e.y - 6, e.w, 3);
            X.fillStyle = '#00ff00';
            X.fillRect(e.x, e.y - 6, e.w * (e.hp / e.maxHp), 3);
        }
    }

    // ========== 粒子 ==========
    for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (!p.alive) { parts.splice(i, 1); continue; }
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        X.globalAlpha = p.life;
        X.fillStyle = p.col;
        X.fillRect(p.x - 1, p.y - 1, 3, 3);
    }
    X.globalAlpha = 1;

    // ========== 道具 ==========
    for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        if (!it.alive) { items.splice(i, 1); continue; }
        it.y += 1.2;
        if (it.y > H + 20) { items.splice(i, 1); continue; }
        X.fillStyle = '#00cc66';
        X.fillRect(it.x - 6, it.y - 2, 12, 4);
        X.fillRect(it.x - 2, it.y - 6, 4, 12);
    }

    // ========== 碰撞检测 ==========
    for (let bi = bullets.length - 1; bi >= 0; bi--) {
        const b = bullets[bi];
        if (b.owner !== 0 || !b.alive) continue;
        for (let ei = enemies.length - 1; ei >= 0; ei--) {
            const e = enemies[ei];
            if (!e.alive) continue;
            if (b.x < e.x + e.w && b.x + 4 > e.x && b.y < e.y + e.h && b.y + 12 > e.y) {
                b.alive = false;
                bullets.splice(bi, 1);
                e.hp -= 10;
                if (e.hp <= 0) {
                    e.alive = false;
                    game.score += e.sc;
                    game.killed++;
                    $score.textContent = game.score;
                    for (let pi = 0; pi < 8 && parts.length < MAX_PARTS; pi++) {
                        newPart(e.x + e.w/2, e.y + e.h/2, pi%2? '#ff6600':'#ffcc00');
                    }
                    if (game.killed >= game.perLvl) {
                        game.killed = 0;
                        game.level++;
                        game.perLvl = Math.floor(game.perLvl * 1.5);
                        game.interval = Math.max(500, game.interval - 80);
                        $level.textContent = game.level;
                    }
                    if (Math.random() < 0.08) newItem(e.x + e.w/2, e.y + e.h/2);
                } else {
                    for (let pi = 0; pi < 3 && parts.length < MAX_PARTS; pi++) {
                        newPart(b.x, b.y, '#44ddff');
                    }
                }
                break;
            }
        }
    }

    for (let bi = bullets.length - 1; bi >= 0; bi--) {
        const b = bullets[bi];
        if (b.owner !== 1 || !b.alive) continue;
        if (b.x < P.x + P.w && b.x + 4 > P.x && b.y < P.y + P.h && b.y + 12 > P.y) {
            b.alive = false;
            bullets.splice(bi, 1);
            P.hp -= 10;
            P.inv = 15;
            $hp.style.width = Math.max(0, P.hp / P.maxHp * 100) + '%';
            if (P.hp <= 0) endGame();
        }
    }

    for (let ei = enemies.length - 1; ei >= 0; ei--) {
        const e = enemies[ei];
        if (!e.alive) continue;
        if (P.x < e.x + e.w && P.x + P.w > e.x && P.y < e.y + e.h && P.y + P.h > e.y) {
            e.alive = false;
            P.hp -= 25;
            P.inv = 20;
            $hp.style.width = Math.max(0, P.hp / P.maxHp * 100) + '%';
            for (let pi = 0; pi < 8 && parts.length < MAX_PARTS; pi++) {
                newPart(e.x + e.w/2, e.y + e.h/2, '#ff6600');
            }
            if (P.hp <= 0) endGame();
        }
    }

    for (let ii = items.length - 1; ii >= 0; ii--) {
        const it = items[ii];
        if (!it.alive) continue;
        const dx = it.x - (P.x + P.w/2);
        const dy = it.y - (P.y + P.h/2);
        if (Math.sqrt(dx*dx + dy*dy) < 25) {
            it.alive = false;
            P.hp = Math.min(P.maxHp, P.hp + 25);
            $hp.style.width = (P.hp / P.maxHp * 100) + '%';
        }
    }

    requestAnimationFrame(loop);
}

document.getElementById('startBtn').addEventListener('click', () => { initGame(); requestAnimationFrame(loop); });
document.getElementById('restartBtn').addEventListener('click', () => { initGame(); requestAnimationFrame(loop); });

X.fillStyle = '#020208';
X.fillRect(0, 0, W, H);
initStars();
initSpaceEnv();
X.fillStyle = '#aabbcc';
for (let i = 0; i < stars.length; i++) {
    X.globalAlpha = 0.3 + Math.random() * 0.3;
    X.fillRect(stars[i].x, stars[i].y, stars[i].s, stars[i].s);
}
X.globalAlpha = 1;
