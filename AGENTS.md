## Monitor only on request

Only monitor jobs, downloads, installs, devices, or other ongoing work when the user explicitly asks for monitoring or asks you to wait for a specific outcome. This applies to every task, workspace, and tool. A request to start background work authorizes starting it and confirming that it started. Leave periodic checks, status updates, and monitoring schedules for an explicit request. For a one-time status question, check once and report the result. Background work can continue independently.

# Repository instructions

## Font sizes

- Always specify font sizes in points (`pt`) in user interfaces, stylesheets, templates, documents, generated assets, and documentation. Convert point values only at the boundary of an API that requires a different unit.

## Push and release-note scope

- When the user asks to push, default to all pending work in each repository covered by the request. Include all local commits awaiting push, staged and unstaged changes, and untracked project files that belong in Git. Review the full set, commit as needed, and verify the remote branch after pushing. For a suite-wide or organization-wide push, inspect every repository in that scope. Honor any narrower scope the user specifies.
- Push when the user explicitly requests it or when an existing project-specific workflow provides standing authorization. A push request authorizes that operation. Keep existing build, version, and release publication rules in effect.
- When the user asks to update release notes, default to every completed user-facing change for the current or requested release. Review work since the preceding release across all affected components, including earlier changes already committed or pushed and completed changes still pending locally. Preserve existing entries and reconcile the changelog, in-app notes, and any matching existing draft prerelease where applicable. Honor any narrower scope the user specifies.

## Release version numbering

- Use a separate release sequence for each versioned project. A new sequence starts at `1.0.0`. Use all three version numbers, including a zero patch, in public labels, documentation, metadata, and GitHub release titles and tags. Display labels and tags use the existing `v` prefix, such as `v1.0.0` and `v1.0.4`.
- Use patch increments `.1` through `.4` within a minor series for small user-facing fixes and refinements. Advance the minor number and reset the patch for a substantial feature or coherent set of larger user-facing improvements. Continue the same pattern through `v1.4.0`. An explicitly authorized major-series rollover starts at `v2.0.0`. At patch `.4`, use the next planned release or follow an explicitly requested maintenance version.
- Choose the increment from the completed user-facing changes going into the release, including work in the commits being prepared. Treat related commits as one release. Keep routine internal changes, documentation, tests, dependency maintenance, and packaging in the current or pending version. Review existing drafts and reuse a matching pending version when appropriate. Bump the version only when the user explicitly requests it for the current work.
- Keep public labels consistent across the app, guides, and release notes. Preserve historical version identifiers and dates. Apply project-specific version exceptions where they are explicitly documented.

## Dropbox online-only cleanup

- Keep archived releases and installers online-only in Dropbox. When you make an archived installer or another Dropbox item available offline for a task, return it to online-only as soon as the task no longer needs the local copy. Do this after verifying that any new or changed files have finished syncing.
- Use Dropbox’s Make online-only action and verify that the items are no longer downloaded and remain visible in Dropbox. If a copy cannot be returned to online-only, report the affected item and the reason. Preserve offline availability for active working folders and app-update copies that are intentionally kept offline.

## macOS DMG volume icons

- Always omit custom macOS DMG volume icons and `.VolumeIcon.icns` from installers. Disable the DMG volume-icon setting, use the standard mounted-drive icon, and preserve the application icon. Center the app, drag arrow, and Applications shortcut as one group horizontally and vertically in the opening window. Verify that only the app and Applications shortcut appear, even when Finder shows hidden files. Do not change Finder's hidden-file preference to conceal installer contents.

## Installer staging and macOS presentation

- Keep release archives, distribution and app-update folders clear of hidden staging directories. Use machine-local staging whenever possible. When an atomic copy needs a temporary sibling, remove the staging file or directory in a cleanup handler on success, failure, or interruption. Before completing delivery, verify no build-created staging items remain. Remove verified-empty installer staging folders, including old `.profit-pulse-install-*` folders. Inspect nonempty folders before removal and preserve any unverified files. Keep required DMG metadata inside the disk image.
- Use a continuous light-gray background across the Finder content area of macOS installers. Show the app, centered drag arrow, and Applications shortcut together at the default opening size without clipped labels or content scrolling. Give the background enough gray padding for resized windows without enlarging the opening window. Keep required layout metadata hidden and omit `.VolumeIcon.icns`. Use the standard mounted-drive icon. Center the app, drag arrow, and Applications shortcut as one group in the content area. Verify the opening window with Finder's hidden files visible, without changing Finder preferences.
