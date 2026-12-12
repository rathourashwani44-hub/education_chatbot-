/**
 * Shrinks a picture before it is sent: max side 1280px, re-encoded as JPEG.
 * Keeps requests small and the saved chat history light, and the AI reads it just as well.
 * @returns {Promise<{ dataUrl: string, data: string, mime_type: string }>}
 */
export async function prepareImage(file, maxSide = 1280, quality = 0.85) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > 15 * 1024 * 1024) throw new Error('That image is too large. Please choose one under 15 MB.');

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read that image.'));
      el.src = url;
    });

    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; // transparent PNGs become white instead of black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    return { dataUrl, data: dataUrl.split(',')[1], mime_type: 'image/jpeg' };
  } finally {
    URL.revokeObjectURL(url);
  }
}
