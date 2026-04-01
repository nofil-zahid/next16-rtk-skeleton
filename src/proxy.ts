import { NextRequest, NextResponse, ProxyConfig } from 'next/server';

export async function proxy(req: NextRequest) {
  console.log('URL:->', req.url);
  return NextResponse.next();
}

export const config: ProxyConfig = {
  matcher: ['/api/:path*'],
};
