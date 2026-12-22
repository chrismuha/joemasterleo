# npm manifest push guard

The shared `pre-push` hook requires npm manifest changes to go through a pull request and Code Quality before reaching `main`. Application version and DMG presentation-only changes are allowed directly: the root `version` in package.json and lockfiles, and `packages[""].version` in modern lockfiles. The DMG exception covers only icon, background, backgroundColor, iconSize, iconTextSize, window, contents, and title under build.dmg. Signing, executable hooks, dependencies, and all other manifest content must remain semantically identical.

Dependency declarations, resolved dependency versions, integrity data, scripts, added or removed manifests, and unreadable JSON still require review. Nested manifests follow the same rule. The guard compares the remote and local commit trees and does not use unstaged files. Node.js is required; verification errors block the push.

Dev Tools' git guard command installs this directory through each repository's local `core.hooksPath`. Existing pointers use updates here automatically. No emergency override is needed for an application version-only change.

Run regression coverage with `node --test check-npm-manifest-change.test.cjs` from the hook directory.

After cloning, enable the repository copy with `git config --local core.hooksPath .githooks`. This configuration is already applied to the audited checkouts. Shared Dev Tools can also install the maintained central hook.
