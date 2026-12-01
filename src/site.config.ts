// ============================================================================
// SITE CONFIG
// ----------------------------------------------------------------------------
// All SEO info lives here: <title>, meta tags, social share tags, structured
// data (JSON-LD), robots.txt, sitemap, web manifest and the contact form.
// Anything left as "" is skipped. `npm run build` lists required fields that
// are still empty.
// ============================================================================

export const site = {
  // ---------------------------------------------------------------------------
  // REQUIRED
  // ---------------------------------------------------------------------------

  // The name as it should appear in Google.
  name: "Pins & Postcards",
  // Short phrase used in the homepage title: "Name | Tagline"
  tagline: "Your Travels, Beautifully Mapped",
  // Fallback meta description if a page doesn't pass one. 140-160 characters.
  description:
    "A private travel journal built around a map: remember where you've been, keep every place you loved, and share the best of any trip in one link.",
  // Production URL with https:// and no trailing slash.
  url: "https://pinsandpostcards.com",

  // ---------------------------------------------------------------------------
  // OPTIONAL - BRANDING
  // ---------------------------------------------------------------------------

  // Full legal name for the copyright/schema.
  legalName: "Dockside Web Solutions, LLC",
  // Mobile browser bar color + manifest.
  themeColor: "#3f5e57",
  // Social share image in /public, 1200x630.
  ogImage: "/og-default.png",
  ogImageAlt: "Pins & Postcards: the logo, the name on a tilted cream card, on sage.",
  // Square logo in /public, used by Google.
  logo: "/icon-512.png",

  // ---------------------------------------------------------------------------
  // BUSINESS INFO (Google structured data)
  // ---------------------------------------------------------------------------

  business: {
    // Its schema.org type.
    type: "Organization",
    // Shown on Privacy, Terms and in the footer as the way to reach us.
    email: "riley@docksideweb.com",
  },

  // Full profile URLs. Google uses these to connect the profiles to the business.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    x: "",
    youtube: "",
    tiktok: "",
    google: "", // Google Business Profile
  },

  // ---------------------------------------------------------------------------
  // CONTACT FORM (/contact)
  // ---------------------------------------------------------------------------

  forms: {
    // The ID at the end of the Basin form's URL (or the whole URL).
    basinId: "c1929debeea6",
    // Required: the form only sends once Turnstile's check passes. Cloudflare
    // dashboard > Turnstile > the widget's site key (its secret key goes in the
    // Basin form's Turnstile setting). Until it's set, the live form can't send.
    turnstileSiteKey: "0x4AAAAAAF9nxBhkkrJ67RHr",
  },

  // ---------------------------------------------------------------------------
  // OPTIONAL - ANALYTICS + SEARCH CONSOLE
  // ---------------------------------------------------------------------------

  analytics: {
    cloudflareToken: "", // Cloudflare > Web Analytics > token from the snippet
    ga4Id: "", // e.g. "G-XXXXXXXXXX"
  },
  verification: {
    google: "", // Search Console > HTML tag method > the content="" value
    bing: "",
  },

  // ---------------------------------------------------------------------------
  // THE APP (every "Log in" / "Get started" link points here)
  // ---------------------------------------------------------------------------

  app: {
    // No trailing slash.
    url: "https://app.pinsandpostcards.com",
    // The read-only demo's own address (the same app, on its own host).
    demoUrl: "https://demo.pinsandpostcards.com",
    // Paddle's live client-side token (public by design), for Checkout.
    paddleToken: "live_e79f2956ae9290a4b4ef05c4aa9",
  },

  // Rarely changed
  lang: "en",
  locale: "en_US",
};

// Shown as a warning on every build until filled in.
export const missingRequired = (["name", "tagline", "description", "url"] as const).filter((key) => !site[key]);
