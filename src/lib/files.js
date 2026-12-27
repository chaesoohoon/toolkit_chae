// 파일을 읽고 저장하는 일은 모두 브라우저 안에서 한다. 서버로 보내지 않는다.
export async function saveBlob(blob, name) {
  // 휴대폰은 내려받기가 사진첩으로 가지 않아서 공유 창을 먼저 쓴다.
  const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.canShare) {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (error) { if (error.name === 'AbortError') return; }
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export const canvasBlob = (canvas, type = 'image/png', quality = 0.92) => new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('그림을 만들지 못했어요.'))), type, quality));

// 아주 큰 사진은 휴대폰에서 빈 그림이 되므로 긴 변을 줄여서 다룬다.
export async function readPhoto(file, maxSide = window.matchMedia('(pointer: coarse)').matches ? 2400 : 3600) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const scale = Math.min(1, maxSide / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return { canvas, width, height, name: file.name.replace(/\.[^.]+$/, '') };
  } finally {
    URL.revokeObjectURL(url);
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
export function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) c = crcTable[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// 압축하지 않고 묶기만 하는 ZIP. PNG와 JPG는 이미 압축돼 있어서 이걸로 충분하다.
export async function makeZip(files) {
  const encoder = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;
  for (const { name, blob } of files) {
    const data = new Uint8Array(await blob.arrayBuffer());
    const title = encoder.encode(name);
    const head = new DataView(new ArrayBuffer(26));
    head.setUint16(0, 20, true); head.setUint16(2, 0x0800, true); head.setUint16(4, 0, true);
    head.setUint16(6, 0, true); head.setUint16(8, 0x21, true);
    head.setUint32(10, crc32(data), true); head.setUint32(14, data.length, true); head.setUint32(18, data.length, true);
    head.setUint16(22, title.length, true); head.setUint16(24, 0, true);
    const shared = new Uint8Array(head.buffer);
    parts.push(new Uint8Array([0x50, 0x4b, 3, 4]), shared, title, data);
    const tail = new DataView(new ArrayBuffer(14));
    tail.setUint32(10, offset, true);
    central.push(new Uint8Array([0x50, 0x4b, 1, 2, 20, 0]), shared, new Uint8Array(tail.buffer), title);
    offset += 30 + title.length + data.length;
  }
  const size = central.reduce((sum, part) => sum + part.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, size, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
}

export const luminance = ([r, g, b]) => { const f = (v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
export const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
