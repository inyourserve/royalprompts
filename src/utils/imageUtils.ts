import { FALLBACK_IMAGE } from '../config/images';

// Check if image URL returns 404 and return fallback if needed
export const getImageUrl = async (url: string): Promise<string> => {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    if (response.status === 404) {
      console.warn(`Image 404 error: ${url}, using fallback`);
      return FALLBACK_IMAGE;
    }
    return url;
  } catch (error) {
    console.warn(`Image fetch error: ${url}, using fallback`, error);
    return FALLBACK_IMAGE;
  }
};

// Preload image to check if it loads successfully
export const preloadImage = (url: string): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};

// Get working image URL with fallback
export const getWorkingImageUrl = async (url: string): Promise<string> => {
  const isWorking = await preloadImage(url);
  return isWorking ? url : FALLBACK_IMAGE;
};
