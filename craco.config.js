const { TanStackRouterWebpack } = require('@tanstack/router-plugin/webpack')

module.exports = {
  webpack: {
    plugins: {
      add: [
        TanStackRouterWebpack({
          target: 'react',
          autoCodeSplitting: true,
        }),
      ],
    },
  },
}