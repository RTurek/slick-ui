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
    clean: true
  },
  externals: [
    /^@(mui|emotion)\//,
    {
      react: 'commonjs react',
      'react/jsx-runtime': 'commonjs react/jsx-runtime',
      'react-dom': 'commonjs react-dom',
      'styled-components': 'styled-components'
    }
  ],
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

export default config;
