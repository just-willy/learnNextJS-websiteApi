import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  images:{
    // remotePatterns:[
    //   {
    //   protocol: "https",
    //   hostname: "images-cdn.openexcell.com",
    //   pathname: "/**"
    //   }
    // ],
    unoptimized: true
  }
};

export default nextConfig;
