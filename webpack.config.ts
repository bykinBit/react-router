import * as path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";

module.exports = {
    entry: path.resolve(__dirname, "src/index.tsx"),
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: {
                    loader: "ts-loader",
                    options: {
                        configFile: "tsconfig.json",
                        transpileOnly: false,
                    },
                },
                exclude: /node_modules/,
            },
        ],
    },
    devtool: "inline-source-map",
    resolve: {
        extensions: [".tsx", ".ts", ".js"],
    },
    ignoreWarnings: [
        /There are multiple modules with names that only differ in casing/,
    ],
    output: {
        filename: "main.js",
        path: path.resolve(process.cwd(), "dist"),
        clean: true,
        publicPath: "/",
    },
    mode: "development",
    devServer: {
        static: path.join(process.cwd(), "dist"),
        compress: true,
        port: 8000,
        hot: true,
        open: true,
        historyApiFallback: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./public/index.html",
        }),
    ],
};
