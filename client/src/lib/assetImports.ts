// Asset resolution utility for proper deployment
// This handles the correct asset serving paths for production

export function resolveAssetPath(path: string): string {
  // If it's already a complete URL, return as-is
  if (path.startsWith('http') || path.startsWith('https')) {
    return path;
  }
  
  // If it starts with @assets, convert to the proper asset serving path
  if (path.startsWith('@assets/')) {
    const assetPath = path.replace('@assets/', '');
    
    // For deployment, we need to serve assets from the correct static path
    // In production, assets should be accessible via the express static middleware
    return `/assets/${assetPath}`;
  }
  
  return path;
}