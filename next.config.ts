import type { NextConfig } from "next";
import {legacyRedirects} from './lib/legacy-redirects';

const nextConfig: NextConfig = {
  async redirects() {
    const origin = 'https://www.arjaa.om';
    return [
      ...['arjaaom.com','www.arjaaom.com'].flatMap(host => [
        ...Object.entries(legacyRedirects).map(([source,destination]) => ({
          source, destination: origin+destination, statusCode: 301,
          has: [{type:'host' as const,value:host}],
        })),
        // Unlisted paths keep their path; missing content returns a genuine 404.
        {source:'/:path*',destination:origin+'/:path*',statusCode:301,has:[{type:'host' as const,value:host}]},
      ]),
      ...Object.entries(legacyRedirects).filter(([source,destination])=>source!==destination).map(([source,destination])=>({source,destination,permanent:true})),
    ];
  },
};

export default nextConfig;
