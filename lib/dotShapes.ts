import { wordmark } from "@/data/site";

/** Pictures drawn in code that the portrait's dots regroup into further down the page. */
export type DotShape = "code" | "gear" | "pin" | "plane" | "name";

const W = 640;
const H = 800;

const draw: Record<DotShape, (c: CanvasRenderingContext2D) => void> = {
  code(c) {
    c.lineWidth = 62;
    c.stroke(new Path2D("M200 250 60 400 200 550M440 250 580 400 440 550M365 200 275 600"));
  },
  gear(c) {
    c.translate(W / 2, H / 2);
    c.lineWidth = 74;
    for (let i = 0; i < 8; i++) {
      c.rotate(Math.PI / 4);
      c.beginPath();
      c.moveTo(0, -190);
      c.lineTo(0, -238);
      c.stroke();
    }
    c.lineWidth = 104;
    c.beginPath();
    c.arc(0, 0, 146, 0, Math.PI * 2);
    c.stroke();
  },
  pin(c) {
    c.beginPath();
    c.arc(320, 310, 170, Math.PI * 0.83, Math.PI * 0.17);
    c.quadraticCurveTo(420, 530, 320, 650);
    c.quadraticCurveTo(220, 530, 171, 392);
    c.closePath();
    c.arc(320, 310, 68, 0, Math.PI * 2);
    c.fill("evenodd");
  },
  plane(c) {
    c.fill(new Path2D("M600 200 40 400 210 470Z"));
    c.fill(new Path2D("M600 200 250 490 440 580Z"));
    c.fill(new Path2D("M218 486 240 610 312 540Z"));
  },
  name(c) {
    const unit = W / 1200;
    c.font = `800 ${250 * unit}px ${getComputedStyle(document.body).fontFamily}`;
    for (const [letter, x] of wordmark) c.fillText(letter, x * unit, H / 2 + (196 - 105) * unit);
  },
};

/** Same layout as the portrait shots: brightness on the left half, depth on the right. */
export function shapePicture(shape: DotShape) {
  const picture = document.createElement("canvas");
  // The name fills the whole width of the page, so its edges need more detail.
  const detail = shape === "name" ? 2 : 1;
  picture.width = W * 2 * detail;
  picture.height = H * detail;
  const c = picture.getContext("2d", { willReadFrequently: true })!;
  c.scale(detail, detail);
  c.lineCap = c.lineJoin = "round";
  const light = c.createLinearGradient(60, 180, 580, 640);
  light.addColorStop(0, "#fff");
  light.addColorStop(0.45, "#8a8a8a");
  light.addColorStop(1, "#4a4a4a");
  c.fillStyle = c.strokeStyle = light;
  c.save();
  draw[shape](c);
  c.restore();
  c.fillStyle = shape === "name" ? "#999" : "#222";
  c.fillRect(W, 0, W, H);
  // Letters stay flat, so they are easy to read from every angle.
  if (shape === "name") return picture;
  // Rounder towards the middle of each stroke.
  c.beginPath();
  c.rect(W, 0, W, H);
  c.clip();
  c.filter = "blur(16px)";
  c.fillStyle = c.strokeStyle = "#fff";
  c.translate(W, 0);
  draw[shape](c);
  return picture;
}
