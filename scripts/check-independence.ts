#!/usr/bin/env bun
// Independence gate: nothing may depend on a maintainer's workspace or on private sources. The only
// Cargo patches allowed are the three published NY CEF integration directories.
import { runIndependenceCheck } from "@alwith/module-desktop-shell/independence"
import { resolve } from "node:path"

runIndependenceCheck(resolve(import.meta.dirname, ".."), {
  cargoPatches: {
    "tauri-runtime-cef": "../node_modules/@nyssance/tauri-runtime-cef/rust",
    cef: "../node_modules/@nyssance/cef-rs/rust/cef",
    "cef-dll-sys": "../node_modules/@nyssance/cef-rs/rust/sys"
  },
  caretPackages: ["@nyssance/cef-rs", "@nyssance/tauri-runtime-cef"]
})
