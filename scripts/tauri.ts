import { resolve } from "node:path"

// The CLI bundler and Cargo must resolve the same packaged CEF SDK, including helper processes.
const root = resolve(import.meta.dirname, "..")
const child = Bun.spawn(["bunx", "--no-install", "tauri", ...process.argv.slice(2)], {
  cwd: root,
  env: { ...process.env, CEF_PATH: resolve(root, "target/cef-h264-aac") },
  stdin: "inherit", stdout: "inherit", stderr: "inherit"
})
process.exit(await child.exited)
