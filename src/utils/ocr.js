import { createWorker } from 'tesseract.js';

export const performOCR = async (imageSrc, onProgress) => {
  const worker = await createWorker('eng', 1, {
    logger: m => {
      if (m.status === 'recognizing text' && onProgress) {
        onProgress(m.progress);
      }
    }
  });
  
  // Configure tesseract to only look for digits, periods, and a few characters common on meters.
  // Whitelisting characters improves speed and accuracy on meters.
  await worker.setParameters({
    tessedit_char_whitelist: '0123456789.',
  });

  const { data: { text } } = await worker.recognize(imageSrc);
  await worker.terminate();
  
  return text.trim();
};
