import createNextIntlPlugin from 'next-intl/plugin';
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Cloudinary already serves optimized images. Avoid making the Next.js
        // server download them again, which can timeout during development or
        // when the Cloudinary connection is slow.
        unoptimized: true,
        remotePatterns: [
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    }
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
