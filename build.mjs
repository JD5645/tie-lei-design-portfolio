import { cp, copyFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'dist');
const directories = [
  'assets',
  '01-品牌设计',
  '02-AIGC',
  '03-主图、A+设计',
  '04-视觉部-SOP',
  '05-职场荣誉',
  '06-建模、渲染',
  '07-其他设计',
];
const files = ['index.html', 'style.css', 'v2.css', 'app.js', 'viewer.js', 'v2.js', 'resume.pdf', '_headers', '_routes.json', '_worker.js'];

const hiddenWork = [
  '02-AIGC/01-AI场景渲染/04-场景搭配',
  '02-AIGC/03-AI写真/01',
  '02-AIGC/05-产品设计',
];
const releaseVideo = '02-AIGC/04-AI视频/古风江湖武侠意境.mp4';
const excluded = new Set([
  releaseVideo,
  ...hiddenWork,
  ...hiddenWork.map(path => `assets/viewer/${path}`),
]);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const directory of directories) {
  await cp(join(root, directory), join(output, directory), {
    recursive: true,
    filter: path => !excluded.has(relative(root, path).split(sep).join('/')),
  });
}
// The full-resolution release copy fits Cloudflare Pages' per-file limit.
await copyFile(join(root, 'deploy-media', 'wuxia.mp4'), join(output, releaseVideo));
for (const file of files) {
  await copyFile(join(root, file), join(output, file));
}

console.log(`Built ${output}`);
