const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './preview/index.tsx',
  output: {
    path: path.resolve(__dirname, '../preview-dist'),
    filename: 'bundle.js',
  },
  resolve: {
    extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.web.jsx', '.web.js', '.jsx', '.js', '.json'],
    alias: {
      'react-native$': 'react-native-web',
      'react-native-svg$': 'react-native-svg-web',
    },
  },
  module: {
    rules: [
      {
        test: /\.(tsx?|jsx?)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
              '@babel/preset-react',
              '@babel/preset-typescript',
            ],
            plugins: [
              'react-native-web',
            ],
          },
        },
      },
      {
        test: /\.json$/,
        type: 'json',
      },
      {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './preview/index.html',
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, '../preview-dist'),
    },
    port: 3000,
    hot: true,
    open: true,
  },
};

