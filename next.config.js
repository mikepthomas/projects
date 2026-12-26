// @ts-check

/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  /**
   * Enable static exports for the App Router.
   *
   * @see https://nextjs.org/docs/pages/building-your-application/deploying/static-exports
   */
  output: 'export',

  /**
   * Set base path. This is usually the slug of your repository.
   *
   * @see https://nextjs.org/docs/app/api-reference/next-config-js/basePath
   */
  basePath: '',

  /**
   * Disable server-based image optimization. Next.js does not support
   * dynamic features with static exports.
   *
   * @see https://nextjs.org/docs/pages/api-reference/components/image#unoptimized
   */
  images: {
    unoptimized: true,
  },

  /**
   * The agentRules option controls whether next dev creates
   * and updates version-matched documentation instructions for AI coding agents.
   * It is enabled by default.
   *
   * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/agentRules
   */
  agentRules: false,

  experimental: {
    /**
     * The experimental.agentUpgrade option selects the default policy for
     * next upgrade --agent and controls upgrade reminders during next dev and next build.
     * It uses the security policy by default.
     *
     * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/agentUpgrade
     */
    agentUpgrade: false,

    /**
     * Increase largePageDataBytes to fix warning when building.
     * Most of my pages contain a lot of tables that compress down well.
     *
     * @see https://nextjs.org/docs/messages/large-page-data
     */
    largePageDataBytes: 256 * 1000,
  },

  sassOptions: {
    /**
     * Silence deprecation warnings until Bootstrap is upgraded
     *
     * @see https://sass-lang.com/documentation/js-api/interfaces/options/#silenceDeprecations
     */
    silenceDeprecations: [
      'color-functions',
      'global-builtin',
      'if-function',
      'import',
    ],
  },
};

module.exports = nextConfig;
