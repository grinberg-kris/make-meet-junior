const path = require('path')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = {
    entry: { index: './src/index.js' },
    output: {
        path: path.resolve(__dirname, 'docs'),
        filename: '[name].[contenthash].js',
        publicPath: '',
        clean: true
    },
    module: {
        rules: [
            { test: /\.html$/, loader: 'html-loader' },
            {
                test: /\.css$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    { loader: 'css-loader', options: { importLoaders: false } }
                ]
            },
            { test: /\.scss$/, use: ['css-loader', 'sass-loader'] },
            {
                test: /\.svg$/,
                type: 'asset/resource',
                generator: { filename: 'images/[name][ext]' }
            },
            {
                test: /\.woff$/,
                type: 'asset/resource',
                generator: { filename: 'fonts/[name][ext]' }
            }
        ]
    },
    plugins: [
        new MiniCssExtractPlugin({ filename: '[name].[contenthash].css' }),
        new HtmlWebpackPlugin({ template: './src/index.html' }),
        new CopyWebpackPlugin({
            patterns: [{ from: 'src/fonts/OFL.txt', to: 'fonts/OFL.txt' }]
        })
    ]
}
