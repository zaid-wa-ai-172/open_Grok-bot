// Copies the shared web app (../assets) into ./app so the desktop build uses the same code as Android.
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, "..", "assets"), dst = path.join(__dirname, "app");
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log("copied", src, "->", dst);
