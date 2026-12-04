import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * next-intl locale negotiation + redirect.
 * Next.js 16 renamed the `middleware` file convention to `proxy`.
 */
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for API routes, Next internals, Vercel and files with extensions
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
};
