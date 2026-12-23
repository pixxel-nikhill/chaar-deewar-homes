/**
 * Client-side pre-compression before uploading to Express + MongoDB Atlas.
 * Compresses large phone/DSLR photos right inside the browser (WebP),
 * making uploads fast even on mobile data. The server then applies a
 * second Sharp optimization pass before storing the Buffer in Atlas.
 */
export async function compressImageClient(file, { maxWidth = 1600, maxHeight = 1200, quality = 0.82 } = {}) {
  if (!file || !file.type.startsWith('image/')) return file;
  if (file.type === 'image/svg+xml') return file;

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(file);

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const cleanName = file.name.replace(/\.[^.]+$/, '.webp');
          resolve(new File([blob], cleanName, { type: 'image/webp' }));
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}
