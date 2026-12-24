import * as THREE from "three";

/**
 * Generates realistic architectural PBR canvas textures (zero external fetches).
 */

export function createMarbleTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#e8edf3";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle tile grout lines
  ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Soft marble veining
  ctx.strokeStyle = "rgba(100, 116, 139, 0.14)";
  ctx.lineWidth = 1.6;
  for (let v = 0; v < 20; v++) {
    ctx.beginPath();
    const sy = (v * 31) % 512;
    ctx.moveTo(0, sy);
    ctx.bezierCurveTo(160, sy + ((v % 3) - 1) * 35, 340, sy - ((v % 2) * 28), 512, sy + 14);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWoodTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#7c4a21");
  grad.addColorStop(0.5, "#945929");
  grad.addColorStop(1, "#6b3d18");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(52, 28, 10, 0.25)";
  ctx.lineWidth = 2;
  for (let y = 6; y < 256; y += 9) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (y % 4) - 2, 340, y - (y % 5) + 2, 512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSignTexture(line1, line2 = "", bg = "#07224d", accent = "#f46d0a", fg = "#ffffff") {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 232, 1024, 24);

  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.font = "800 58px Montserrat, Poppins, sans-serif";
  ctx.fillText(line1, 512, line2 ? 116 : 148);

  if (line2) {
    ctx.fillStyle = "#ffd8a8";
    ctx.font = "600 32px Poppins, sans-serif";
    ctx.fillText(line2, 512, 178);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createScreenTexture(title, lines = [], badge = "", accent = "#f46d0a", bg = "#081c3a") {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 576;
  const ctx = c.getContext("2d");

  // Gradient background
  const g = ctx.createLinearGradient(0, 0, 1024, 576);
  g.addColorStop(0, bg);
  g.addColorStop(1, "#0b3575");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 576);

  // Header accent stripe
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 1024, 14);

  if (badge) {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(64, 52, 260, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 22px Poppins, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(badge, 90, 84);
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 54px Montserrat, Poppins, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(title, 64, 170);

  ctx.font = "500 30px Poppins, sans-serif";
  ctx.fillStyle = "#dbeafe";
  lines.forEach((line, idx) => {
    ctx.fillStyle = accent;
    ctx.fillRect(64, 232 + idx * 62, 12, 12);
    ctx.fillStyle = "#e2eeff";
    ctx.fillText(line, 92, 248 + idx * 62);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createRoadTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#263142";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 3200; i++) {
    const shade = 32 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  // Center lane dashes
  ctx.fillStyle = "#facc15";
  for (let y = 16; y < 512; y += 96) {
    ctx.fillRect(250, y, 12, 52);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
