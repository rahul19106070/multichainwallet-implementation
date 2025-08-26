const webpack = require('webpack');

module.exports = function override(config, env) {
  // Ensure resolve exists
  if (!config.resolve) {
    config.resolve = {};
  }
  
  // Ensure fallback exists
  if (!config.resolve.fallback) {
    config.resolve.fallback = {};
  }
  
  // Add polyfills
  config.resolve.fallback = {
    ...config.resolve.fallback,
    crypto: require.resolve('crypto-browserify'),
    stream: require.resolve('stream-browserify'),
    buffer: require.resolve('buffer'),
    vm: require.resolve('vm-browserify'),
    path: false,
    fs: false,
    net: false,
    tls: false,
    child_process: false,
  };
  
  // Add module rules for .mjs files
  if (!config.module) {
    config.module = {};
  }
  if (!config.module.rules) {
    config.module.rules = [];
  }
  
  config.module.rules.push({
    test: /\.m?js$/,
    resolve: {
      fullySpecified: false,
    },
  });
  
  // Add plugins
  if (!config.plugins) {
    config.plugins = [];
  }
  
  config.plugins.push(
    new webpack.ProvidePlugin({
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser',
    }),
    new webpack.DefinePlugin({
      global: 'globalThis',
    })
  );
  
  return config;
};

