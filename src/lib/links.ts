import { site } from "../site.config";

// The app: the live one, or under `astro dev` the one on this computer, so trying a
// button here never makes an account on the live app.
export const appUrl = import.meta.env.DEV ? "http://localhost:4321" : site.app.url;

/** A link into the app, e.g. appLink("/signup"). */
export const appLink = (path: string) => `${appUrl}${path}`;

export const signupUrl = appLink("/signup");
// Pricing's: Sign up (which has Log in, and passes on anyone logged in already), then
// the app's Plans, which goes straight on to pay.
export const buyUrl = (plan: "monthly" | "yearly" | "lifetime") => appLink(`/signup?next=${encodeURIComponent(`/plan?buy=${plan}`)}`);
export const loginUrl = appLink("/login");
// The read-only demo: its own address, which signs whoever opens it in to the demo account.
export const demoUrl = site.app.demoUrl;
