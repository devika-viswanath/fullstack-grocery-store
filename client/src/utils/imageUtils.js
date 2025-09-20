/**
 * Utility function to get the correct image URL
 * @param {string} imagePath - The image path from the product data
 * @returns {string} - The complete image URL
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return '';
  
  // If it's already a full URL (Cloudinary), return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // If it's a local upload path, prepend the backend URL
  if (imagePath.startsWith('/uploads/')) {
    return `${import.meta.env.VITE_BACKEND_URL}${imagePath}`;
  }
  
  // If it's a public asset path, return as is
  if (imagePath.startsWith('/assets/')) {
    return imagePath;
  }
  
  // Default case: assume it's a local upload and prepend backend URL
  return `${import.meta.env.VITE_BACKEND_URL}${imagePath}`;
};
