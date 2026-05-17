const webpack = require('webpack');

config.plugins.push(new webpack.DefinePlugin({
    'process.env.FIREBASE_API_KEY': JSON.stringify('AIzaSyBnjpNFPT4NwkoI6_HpEZQrOA0JSVstZSw')
}));