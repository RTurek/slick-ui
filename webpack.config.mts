import path from 'node:path';
import type { Configuration } from 'webpack';
// import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';
// const analyzerPlugin = new BundleAnalyzerPlugin();

const config: Configuration = {
  target: 'web',
  mode: 'production',
  entry: {
    index: path.join(import.meta.dirname, 'src/index.ts')
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js']
  },
  output: {
    path: path.join(import.meta.dirname, 'dist'),
    filename: 'index.js',
    library: {
      name: '@rturek/slick-ui',
      type: 'umd'
    },
    globalObject: 'this',
    // The two builds share this folder, so neither should delete the other's file
    clean: { keep: /^index\.m?js$/ }
  },
  externals: /^(@emotion|@mui|react|react-dom|styled-components)(\/|$)/,
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: 'babel-loader',
        // Without this, Babel compiles the JSX for React's development mode
        options: { envName: 'production' },
        exclude: /node_modules/
      },
      {
        test: /\.(svg|png|jpg|gif|otf|ttf|woff2?)$/,
        type: 'asset/resource',
        generator: {
          filename: 'images/[name][contenthash][ext]'
        }
      }
    ]
  },
  watchOptions: {
    ignored: /node_modules/,
    aggregateTimeout: 300,
    poll: 500
  }
  // plugins: [
  //   analyzerPlugin
  // ]
};

// Material UI has separate files for `import` and `require`, so we need a build for each.
// With only the one above, an app that imports Material UI would load it twice.
const esmConfig: Configuration = {
  ...config,
  output: {
    ...config.output,
    filename: 'index.mjs',
    library: { type: 'module' },
    module: true
  }
};

export default [config, esmConfig];
