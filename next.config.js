/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Vimeo CDN (Black Galaxy Granite)
      { protocol: "https", hostname: "i.vimeocdn.com" },
      // CloudFront CDN
      { protocol: "https", hostname: "d1paxro4wyfm9z.cloudfront.net" },
      // Various granite supplier sites
      { protocol: "https", hostname: "sati.co.in" },
      { protocol: "https", hostname: "marble.com" },
      { protocol: "https", hostname: "www.aclassmarble.co.in" },
      { protocol: "https", hostname: "nakulinternational.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "stonetexas.com" },
      { protocol: "https", hostname: "graniteofindia.com" },
      { protocol: "https", hostname: "media.istockphoto.com" },
      // Home section images
      { protocol: "https", hostname: "5.imimg.com" },
      { protocol: "https", hostname: "www.montdorinterior.com" },
      { protocol: "https", hostname: "www.nobroker.in" },
      { protocol: "https", hostname: "www.richburgstone.com" },
      // Google Maps / Places photos (may 403 on server-side fetch — handled by client fallback)
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      // Gallery — Unsplash
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.msisurfaces.com" },
      // Misc
      { protocol: "https", hostname: "www.richburgstone.com" },
    ],
  },
};

export default nextConfig;
