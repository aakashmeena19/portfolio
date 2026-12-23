import { NextResponse } from "next/server";

export function GET(request: Request) {
  return NextResponse.redirect(new URL("/not-found", request.url));
}

export const HEAD = GET;
