import puppeteer from 'puppeteer-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const output = new URL('../src/assets/hero-aether.webm', import.meta.url);
const outputPath = fileURLToPath(output);
await mkdir(dirname(outputPath), { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: 'new',
  args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream'],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  const dataUrl = await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas context unavailable');

    function draw(progress) {
      const width = canvas.width;
      const height = canvas.height;
      context.clearRect(0, 0, width, height);
      context.fillStyle = '#050505';
      context.fillRect(0, 0, width, height);

      const cx = width * (0.5 + Math.sin(progress * Math.PI) * 0.06);
      const cy = height * (0.48 - progress * 0.08);
      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, width * 0.48);
      glow.addColorStop(0, 'rgba(125, 211, 252, 0.34)');
      glow.addColorStop(0.42, 'rgba(167, 139, 250, 0.16)');
      glow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      context.save();
      context.translate(cx, cy);
      context.rotate((progress - 0.5) * 0.55);
      for (let i = 0; i < 9; i += 1) {
        const radiusX = width * (0.12 + i * 0.045 + progress * 0.018);
        const radiusY = height * (0.055 + i * 0.018);
        context.beginPath();
        context.ellipse(0, 0, radiusX, radiusY, i * 0.28 + progress * 1.8, 0, Math.PI * 2);
        context.strokeStyle = i % 2 ? 'rgba(167,139,250,.27)' : 'rgba(125,211,252,.32)';
        context.lineWidth = 1.4 + i * 0.08;
        context.stroke();
      }
      context.restore();

      const grid = 64;
      context.strokeStyle = 'rgba(255,255,255,.045)';
      context.lineWidth = 1;
      for (let x = ((progress * 240) % grid) - grid; x < width; x += grid) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = ((progress * 160) % grid) - grid; y < height; y += grid) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      for (let i = 0; i < 46; i += 1) {
        const angle = i * 0.58 + progress * Math.PI * 2;
        const distance = width * (0.05 + ((i * 37) % 100) / 420);
        const px = cx + Math.cos(angle) * distance;
        const py = cy + Math.sin(angle * 0.72) * distance * 0.46;
        context.beginPath();
        context.arc(px, py, 1.2 + (i % 4), 0, Math.PI * 2);
        context.fillStyle = i % 3 === 0 ? 'rgba(125,211,252,.78)' : 'rgba(255,255,255,.42)';
        context.fill();
      }

      const wave = context.createLinearGradient(0, height * 0.68, width, height * 0.85);
      wave.addColorStop(0, 'rgba(125,211,252,0)');
      wave.addColorStop(0.5, 'rgba(234,248,255,.32)');
      wave.addColorStop(1, 'rgba(167,139,250,0)');
      context.strokeStyle = wave;
      context.lineWidth = 2;
      context.beginPath();
      for (let x = 0; x <= width; x += 10) {
        const y = height * 0.76 + Math.sin(x * 0.008 + progress * 5) * 28 + Math.sin(x * 0.017 + progress * 8) * 10;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();

      const fade = context.createLinearGradient(0, 0, 0, height);
      fade.addColorStop(0, 'rgba(5,5,5,.22)');
      fade.addColorStop(0.72, 'rgba(5,5,5,.18)');
      fade.addColorStop(1, 'rgba(10,10,10,.96)');
      context.fillStyle = fade;
      context.fillRect(0, 0, width, height);
    }

    const stream = canvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
    const chunks = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    recorder.start();
    const totalFrames = 150;
    for (let frame = 0; frame < totalFrames; frame += 1) {
      draw(frame / (totalFrames - 1));
      await new Promise((resolve) => setTimeout(resolve, 1000 / 30));
    }
    recorder.stop();
    await new Promise((resolve) => {
      recorder.onstop = resolve;
    });
    const blob = new Blob(chunks, { type: 'video/webm' });
    const reader = new FileReader();
    const result = await new Promise((resolve, reject) => {
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    return result;
  });

  const [, base64] = dataUrl.split(',');
  await writeFile(join(dirname(outputPath), 'hero-aether.webm'), Buffer.from(base64, 'base64'));
  console.log('Generated AETHER hero video.');
} finally {
  await browser.close();
}
