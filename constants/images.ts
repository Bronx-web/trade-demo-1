
/**
 * MASONRY_ASSETS
 * 
 * Central management for all visuals. 
 * 
 * Local files live in public/images/<client>/ and are written here WITHOUT a
 * leading slash — getAssetUrl() adds it so the path resolves from the site root.
 * File names are CASE SENSITIVE.
 *
 * A `path` starting with 'http' loads from the web instead. Prefer local files:
 * external URLs we don't control can disappear without warning. The `fallback`
 * URLs below are Unsplash placeholders, only used if the local file fails.
 */

const FALLBACK_HERO = 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=2000';
const FALLBACK_PROJECT = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800';

export const MASONRY_ASSETS = {
  branding: {
    logo: 'images/topnotch/logo.png',
    logoNav: 'images/topnotch/logo-tight.png', // cropped to the artwork so it reads larger in the navbar
    lbp: 'images/topnotch/lbp-round-white-trans.png',
    brickworks: 'images/topnotch/brickworks-logo.png',
  },
  hero: {
    main: 'images/topnotch/work-1.jpg',
    about: 'images/topnotch/about.png',
  },
  services: {
    retaining: 'https://images.unsplash.com/photo-1634733988138-bf2c3a2a13fa?auto=format&fit=crop&q=80&w=800',
    veneer: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=800',
    paving: 'https://images.unsplash.com/photo-1621905231727-44023c382617?auto=format&fit=crop&q=80&w=800',
  },
  projects: [
    {
      id: 1,
      title: 'Modern Gray Veneer',
      category: 'Residential',
      path: 'images/topnotch/work-2.jpg',
      fallback: 'https://www.bronxweb.nz/mock-ups-2/my-work-1.png'
    },
    {
      id: 2,
      title: 'Heritage Restoration',
      category: 'Commercial',
      path: 'images/topnotch/work-3.jpg',
      fallback: 'https://www.bronxweb.nz/mock-ups-2/pro-temp-img-1.png'
    },
    {
      id: 3,
      title: 'Outdoor Living Area',
      category: 'Landscape',
      path: 'images/topnotch/work-4.jpg',
      fallback: 'https://www.bronxweb.nz/mock-ups-2/pro-temp-img-2.png'
    },
    {
      id: 4,
      title: 'Precision Blockwork',
      category: 'Structural',
      path: 'images/topnotch/work-5.jpg',
      fallback: 'https://www.bronxweb.nz/mock-ups-2/image4.jpeg'
    },
    {
      id: 5,
      title: 'Feature Brick Wall',
      category: 'Interior',
      path: 'images/topnotch/work-1.jpg',
      fallback: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 6,
      title: 'Retaining Solution',
      category: 'Infrastructure',
      path: 'images/topnotch/about.png',
      fallback: 'https://images.unsplash.com/photo-1634733988138-bf2c3a2a13fa?auto=format&fit=crop&q=80&w=800'
    },
  ],
  // Parallax hero + hiring section. DEMO ONLY: Terca project photos from
  // brickandco.nz/terca-projects, used with verbal OK for the preview.
  // Swap for the client's own job photos before launch.
  premium: {
    heroBg: 'images/terca/hero-dusk-house.jpg',
    aboutBg: 'images/terca/about-sunset-deck.jpg',
    crew: 'images/terca/on-site.jpg',
  },
  misc: {
    worker: 'images/topnotch/work-4.jpg', // Local asset
    placeholder: FALLBACK_PROJECT,
    team: 'images/topnotch/team.jpg',
    // 'https://raw.githubusercontent.com/Bronx-web/trade-demo-1/refs/heads/main/images/hart-pic.jpg'
  }
};

/**
 * getAssetUrl
 * 
 * Safely resolves an image path. 
 * Prioritizes full URLs, then standardizes local paths to start with a leading slash '/'
 * so they are resolved relative to the origin root. This is standard for SPA deployment on Netlify.
 */
export const getAssetUrl = (path: string, fallback?: string) => {
  if (!path) return fallback || MASONRY_ASSETS.misc.placeholder;
  
  const cleanPath = path.trim();
  
  // If it's already a full web URL (http:// or https://), use it directly.
  if (cleanPath.startsWith('http')) return cleanPath;
  
  // Ensure local paths start with a slash so they find the asset starting from the root URL.
  return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
};
