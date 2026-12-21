module.exports = {
  env: {
    SANITY_DATASET_NAME: process.env.SANITY_DATASET_NAME,
    SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID,
  },
  // Old pages, kept as redirects so shared links still land somewhere
  async redirects() {
    return [
      { source: "/support", destination: "/partner", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      // Vanity link; temporary so it can point elsewhere later
      { source: "/next", destination: "/partner", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  sassOptions: {
    silenceDeprecations: [
      "legacy-js-api",
      "import",
      "global-builtin",
      "color-functions",],
  },
};
