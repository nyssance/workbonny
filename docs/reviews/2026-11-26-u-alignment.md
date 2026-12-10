# U alignment — 2026-11-26

## Reference and ownership

Reference: ALwith U `389df4b0`, create-alwith `f681e75`, WorkBonny `e7f6b24`.
U had existing changes to package.json and bun.lock; this work does not modify them.
All changes remain in the existing main checkouts. No publication or push was performed.

Shared presentation remains owned by module-chat and module-desktop-shell. Registry
blocks own page composition; the template owns application wiring. Gallery and Sites
remain WorkBonny additions and are preserved.

## Applied changes

- Consume module-chat `^0.6.53`, matching U, and align common direct dependency ranges.
  Remove the unused direct ACP SDK dependency; the chat package supplies its protocol closure.
- Connect the shared native file saver and long-text attachment writer. Select manual
  capacity retry, matching U and the application's no-automatic-retry requirement.
- Retain the floating navigation while a session's portaled menu is open, through the
  shell and session-list public contexts.
- Route a selected conversation to the actual `chat` canvas pane. Report visibility
  from the canvas's visible regions and active screen, rather than the obsolete
  `workspace` region or selection alone.
- Forward the requested provider settings section, clear a previously selected
  extension settings page, and open general settings by default.
- Record the generator's actual version in generated registry URLs and the declared
  shadcn version in provenance metadata. The old registry URL pointed at 0.1.0.
- Preserve the guide-window build entry in the account-free mode.
- Fix the actual npm archive: Bun omits `bunfig.toml` and `.gitignore`, including
  inside templates. Ship these as `.in` files and restore their names during
  generation. Both files are now present in archive-generated projects.
- Refresh both account-mode Bun lockfiles. Exclude Ruff and pytest development caches
  from template expansion; update the stale Hasgard 0.7 assertion to the existing 0.8 line.

## Full alignment scope

U now defaults to CEF and has browser, file workspace, terminal, computer/device,
mobile, drive and voice integrations absent from the old Wry chat template. Several
settings sections, chat branches, edit undo and floating-chat orchestration still
have application-owned composition in U. Updating package versions alone does not
supply these entry points or establish full parity.

A complete U baseline must extract the relevant reusable composition and native
host lifecycle into their existing shared owners before consuming them in the
registry/template. It must preserve account/no-account generation, independent
public-package builds, login identity and vendor signatures. It cannot copy U's
private source into generated projects or silently hide unavailable capabilities.

The user clarified that WorkBonny uses CEF while create-alwith defaults to Wry.
Reusable capabilities must be extracted without changing that generator default.
The initial dependency-only pass is incomplete and does not establish parity.

## Verification

- WorkBonny: 10 application wiring/configuration tests, TypeScript and dependency
  independence checks passed; production frontend build passed with the final canvas wiring.
- Generator: 23 tests passed; registry source/content/hash checks passed.
- WorkBonny native: `cargo check --locked --features hasgard-testing --offline` passed with CEF and alwith-fs.
- Native staging initially stopped because the installed optional Codex platform
  package was 0.171.0 while the lockfile/engine required 0.172.0. No vendor binary was
  re-signed or changed. Official npm acquisition subsequently completed. Both original executables fail
  strict signing verification with the same SHA-256 as the mirror-installed files;
  see G42. This blocks staging and native UI acceptance.
- The final local tarball generated two distinct brands, one per account mode.
  Both passed offline frozen installation and `verify` (application tests,
  TypeScript, independence and production build). The no-account build includes
  `dist/guide.html`. Registry content hashes and configuration-template inclusion
  were verified against the actual archive. The generator archive installation
  used a public dependency lock snapshot because Bun omits its root lockfile.
- Final candidate: `/tmp/create-alwith-0.6.2.tgz`; isolated acceptance outputs:
  `/tmp/create-u-package-check-CZIn4T`. These are local evidence, not published packages.
- Hasgard currently routes to U, not WorkBonny. No WorkBonny visual verification or
  real-account/model test has been completed in this pass.

## Continued shared extraction

The U chat branch implementation and its labels now live in the local module-chat
candidate, with a public conversation-selection port and compatibility through the
existing host `openSession` interface. The template and WorkBonny connect that host
port to their real client/session selection. Candidate type checking and seven
branch behavior tests passed. All 932 shared chat tests passed (9,022 assertions); the candidate has
not been published or installed into production dependency declarations.

## Additional implemented extraction

- WorkBonny uses registry `tauri-runtime-cef` 3.0.0-alpha.7 and the CEF Hasgard
  initializer. The generator retains Wry; its generation tests assert that boundary.
  This establishes CEF compilation, not U's embedded browser feature parity.
- Shared ConversationView supplies edit undo/redo through the host's
  `applyFilePatches` port. Transient receipts are scoped to the client and survive
  card remounts. Partial failures modify only confirmed batches. The template and
  WorkBonny wire the public fs command, native plugin, patch capability and staging.
- Shared ConversationView acknowledges the exact visible completion version only
  when history is loaded, its pane is visible and its window is focused. The host
  provides native focus and Runtime acknowledgement. Neither failures nor rerenders
  create a background retry flow.
- App startup and project changes use the existing shared native draft owner.
  Project replacement prepares before retiring the old draft and carries composer
  input forward; failure no longer discards the old draft through the template.
- module-terminal/workspace now owns U's complete terminal pane, tabs, close race
  protection, search, rename, explicit view transfer, translations and descriptor
  persistence. Host ports own theme, window, directory, link routing and storage.
  It is not yet connected to a full file workspace in the generated application.
- module-browser/core now owns tab ordering/groups/session histories, address and
  shortcut parsing, browsing history, bookmarks and download records. Library
  stores are constructed per host and disposed explicitly, without import-time
  localStorage access. Browser UI, extensions and AI/native lifecycle remain pending.

## Latest local evidence

- Shared chat: 946 tests, 9,070 assertions passed, including 7 branch, 9 undo and
  5 visible-read tests. Type checking and package build passed.
- Terminal: 12 client/input/workspace tests plus 4 preference/lifecycle tests
  passed; TypeScript and package build passed. Browser: 48 tests, 138 assertions
  passed; package build passed.
- Actual chat and generator archives passed both account modes' independent
  frozen installs, checks and frontend builds in
  `/tmp/alwith-shared-acceptance-eWc0pY` after the final draft wiring. Both generated apps remain Wry.
- The earlier no-account isolated consumer at `/tmp/alwith-shared-acceptance-A6g1Nr/none` also type-checked and bundled the terminal and
  browser candidate public exports from archives. This is a distribution check,
  not a mounted terminal/browser or native UI acceptance.
- WorkBonny frontend verification and locked offline native CEF check passed.
- All candidate installations are under `/tmp`; production manifests and locks
  contain only public version dependencies. No publication or push occurred.

## Outstanding decisions and acceptance

Correction following the user's clarification: U consumes the already-built NY CEF
binary SDK. The npm packages deliver the Rust bindings/runtime integration and
SDK acquisition tooling; their build script downloads the packaged SDK from
nyssance/ny-cef releases. This does not compile Chromium/CEF from source.
Calling this a CEF source-build route was misleading. WorkBonny must follow U's
existing packaged distribution, not settle for registry CEF 154. The earlier
request to choose a new CEF distribution route is withdrawn. The temporary registry CEF dependency has now been replaced. WorkBonny consumes
`@nyssance/tauri-runtime-cef ^158.1.4` and `@nyssance/cef-rs ^158.0.26`, locked to
those U versions, with U's matching SDK/bindings patch recorded as
`patches/G44-cef-rs-158.0.26.patch`. That patch was removed on 2026-12-09: its contents are part of
`@nyssance/cef-rs` 158.0.27, taken with runtime 158.1.5. The SDK is the prebuilt NY CEF 158.0.25
H264/AAC release. Cargo enables SurfaceEmbed and the runtime requests its
experimental API and transparent embedded surfaces. CLI and Cargo use the same
project-local SDK cache. The user explicitly instructed replacement with this
existing distribution; AGENTS.md and the independence gate now permit only the
three named npm integration paths. Arbitrary path/git dependencies remain forbidden.
The generator's Wry default was not modified in this replacement.

The original vendor signature failure (G42) still blocks native staging and
WorkBonny Hasgard acceptance. Full file tree/editor/preview/chat linkage,
floating chat, complete draft presentation, embedded browser UI/extensions/AI,
and their shared default entry points are not complete. U has not yet been
switched to consume these unpublished candidates. Full alignment is not claimed.

## NY CEF replacement validation

The replacement is complete at the dependency/runtime wiring boundary:
`cargo check --manifest-path src-tauri/Cargo.toml --locked --features hasgard-testing`
passed against the downloaded NY CEF SDK and the npm-installed bindings/runtime.
CEF 154 is absent from Cargo.lock. WorkBonny `verify` passed all 12 tests, type
checking, the narrowed independence gate and the production frontend build.
The Tauri CLI wrapper resolves successfully and shares Cargo's SDK cache path.
The SDK/bindings package patch is byte-identical to U's patch. create-alwith's
runtime remains Wry. This does not claim full embedded-browser UI parity or
WorkBonny launch acceptance; the separate G42 vendor signature blocker remains.
