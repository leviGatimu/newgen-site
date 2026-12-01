/**
 * Constants shared between the Edge middleware and the Node server code.
 *
 * Kept separate from `session.ts` because that module pulls in Prisma and
 * `server-only`, neither of which can be imported from middleware.
 */
export const SESSION_COOKIE = "nga_admin_session";

/** Sessions last a week; a load past the halfway mark slides the window. */
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
