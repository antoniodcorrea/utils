import path from 'path';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import nodeExternals from 'webpack-node-externals';
import { ROUTE_SRC, ROUTE_DIST } from './constants';

module.exports = {
  name: 'Utils',
  mode: 'production',
  target: 'node',
  entry: path.join(ROUTE_SRC, 'utils/index.ts'),
  output: {
    filename: 'index.js',
    path: ROUTE_DIST,
    globalObject: 'this',
    umdNamedDefine: true,
    library: {
      name: 'Utils',
      type: 'umd',
    },
  },
  // For node, as we want to do SSR with them
  devtool: 'eval-cheap-module-source-map',
  // Don't include node_modules neither React in the modules bundles
  externals: [nodeExternals()],
    // ...nodeExternals(),
    // lodash: {
    // commonjs: 'lodash',
    // amd: 'lodash',
    // root: '_', // indicates global variable
    // },
  // },
  resolve: {
    extensions: ['.js', '.ts'],
  },
  module: {
    rules: [
      {
        test: /\.(js|ts)$/,
        use: ['ts-loader'],
        exclude: /node_modules/,
      },
    ],
  },
  // Messages on the console
  stats: 'errors-only',
  plugins: [
    // Clean before each build
    new CleanWebpackPlugin({
      dry: false,
      verbose: true,
      protectWebpackAssets: false,
      cleanOnceBeforeBuildPatterns: [path.join(ROUTE_DIST, '/**/*')],
      cleanAfterEveryBuildPatterns: [path.join(ROUTE_DIST, 'build')],
    }),
  ],
};
