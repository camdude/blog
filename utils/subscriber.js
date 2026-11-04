// access_token is HttpOnly, so the browser can't see it. This second cookie
// carries nothing secret; it only tells the blog list to show posts as
// unlocked. The post page still checks the real token before showing anything.
export const SUBSCRIBER_FLAG_COOKIE = "subscriber";

const ONE_YEAR = 60 * 60 * 24 * 365;
const secure = process.env.NODE_ENV === "production" ? " Secure;" : "";

export const accessTokenCookie = (token) =>
  `access_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${ONE_YEAR};${secure}`;

export const subscriberFlagCookie = () =>
  `${SUBSCRIBER_FLAG_COOKIE}=1; Path=/; SameSite=Lax; Max-Age=${ONE_YEAR};${secure}`;

export const clearSubscriberFlagCookie = () =>
  `${SUBSCRIBER_FLAG_COOKIE}=; Path=/; SameSite=Lax; Max-Age=0;${secure}`;

// Client-side only — call from an effect, not during render
export const hasSubscriberFlag = () =>
  document.cookie
    .split("; ")
    .some((c) => c.startsWith(`${SUBSCRIBER_FLAG_COOKIE}=1`));

// Only same-site paths, so the verify link can't bounce people to another site
export const safeRedirectPath = (path) =>
  typeof path === "string" && /^\/(?![/\\])/.test(path) ? path : "/blog";
