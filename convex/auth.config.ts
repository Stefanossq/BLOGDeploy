export default {
  providers: [
    {
      // Fallback seguro para build inicial quando a env var ainda não foi sincronizada
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN || "https://placeholder.clerk.accounts.dev",
      applicationID: "convex",
    },
  ],
};