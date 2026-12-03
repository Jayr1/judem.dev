import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/cv",
        destination: "/cv.pdf",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/cv",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="judem_cv.pdf"',
          },
        ],
      },
      {
        source: "/cv.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="judem_cv.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
