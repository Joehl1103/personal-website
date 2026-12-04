import fs from "node:fs";
import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { require } from "./config.js";
require('dotenv').config()

const __dirname = import.meta.dirname;

function copyBlogAssets() {
  return {
    apply(compiler) {
      const { Compilation, sources } = compiler.webpack;
      compiler.hooks.thisCompilation.tap("CopyBlogAssets", (compilation) => {
        compilation.hooks.processAssets.tap(
          {
            name: "CopyBlogAssets",
            stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
          },
          () => {
            const dir = path.resolve(__dirname, "public/assets/blog");
            for (const name of fs.readdirSync(dir)) {
              if (!/\.(png|jpe?g|gif|svg)$/i.test(name)) continue;
              compilation.emitAsset(
                `assets/blog/${name}`,
                new sources.RawSource(fs.readFileSync(path.join(dir, name)))
              );
            }
          }
        );
      });
    },
  };
}

function copyGeneralAssets() {
  return {
    apply(compiler) {
      const { Compilation, sources } = compiler.webpack;
      compiler.hooks.thisCompilation.tap("CopyGeneralAssets", (compilation) => {
        compilation.hooks.processAssets.tap(
          {
            name: "CopyGeneralAssets",
            stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
          },
          () => {
            const dir = path.resolve(__dirname, "public/assets");
            for (const name of fs.readdirSync(dir)) {
              if (!/\.(png|jpe?g|gif|svg)$/i.test(name)) continue;
              compilation.emitAsset(
                `assets/${name}`,
                new sources.RawSource(fs.readFileSync(path.join(dir, name)))
              );
            }
          }
        );
      });
    },
  };
}

export default {
  mode: "production",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    publicPath: "/",
    clean: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html",
    }),
    copyBlogAssets(),
    copyGeneralAssets()
  ],
  module: {
    rules: [
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
      {
        test: /\.md$/i,
        resourceQuery: /raw/,
        type: "asset/source",
      },
      {
        test: /\.css$/i,
        use: ["style-loader","css-loader"]
      },
      {
        test: /\.html$/i,
        resourceQuery: /raw/,
        type: "asset/source"
      }
    ],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "public"),
      publicPath: "/"
    },
    compress: true,
    port: process.env.DEV_PORT,
    historyApiFallback: true,
    hot: true,
  } 
};
