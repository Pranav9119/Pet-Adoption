// Pet image utilities with fallback handling
export const getPetImageUrl = (imageUrl, petSpecies, petName) => {
  // If no image URL is provided, use a placeholder based on species
  if (!imageUrl) {
    return getPlaceholderImage(petSpecies);
  }
  
  return imageUrl;
};

export const getPlaceholderImage = (species) => {
  const placeholders = {
    'Dog': 'https://images.unsplash.com/photo-1547407139-3c921a64105e?w=400&fit=crop&auto=format',
    'Cat': 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&fit=crop',
    'Bird': 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&fit=crop',
    'Rabbit': 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&fit=crop',
    'Reptile': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&fit=crop',
    'default': 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&fit=crop'
  };
  
  return placeholders[species] || placeholders.default;
};

export const handleImageError = (event, petSpecies, petName) => {
  console.warn(`Failed to load image for ${petName} (${petSpecies}), using placeholder`);
  
  // Add error class for styling
  event.target.classList.add('error');
  
  // Set fallback image
  event.target.src = getPlaceholderImage(petSpecies);
  
  // Prevent infinite loop
  event.target.onerror = null;
};

export const getOptimizedImageUrl = (originalUrl, width = 400) => {
  if (!originalUrl) return null;
  
  // If it's already an Unsplash URL, optimize it
  if (originalUrl.includes('unsplash.com')) {
    const separator = originalUrl.includes('?') ? '&' : '?';
    return `${originalUrl}${separator}w=${width}&fit=crop&auto=format`;
  }
  
  return originalUrl;
};

// Additional reliable fallback images for specific pets
export const getSpecificPetImage = (petName, petSpecies) => {
  console.log(`Getting specific image for ${petName} (${petSpecies})`);
  
  const specificImages = {
    'Nila': {
      'Dog': '/images/luna-dog.jpg' // This will look for the image in the public/images folder
    },
    'Buddy': {
      'Dog': 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&fit=crop'
    },
    'Max': {
      'Dog': 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&fit=crop'
    }
  };
  
  const imageUrl = specificImages[petName]?.[petSpecies] || getPlaceholderImage(petSpecies);
  console.log(`Selected image URL for ${petName}: ${imageUrl}`);
  
  // Additional debugging for Luna
  if (petName === 'Luna' && petSpecies === 'Dog') {
    console.log('🔍 Luna Dog Image Debug:');
    console.log('  - Requested URL:', imageUrl);
    console.log('  - Full URL:', window.location.origin + imageUrl);
    console.log('  - Expected file path: reactapp/public/images/luna-dog.jpg');
  }
  
  return imageUrl;
};

// Alternative: Convert local image to data URL (for development/testing)
export const getLocalImageAsDataUrl = async (filePath) => {
  try {
    // This is a placeholder - in a real app, you'd need to handle file reading
    // For now, we'll return a fallback
    console.warn('Local file paths cannot be accessed by web browsers. Please use the public folder approach.');
    return getPlaceholderImage('Dog');
  } catch (error) {
    console.error('Error loading local image:', error);
    return getPlaceholderImage('Dog');
  }
};

// Backup reliable image URLs for different species
export const getBackupImage = (species) => {
  const backupImages = {
    'Dog': [
      'https://images.unsplash.com/photo-1547407139-3c921a64105e?w=400&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&fit=crop',
      'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&fit=crop'
    ],
    'Cat': [
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&fit=crop',
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&fit=crop',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&fit=crop'
    ],
    'Bird': [
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&fit=crop'
    ],
    'Rabbit': [
      'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&fit=crop'
    ]
  };
  
  const images = backupImages[species] || backupImages['Dog'];
  return images[Math.floor(Math.random() * images.length)];
};
