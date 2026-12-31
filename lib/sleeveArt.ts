import * as THREE from "three";

const RED = "#b80f1a";
const CREAM = "#fdf5e6";
const MUSTARD = "#f7b733";
const INK = "#2a1210";

/** A winking burger, drawn around (0, 0) at roughly 500 units tall. */
function drawMascot(c: CanvasRenderingContext2D) {
  c.save();
  c.fillStyle = MUSTARD;
  for (let i = 0; i < 18; i++) {
    c.rotate((Math.PI * 2) / 18);
    c.beginPath();
    c.moveTo(-20, -190);
    c.lineTo(20, -190);
    c.lineTo(38, -325);
    c.lineTo(-38, -325);
    c.fill();
  }
  c.restore();

  c.lineWidth = 13;
  c.lineJoin = "round";
  c.lineCap = "round";
  c.strokeStyle = INK;
  const shape = (fill: string, path: () => void) => {
    c.beginPath();
    path();
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.stroke();
  };

  shape("#e79a3c", () => c.roundRect(-200, 110, 400, 90, [20, 20, 55, 55]));
  shape("#6b2d1a", () => c.roundRect(-212, 62, 424, 62, 30));
  shape(MUSTARD, () => {
    c.moveTo(-205, 42);
    c.lineTo(205, 42);
    c.lineTo(120, 74);
    c.lineTo(60, 112);
    c.lineTo(0, 74);
  });
  shape("#7fae3a", () => {
    c.moveTo(-222, 22);
    for (let i = 0; i < 6; i++) c.quadraticCurveTo(-185 + i * 74, 78, -148 + i * 74, 32);
    c.lineTo(222, 8);
    c.lineTo(-222, 8);
  });
  shape("#eda648", () => {
    c.moveTo(-205, 18);
    c.bezierCurveTo(-215, -230, 215, -230, 205, 18);
  });

  c.fillStyle = INK;
  c.beginPath();
  c.ellipse(-66, -62, 17, 25, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(66, -52, 26, Math.PI * 1.12, Math.PI * 1.88);
  c.stroke();
  c.beginPath();
  c.moveTo(-52, -20);
  c.quadraticCurveTo(0, 34, 52, -20);
  c.closePath();
  c.fillStyle = CREAM;
  c.fill();
  c.stroke();

  c.fillStyle = CREAM;
  for (const [x, y, r] of [[-105, -115, 0.6], [-35, -142, 0.1], [40, -140, -0.2], [108, -108, -0.6]]) {
    c.beginPath();
    c.ellipse(x, y, 13, 7, r, 0, Math.PI * 2);
    c.fill();
  }
}

export async function drawSleeve(aspect: number) {
  const style = getComputedStyle(document.documentElement);
  const display = style.getPropertyValue("--font-shrikhand");
  const sans = style.getPropertyValue("--font-hanken");
  await Promise.all([
    document.fonts.load(`100px ${display}`),
    document.fonts.load(`800 100px ${sans}`),
  ]);

  const H = 1000;
  const W = Math.round(H * aspect);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;

  c.fillStyle = RED;
  c.fillRect(0, 0, W, H);

  // Diner checks along both long edges
  const s = 38;
  c.fillStyle = CREAM;
  for (let x = 0; x * s < W; x++) {
    for (let y = 0; y < 2; y++) {
      if ((x + y) % 2) continue;
      c.fillRect(x * s, y * s, s, s);
      c.fillRect(x * s, H - (y + 1) * s, s, s);
    }
  }

  c.textAlign = "center";
  c.textBaseline = "middle";

  c.save();
  c.translate(W / 2 - 720, H / 2 + 10);
  c.scale(0.98, 0.98);
  drawMascot(c);
  c.restore();

  c.save();
  c.translate(W / 2 + 345, H / 2);
  c.rotate(-0.06);
  c.fillStyle = CREAM;
  c.font = `272px ${display}`;
  c.fillText("Frankie’s", 0, -95);
  c.fillStyle = MUSTARD;
  c.font = `800 112px ${sans}`;
  c.letterSpacing = "46px";
  c.fillText("LUNCHES", 23, 110);
  c.letterSpacing = "0px";
  c.fillStyle = CREAM;
  c.font = `600 50px ${sans}`;
  c.fillText("Made this morning. Gone by two.", 0, 225);
  c.restore();

  // Drop-down sides, readable from each end
  for (const dir of [-1, 1]) {
    c.save();
    c.translate(dir < 0 ? 215 : W - 215, H / 2);
    c.rotate(dir < 0 ? Math.PI / 2 : -Math.PI / 2);
    c.fillStyle = CREAM;
    c.font = `150px ${display}`;
    c.fillText("Frankie’s", 0, 0);
    c.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}
