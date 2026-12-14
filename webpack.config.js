const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    mode: 'development',
    entry: { main: ['./src/styles/main.scss', './src/app.js'] },
    output: { clean: true, assetModuleFilename: 'assets/[hash][ext]' },
    devServer: { open: true, static: { directory: './src', watch: true } },
    plugins: [
        new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' }),
        new HtmlWebpackPlugin({ template: './src/index.html' })
    ],
    module: { rules: [
        { test: /\.html$/i, loader: 'html-loader' },
        { test: /\.s?css$/i, use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'] },
        { test: /\.(png|svg|jpg|jpeg|gif|woff2?|ttf)$/i, type: 'asset/resource' }
    ] }
};