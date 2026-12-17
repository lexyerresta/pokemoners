import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // Meta's search crawler. Link previews use facebookexternalhit, which stays allowed.
      { userAgent: 'meta-webindexer', disallow: '/' },
    ],
  };
}
