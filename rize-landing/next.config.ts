import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 defaults this to [75] and silently coerces any other `quality`
    // to the nearest allowed value. The app screens are UI with small text, so
    // they need a near-lossless re-encode to stay sharp.
    qualities: [75, 95],
  },
};

export default nextConfig;
