#!/bin/sh
# Builds dist/index.html: one self-contained file (used by the Android app and the web version).
set -e
npx esbuild src/main.jsx --bundle --minify --format=iife --define:process.env.NODE_ENV='"production"' --outfile=dist/app.js
npx tailwindcss -i src/in.css -o dist/app.css --minify
node -e '
const fs=require("fs");
const js=fs.readFileSync("dist/app.js","utf8").replace(/<\/script/g,"<\\/script");
const css=fs.readFileSync("dist/app.css","utf8");
fs.writeFileSync("dist/index.html",`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#020617"><title>Senior Full Stack Roadmap</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
fs.rmSync("dist/app.js");fs.rmSync("dist/app.css");
'
