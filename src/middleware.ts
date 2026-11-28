import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  console.log('URL: ', request.nextUrl.toString());
  
  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
}