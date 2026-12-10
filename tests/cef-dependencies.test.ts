import { afterEach, expect, test } from "bun:test"
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"

const root = resolve(import.meta.dirname, "..")
const directories: string[] = []
afterEach(() => { for (const path of directories.splice(0)) rmSync(path, { recursive: true, force: true }) })
function check(cargo: string) {
  const dir = mkdtempSync(join(tmpdir(), "workbonny-cef-boundary-"))
  directories.push(dir)
  mkdirSync(join(dir, "scripts")); mkdirSync(join(dir, "src-tauri"))
  cpSync(join(root, "scripts/check-independence.ts"), join(dir, "scripts/check-independence.ts"))
  writeFileSync(join(dir, "package.json"), JSON.stringify({ devDependencies: {
    "@nyssance/cef-rs": "^158.0.26", "@nyssance/tauri-runtime-cef": "^158.1.4"
  } }))
  writeFileSync(join(dir, "src-tauri/Cargo.toml"), cargo)
  return Bun.spawnSync([process.execPath, "scripts/check-independence.ts"], { cwd: dir })
}
const cargo = readFileSync(join(root, "src-tauri/Cargo.toml"), "utf8")
test("the packaged NY CEF exception passes without allowing arbitrary Cargo paths", () => {
  expect(check(cargo).exitCode).toBe(0)
  const changed = cargo.replace('../node_modules/@nyssance/cef-rs/rust/cef', '/private/tmp/unrelated/cef')
  expect(check(changed).exitCode).not.toBe(0)
})
test("other Cargo patches and path dependencies remain forbidden", () => {
  expect(check(cargo + '\nother = { path = "../node_modules/other/rust" }\n').exitCode).not.toBe(0)
  expect(check(cargo.replace('[dependencies]', '[dependencies]\nother = { path = "../node_modules/other/rust" }')).exitCode).not.toBe(0)
  expect(check(cargo + '\n[patch.alternative]\ncef = { version = "158" }\n').exitCode).not.toBe(0)
})
