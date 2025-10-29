const path = require('path')

module.exports = {
    entry: '/src/app/index.js',

    output: {
        path: path.resolve(__dirname, 'src/public'),
        filename: 'bundle.js'
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                }
            },
            {
                test: /\.module\.css$/,
                //exclude: none,
                use: [
                    {
                        loader: 'style-loader',
                    },
                    {
                        loader: 'css-loader',
                        options: {
                            importLoaders: 1,
                            modules: {
                                localIdentName: '[local]__[hash:base64:5]'
                            }
                        }
                    }
                ]
            },
            {
                test: /\.css$/,
                exclude: /\.module\.css$/,
                use: ['style-loader', 'css-loader'],
            },]
    },

    mode: 'development',

    devServer: {
        port: 3701,
        open: true,
        hot: true,
        liveReload: false,
        client: {
            overlay: true,
        },
        static: {
            directory: path.join(__dirname, 'src/public'),
        },
        proxy: [
            {
                context: ['/api'],
                target: 'http://localhost:3700',
                changeOrigin: true,
                secure: false,
                proxyTimeout: 10000,
            },
        ],
        historyApiFallback: true,
    }
}