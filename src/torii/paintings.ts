import type { Frame, Painting } from './types';

/** Read the real link layout once per size. Only the drawings cross into WebGL.
 * The headings, link targets and keyboard focus stay in the document. */
export function paintings(index: HTMLElement, send: (name: Painting, image: ImageBitmap) => void) {
  const paper = document.createElement('canvas');
  const brush = paper.getContext('2d');
  if (!brush) return;
  const art = [...index.querySelectorAll<HTMLImageElement>('.print-art:not(.glider)')];
  let width = 0, height = 0;
  const capture = (canvas: HTMLCanvasElement) =>
    createImageBitmap(canvas, { imageOrientation: 'flipY', premultiplyAlpha: 'none' });

  return ({ progress, width: w, height: h }: Frame) => {
    if (progress < .29 || (width === w && height === h)) return;
    if (art.some(img => !img.complete)) return;
    width = w;
    height = h;
    const scale = Math.min(2, 2880 / Math.max(w, h));
    paper.width = Math.round(w * scale);
    paper.height = Math.round(h * scale);
    brush.scale(paper.width / w, paper.height / h);
    for (const img of art) {
      if (!img.naturalWidth || img.parentElement!.dataset.print === 'books') continue;
      const link = img.parentElement!;
      const x = link.offsetLeft + img.offsetLeft, y = link.offsetTop + img.offsetTop;
      const fit = getComputedStyle(img).objectFit === 'cover' ? Math.max : Math.min;
      const factor = fit(img.offsetWidth / img.naturalWidth, img.offsetHeight / img.naturalHeight);
      const dw = img.naturalWidth * factor, dh = img.naturalHeight * factor;
      brush.save();
      brush.beginPath();
      brush.rect(x, y, img.offsetWidth, img.offsetHeight);
      brush.clip();
      brush.drawImage(img, x + (img.offsetWidth - dw) / 2, y + (img.offsetHeight - dh) / 2, dw, dh);
      if (link.dataset.print === 'visual-novels') {
        const fade = brush.createLinearGradient(0, y + .79 * img.offsetHeight, 0, y + img.offsetHeight);
        fade.addColorStop(0, 'transparent');
        fade.addColorStop(1, 'black');
        brush.fillStyle = fade;
        brush.globalCompositeOperation = 'destination-out';
        brush.fillRect(x, y, img.offsetWidth, img.offsetHeight);
      }
      brush.restore();
    }
    capture(paper).then(image => {
      if (w === width && h === height) send('paper', image);
      else image.close();
    });
  };
}
