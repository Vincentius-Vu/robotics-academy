import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `output: standalone` chỉ dùng cho self-host/Docker ngoài Vercel.
  // Trên Vercel phải tắt để dùng bộ build mặc định của nền tảng.
  ...(process.env.VERCEL ? {} : { output: "standalone" }),
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
