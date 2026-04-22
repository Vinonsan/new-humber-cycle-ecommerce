export const siteConfig = {
  name: "New Humber House Cycle",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    "https://humberhouse.lk/",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
    process.env.GOOGLE_SITE_VERIFICATION ??
    "",
} as const;
