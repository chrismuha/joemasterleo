## No pull request creation

- Never create or open a pull request for repository work. A push request authorizes validated work to be pushed directly to `main`; it does not authorize creating a pull request. Keep existing tests, security checks, Code Quality, and branch protections. If direct pushing is blocked, report the blocker without opening a pull request or bypassing protections. Existing pull requests may be inspected or resolved only within the user's authorized task.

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

<!-- shared-cross-repository-guidance:start -->
# Shared cross-repository guidance

Apply the following rules where the project supports the relevant workflow. They supersede older generic instructions; preserve explicit project-specific exceptions and specialized data-handling requirements.

## Monitor only on request

Only monitor jobs, downloads, installs, devices, or other ongoing work when the user explicitly asks for monitoring or asks you to wait for a specific outcome. This applies to every task, workspace, and tool. A request to start background work authorizes starting it and confirming that it started. Leave periodic checks, status updates, and monitoring schedules for an explicit request. For a one-time status question, check once and report the result. Background work can continue independently.

## Font sizes

- Always specify font sizes in points (`pt`) in user interfaces, stylesheets, templates, documents, generated assets, and documentation. Convert point values only at the boundary of an API that requires a different unit.

## Dropdown and document label separators

- Use a plain hyphen with one space on each side (` - `) between parts of a dropdown label or a generated document label, including revisions and breakdowns. Apply this to display labels while preserving stored names, file paths, and document identifiers.

## Push and release-note scope

- When the user asks to push, default to all pending work in each repository covered by the request. Include all local commits awaiting push, staged and unstaged changes, and untracked project files that belong in Git. Review the full set, commit as needed, and verify the remote branch after pushing. For a suite-wide or organization-wide push, inspect every repository in that scope. Honor any narrower scope the user specifies.
- Push when the user explicitly requests it or when an existing project-specific workflow provides standing authorization. A push request authorizes that operation. Keep existing build, version, and release publication rules in effect.
- When the user asks to update release notes, default to every completed user-facing change for the current or requested release. Review work since the preceding release across all affected components, including earlier changes already committed or pushed and completed changes still pending locally. Preserve existing entries and reconcile the changelog, in-app notes, and any matching existing draft prerelease where applicable. Honor any narrower scope the user specifies.

## Build requests and installer delivery

- Always omit custom macOS DMG volume icons and `.VolumeIcon.icns` from installers. Disable the DMG volume-icon setting, use the standard mounted-drive icon, and preserve the application icon. Center the app, drag arrow, and Applications shortcut as one group horizontally and vertically in the opening window. Verify that only the app and Applications shortcut appear, even when Finder shows hidden files. Do not change Finder's hidden-file preference to conceal installer contents.
- A request to `build` never authorizes a version bump. Build the current version unless the user explicitly requests a version change for the current work, even if earlier changes or commits have already been completed. All other build, release-note, installer-delivery, verification, commit, and push rules below still apply.
- Established Dropbox search roots include `MCR Development/main-primary development/program development/PROGRAMS DEVELOPED/<suite>/<program>/`, `Chris Muha/MCR UTILITIES/<suite>/<program>/`, and `Chris Muha/2. DELETE WHEN DONE/flash drive updates/app updates/<suite>/<program>/`. Also check device-specific folders under iCloud Drive `Desktop/delete when done/APP UPDATES/` and any other location where the program's installers have previously been delivered. Verify the actual folders and platform coverage.
- App updates locations are opt-in per project and platform. An existing installer establishes where to update that platform. An empty folder or a folder that contains only other programs requires explicit authorization before adding an installer.
- Do not run test, trial, or verification builds routinely. Build only when the user requests a build or when a build is genuinely necessary to implement or diagnose the requested work. Prefer focused non-build checks when they are sufficient; do not run extra builds after a valid requested build succeeds.
- A requested build includes updating the current version's release notes, updating any matching existing GitHub draft prerelease, building and delivering the installers, and committing and pushing the completed project changes to `main`. The word `build` authorizes that push for the current build's work; no separate push request is required. Do not include unrelated changes. A requested installer build includes delivery to the user's existing distribution locations. Before building, search the user's established Dropbox project archives, utilities folders, flash-drive updates folders, and any other previously used destinations for that program. Verify unexpected empty searches with a second search; do not invent replacement locations or leave the only deliverable in the repository build folder.
- Record the discovered destinations for the current task and copy the completed installers to every applicable existing location after a successful build. Use the latest explicitly authorized version; never increment the version merely to build it. If a fresh matching build already exists, verify and reuse it rather than rebuilding unnecessarily.
- Desktop delivery requires one universal macOS DMG for Intel and Apple silicon and one Windows EXE installer containing both x64 and ARM64 builds. Distribute only the finished installers, and verify version, architecture coverage, and matching source/destination hashes.
- In project archives and utilities folders, place installers directly under `versions/pre-releases/v<version>/` for prereleases or `versions/releases/v<version>/` for stable releases, following existing version folder names. Do not add dated build subfolders.
- A requested build authorizes replacing the superseded installers in each of the project's existing app updates locations. Follow the App updates replacement procedure below. Keep the project archive and MCR Utilities as versioned installer history.
- After the requested build and installer delivery succeed, commit and push the completed project changes to `main`, then verify that the remote `main` contains the delivered source. A build request does not authorize GitHub release publication or a version change. Keep a prepared GitHub release unpublished unless publication is explicitly requested.

## README content and editing authorization

- Never create, modify, rewrite, reformat, rename, or remove README files unless the user explicitly requests that README change for the current work. Requests for features, fixes, documentation, release notes, builds, version changes, commits, or pushes do not by themselves authorize README edits.
- Program README files must contain only the program description. Keep setup instructions, development details, usage guides, changelogs, release notes, badges, and other content in their appropriate separate files. This content standard does not authorize cleaning up an existing README without an explicit request.
- Preserve the existing description and any unrelated user work when an authorized README edit is narrower than a full rewrite. Do not automatically update a README as part of another workflow.

## Release-note accuracy and consolidation

- Review the actual source and release history since the preceding released version before describing a feature as new. A feature already present in an earlier release must be described as improved or fixed, with the specific completed behavior, rather than added again.
- Describe each feature's net completed behavior for the pending release. Combine its initial implementation and refinements made before that release into one coherent entry or a small set of distinct outcomes. Do not narrate an added-then-fixed development sequence as separate release accomplishments.
- Include only implemented and verified changes. Keep unresolved findings and planned work out of completed release notes; maintain them in the appropriate issue or Help content instead.
- Reconcile current in-program notes, changelogs, and matching GitHub release notes against the same completed change set. Preserve distinct changes and historical release content, versions, and dates. Remove duplicate current entries only after verifying that the preceding release already included the claimed behavior.
- Apply each destination's existing presentation rules: meaningful alphabetical categories and bullets in the program, and a single alphabetical bullet list on GitHub. Preparing accurate notes does not authorize a version change, build, push, or release publication.

## Current version and release-note policy

This policy applies throughout this workspace and its child repositories. It supersedes conflicting older instructions below, including automatic version increments and historical instructions claiming precedence.

- Whenever release notes change, check GitHub for an existing draft prerelease matching the current version. If one exists, update that draft's release notes as part of the same task; no separate request is needed. Preserve existing entries and include only completed changes. Follow the current release standard: title `version <version>`, tag `v<version>`, and one list of bullets alphabetized by their text, with no categories, summaries, dates, headings, or build metadata. Verify the remote title, tag, bullet content/order, and that draft and prerelease flags remain enabled. A release-note update alone does not authorize creating a new release, changing versions, pushing commits, or publishing; a requested build separately authorizes the push described in the build policy.
- Never change a program, package, release, or build version unless the user explicitly requests that version change for the current work. Fixes, features, packaging, release-note updates, and draft creation do not authorize a version bump. Keep working in the current version or existing draft; checking for a draft is not permission to increment a version. Do not run tools that automatically advance versions without that explicit request.
- If the user explicitly requests a version bump later in the work, apply the newly authorized version to the affected project's entire current working tree and all changes in that project's GitHub commits dated today, not just changes made after the bump request. Determine today using the user's local timezone (currently America/New_York), inspect local changes and GitHub commit history, and account for overlapping changes only once. Include existing working-tree changes regardless of when they were started; do not carry this authorization into unrelated projects.
- Reconcile that full set of changes into the newly authorized version's release notes and changelog, preserving every applicable completed entry and keeping app/package version metadata, lockfiles, in-program notes, and the matching existing draft prerelease consistent. Preserve historical release content and commit history; associate today's changes with the new version through the current source and release notes rather than rewriting old commits, retagging published releases, or relabeling historical installers. Report any changes that cannot be verified instead of silently omitting them.
- A later version-bump request by itself does not authorize a build, installer delivery, Git push, or release publication. When it accompanies an already requested build, finish that build under the newly authorized version and continue every other build rule, including delivery, verification, and pushing the completed project changes to `main`.
- Always update the current version's release notes when making user-facing changes. Record the actual completed behavior, preserve existing entries, and keep in-program notes, their source data, changelogs, and the matching existing GitHub draft prerelease consistent. Do not invent changes or push, publish, or change a version merely to update notes.
- Inside programs, organize each version's release notes into meaningful feature or change categories. Alphabetize category headings and alphabetize the change bullets by their text within each category. Use real bulleted lists rather than paragraphs or numbered changes. Keep version history newest first; do not alphabetize version numbers.
- Give in-program release notes a polished, theme-aware design: a clear What’s New header with the current version and a concise summary, a prominent Latest Version section, category icons with readable headings, well-spaced bullet lists, and expandable older versions under Version History. Preserve all historical content. Use the program's existing design tokens, strong contrast in light and dark themes, responsive spacing, a comfortably sized scrolling content area, and clear Close or Done controls with keyboard access. Avoid clipped text and tiny nested scrolling boxes.
- Keep GitHub release bodies as a single alphabetical bulleted list without categories, summaries, dates, or extra headings. Use title `version <version>` and tag `v<version>`. Keep releases unpublished as draft prereleases unless the user explicitly requests publication.
- Use `TBD` for an unpublished version's in-program release-note and changelog date. Preserve historical in-program dates. Do not put dates in GitHub release titles or bodies.
- Before completing release-note changes, verify category and bullet ordering in the source and in-program display. When updating an existing GitHub draft prerelease, also verify the remote bullets and confirm draft/prerelease status remains enabled.
- Write reusable suite guidance in generic terms. Describe the desired behavior and design directly; do not name another repository or program as the standard or reference to imitate.

## Git pushes

- Push commits to a repository in this suite when the user explicitly asks to push under Push and release-note scope, or when the user requests a build. A build request includes committing and pushing that build’s completed project changes and current-version release notes to `main` after successful build verification and installer delivery. Editing files, changing versions, updating notes, or preparing a draft release without a build or push request does not authorize a push. Preserve unrelated work and never force-push or discard changes to complete a build.
- Push authorization applies to the current request.

## GitHub releases

- These release rules apply to every project and child repository in this suite.
- When asked to create or prepare a GitHub release, create a draft with the prerelease flag enabled (`--draft --prerelease`). Do not publish it or make it a stable release unless the user explicitly requests that action. A request to push code alone does not request release creation.
- Use `TBD` as the app release-note date and changelog date for an unpublished version. Keep GitHub draft titles and bodies date-free.
- Before bumping a version or creating a release, check GitHub for an existing draft for that project. Reuse the pending draft version when appropriate instead of creating a duplicate release or unnecessarily incrementing the version.
- Use the GitHub release title `version <version>` and tag `v<version>`. Do not include dates in titles or release bodies, including date headings or build-date footers. GitHub's automatic timestamps are outside this formatting rule.
- Keep GitHub release bodies to alphabetized change bullets, with no extra headings, summaries, or build metadata. Use the same format across suite projects; only the version and change bullets vary.
- After creating or editing a release, verify its title, body, draft/prerelease flags, uploaded assets, and alphabetical bullet order on GitHub. Drafts may remain without installers while being prepared; before publishing a desktop app release, require both installers below.
- Every desktop app release must publish exactly two uploaded assets: one universal macOS `.dmg` (Intel and Apple silicon) and one Windows `.exe` installer containing both x64 and ARM64 builds.
- Upload installers explicitly; never upload an entire build directory or use a wildcard that includes other artifacts. Do not attach ZIPs, blockmaps, update YAML files, checksums, separate architecture installers, or other build outputs.
- Before cleaning an existing release, verify that both universal installers exist; preserve those installers and remove only the extra uploaded assets. GitHub's automatic source-code archive links are outside this asset policy.
- Alphabetize release-note bullets by their text, both in the app's release-note source and on GitHub. Preserve the content of each entry.
- After publishing or editing a release, verify the uploaded asset list and alphabetical note order on GitHub.

## App updates replacement

- Update each existing app updates folder in place. Match the platforms already present for that program. Replace the DMG in a Mac-only folder, the EXE in a Windows-only folder, and both in a folder that has both. Place replacements directly in the same folder.
- Identify the exact superseded installers before delivery. Verify the new installers' version and architecture coverage. Verify all applicable new copies against the source hashes before removing the previous version. For same-name rebuilds, verify the staged copies before replacing the existing files. Verify the final copies and confirm that the superseded installers are gone from app updates.
- A build authorizes removal of the specifically superseded pair from app updates. Any additional cleanup requires explicit authorization. Preserve historical installers in project archives, MCR Utilities, and other versioned locations.

## Desktop installer organization

- In version archives and MCR Utilities, store installers under `<project>/versions/pre-releases/v<version>/` (or `versions/releases/` for stable releases), matching the existing version folder names. Keep installers directly in their version folders, without dated build subfolders.
- Keep the current installers for the applicable platforms directly in each opted-in app updates folder. Handle superseded installers using the replacement procedure above.

## Release version numbering

- Use a separate release sequence for each versioned project. A new sequence starts at `1.0.0`. Use all three version numbers, including a zero patch, in public labels, documentation, metadata, and GitHub release titles and tags. Display labels and tags use the existing `v` prefix, such as `v1.0.0` and `v1.0.4`.
- Use patch increments `.1` through `.4` within a minor series for small user-facing fixes and refinements. Advance the minor number and reset the patch for a substantial feature or coherent set of larger user-facing improvements. Continue the same pattern through `v1.4.0`. An explicitly authorized major-series rollover starts at `v2.0.0`. At patch `.4`, use the next planned release or follow an explicitly requested maintenance version.
- Choose the increment from the completed user-facing changes going into the release, including work in the commits being prepared. Treat related commits as one release. Keep routine internal changes, documentation, tests, dependency maintenance, and packaging in the current or pending version. Review existing drafts and reuse a matching pending version when appropriate. Bump the version only when the user explicitly requests it for the current work.
- Keep public labels consistent across the app, guides, and release notes. Preserve historical version identifiers and dates. Apply project-specific version exceptions where they are explicitly documented.

## Git commit messages

- Use this format for every Git commit you create in this workspace and its repositories. Write a short, specific subject in the imperative mood, followed by a blank line and a bulleted body. Keep any repository-required prefix or ticket ID in the subject.
- Start each body line with `- ` and describe one concrete change or outcome. Include enough detail to understand what changed and add relevant verification when it helps. Keep the bullets short enough to scan quickly.
- Follow the existing authorization rules for commits, pushes, history rewrites, and releases.

## Dropbox online-only cleanup

- Keep archived releases and installers online-only in Dropbox. When you make an archived installer or another Dropbox item available offline for a task, return it to online-only as soon as the task no longer needs the local copy. Do this after verifying that any new or changed files have finished syncing.
- Use Dropbox’s Make online-only action and verify that the items are no longer downloaded and remain visible in Dropbox. If a copy cannot be returned to online-only, report the affected item and the reason. Preserve offline availability for active working folders and app-update copies that are intentionally kept offline.

## Installer staging and macOS presentation

- Keep release archives, distribution and app-update folders clear of hidden staging directories. Use machine-local staging whenever possible. When an atomic copy needs a temporary sibling, remove the staging file or directory in a cleanup handler on success, failure, or interruption. Before completing delivery, verify no build-created staging items remain. Remove verified-empty installer staging folders, including old hidden installer staging folders. Inspect nonempty folders before removal and preserve any unverified files. Keep required DMG metadata inside the disk image.
- Use a continuous light-gray background across the Finder content area of macOS installers. Show the app, centered drag arrow, and Applications shortcut together at the default opening size without clipped labels or content scrolling. Give the background enough gray padding for resized windows without enlarging the opening window. Keep required layout metadata hidden and omit `.VolumeIcon.icns`. Use the standard mounted-drive icon. Center the app, drag arrow, and Applications shortcut as one group in the content area. Verify the opening window with Finder's hidden files visible, without changing Finder preferences.

## Existing document exporters

- When a project supports exporting or printing documents, use its existing exporter and print workflow, active template resolver, saved settings, and records. Preserve the established formatting, fonts in pt, colors, spacing, pagination, signatures, and legal text unless the user explicitly requests a styling change.
- Repair the supported workflow when it fails; do not bypass it with a substitute document generator or silently restyle its output. Preserve recoverable originals and verify rendered output against saved records before replacing delivered documents.

## Windows builds on Apple silicon

- If the bundled NSIS compiler is Intel-only and cannot run, reuse an installed native `makensis` compiler through a machine-local `ELECTRON_BUILDER_NSIS_DIR` toolset and its matching `NSISDIR` resources. Retain the required `elevate.exe` from the verified builder cache. Discover the current computer's actual tool locations rather than hard-coding another machine's paths.

## Shared push guard

- Maintain and enable the portable `.githooks` guard in each checkout. Do not create or open pull requests. When pushing is authorized, validate the completed changes and push directly to `main`. Preserve regression checks, security checks, Code Quality, and remote branch protections. If a guard or remote rule blocks a direct push, report the specific blocker; do not open a pull request or bypass protections.
<!-- shared-cross-repository-guidance:end -->
