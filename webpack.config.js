const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require("webpack/lib/container/ModuleFederationPlugin");

module.exports = {
    mode: process.env.NODE_ENV || "development",
    entry: "./src/index.ts", // Standalone ishga tushirish uchun entry point
    output: {
        publicPath: "auto", // Production uchun
    },
    devServer: {
        port: 3003, // Angular MF uchun alohida port
        historyApiFallback: true,
    },
    module: {
        rules: [{
                test: /\.ts$/,
                loader: "babel-loader",
                exclude: /node_modules/,
                options: {
                    presets: ["@babel/preset-env", "@babel/preset-typescript"],
                    plugins: [
                        ["@babel/plugin-proposal-decorators", { legacy: true }],
                        ["@babel/plugin-proposal-class-properties", { loose: true }],
                        ["@babel/plugin-transform-private-methods", { loose: true }],
                        [
                            "@babel/plugin-transform-private-property-in-object",
                            { loose: true },
                        ],
                    ],
                },
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
            {
                test: /\.html$/,
                use: ["html-loader"],
            },
        ],
    },
    plugins: [
        // Module Federation Plugin - Angular mikrofrontend o'z modullarini expose qiladi
        new ModuleFederationPlugin({
            name: "angularMF", // Bu mikrofrontend nomi (container da ishlatiladi)
            filename: "remoteEntry.js", // Bu fayl container tomonidan yuklanadi
            exposes: {
                // Bu yerda qaysi komponentlarni expose qilishni belgilaymiz
                "./AngularApp": "./src/bootstrap.ts", // "./AngularApp" - container da import qilinadigan nom
            },
            shared: {
                // Angular uchun shared dependencies
                "@angular/core": {
                    singleton: true,
                    requiredVersion: "^16.2.0",
                    eager: false, // Async yuklash
                },
                "@angular/common": {
                    singleton: true,
                    requiredVersion: "^16.2.0",
                    eager: false,
                },
                "@angular/compiler": {
                    singleton: true,
                    requiredVersion: "^16.2.0",
                    eager: false,
                },
                "@angular/platform-browser": {
                    singleton: true,
                    requiredVersion: "^16.2.0",
                    eager: false,
                },
                "@angular/platform-browser-dynamic": {
                    singleton: true,
                    requiredVersion: "^16.2.0",
                    eager: false,
                },
                rxjs: {
                    singleton: true,
                    requiredVersion: "^7.8.0",
                    eager: false,
                },
                "zone.js": {
                    singleton: true,
                    requiredVersion: "^0.13.3",
                    eager: true, // Zone.js ni eager yuklash - Angular uchun kerak
                },
            },
        }),
        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
    ],
    resolve: {
        extensions: [".ts", ".js"],
    },
};