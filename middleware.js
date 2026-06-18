// import { NextResponse } from "next/server";
// export function middleware(request) {
//   return NextResponse.redirect;
// }

import { auth } from "./app/_lib/auth";
export const middleware = auth;

//set up for which routes the middleware should run
export const config = { matcher: ["/account"] };
