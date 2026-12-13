# BTHWANI — Development and operations

This is the operating entry point, not a setup mandate or progress log. Use the actual environment, native manifests, scripts and current Git references. See [engineering instructions](../AGENTS.md).

## Existing development environment

Lenovo is the source, development/build/test and runtime host; Surface is the control, browser and physical-device preview workstation. Use the existing approved SSH alias `lenovo` from Surface, with the unified Lenovo account. Use authorized administrative commands only when necessary for development and operations. Avoid redundant source mirrors, mandatory IDEs, duplicate runtimes or broad access grants. Cloud staging/production is a separate future environment.

The current Lenovo workspace is `~/bthwani-workspace`. Checkout directory names match their GitHub repository names. Preserve container paths and package names.

| Local directory | Repository in samriqobth |
| --- | --- |
| platform | platform |
| captain-app | captain-app |
| customer-app | customer-app |
| rider-app | rider-app |
| customer-web | customer-web |
| showcase | showcase |
| platform/packages/* | owning engine repositories, per .gitmodules |
| registry | registry (extension distribution candidate) |
| tools/gantry | gantry (operations and recovery candidate) |
| libraries/* and tools/* | owning library/tool repositories |

Confirm current branch, status and origin with native Git before writing. Inspect existing worktrees and running jobs; do not reset, clean or overwrite local work to synchronize. Use native Git and GitHub CLI on both devices with the dedicated BTHWANI account `bthwani2-boop`, independently authenticated per device. Use HTTPS with the native CLI credential helper at host level, not a per-repository credential. The account covers the organization and its current and future repositories. Check `gh api user --jq .login`, `gh auth status` and `git remote get-url origin` before delivery; keep tokens out of Git, logs and containers. Renew authorization through the official device flow if needed. Never request `delete_repo` or delete or transfer repositories or the organization. The absence of that scope does not remove the owner’s destructive capabilities through other routes. Do not bypass protection, change visibility, spend or expose credentials. Retire legacy deploy-key overrides only after their consumers have been verified; retain any keys with unverified dependencies. Preserve pinned submodule commits, upstream remotes and dependency manifests. Fetch/verify each affected dependency before integrating; do not assume all components track the same SDK version.

## Source runtime and preview

Preserve the reference environment (`bthwani-dev`) and isolated source environment (`bthwani-source`). The source Compose definition has been maintained by the authorized administrator at `/etc/bthwani/fleetbase/source-dev/compose.yaml`; confirm its live location, project, mounts and services rather than recreating it. The source API, Console, Socket, queue and scheduler use development data and independent credentials. Keep databases/caches private, source services unprivileged, and the Docker socket inaccessible to development containers. Never run development migrations, seeders or Showcase capture against the reference or production database.

Surface loopback preview convention (verify actual listeners and tunnel targets; container IPs can change):

| Port | Purpose |
| --- | --- |
| 8000 | Reference API |
| 18000 | Source API |
| 14200 | Source Console |
| 14201 | Console live reload when used |
| 38001 | Source Socket |

Use read-only checks first: `git status --short --branch`, `git rev-parse HEAD`, `git remote -v`, and, with appropriate runtime access, `docker compose -p bthwani-source -f /etc/bthwani/fleetbase/source-dev/compose.yaml ps`. From Surface, verify API `/health`, Console `/` and Socket `/health-check` over the relevant loopback ports. Redact sensitive remote URLs or configuration output. HTTP health is connectivity evidence only; test authenticated requests, tenant isolation, channel authorization, actual queue/scheduler work and affected journeys when relevant. Do not expose services to LAN/Internet just to simplify preview.

## Native development and integration

- Platform: follow [root README](../README.md), [package linker instructions](../scripts/README.md), [extension installation](../api/extensions/README.md) and actual Composer, pnpm, Docker and Socket definitions. Use native package linking for source development where useful; inspect status, doctor and dry-run before changes. Verify loaded classes/modules and consumer behavior, not just symlinks. Keep development-only path locks/config separate from reproducible release locks; do not publish local paths or credentials.
- Apps: follow the manifests, lockfiles, native Android/iOS projects and repository instructions in the owning app. Preserve existing React Native/Gradle native setup. Use Metro for daily development and ADB on Surface for Android device testing with scoped loopback forwarding when needed. Establish separate non-production application IDs/signing and confirm configuration, deep links, permissions and device data before installing; never overwrite existing phone apps blindly. Native builds are needed for native/compile-time configuration changes. EAS is an optional build route only after compatibility, archive contents, access and costs are checked; do not add Expo SDK or regenerate native projects merely for build convenience. iOS requires an appropriate macOS build environment. Do not release to stores without authorization.
- API/SDK: update owning contracts and verify affected consumers; use `samriqobth/postman` for applicable collection/spec changes. `guides` and repository-native documentation own user/developer guidance; do not duplicate executable contracts. Use `showcase` with isolated fixtures and real browser/device checks where applicable.
- Run relevant native lint, type, unit, integration, dependency and security checks on the exact candidate. For dependency updates verify manifests, lock reproducibility and actual loaded versions. Use controlled synthetic data; verify recovery, negative paths and authorization as needed. Keep failures, skipped checks and unavailable CI visible.

## Work delivery, updates and recovery

Use GitHub's native branch/PR and work-management facilities within current permissions and plan limits. Locate the organization's active engineering project when available; do not create a parallel local tracker or assume that a project or required CI already exists. Verify inherited workflows before enabling any: prevent unintended upstream publishing, credential use, deployment or costs. Record actual enforcement gaps instead of treating prose as branch protection.

For upstream updates, inspect the exact revision, release notes, security changes, license and affected interfaces. Integrate in an isolated branch, preserve ancestry where it matters, resolve conflicts deliberately and test our existing and new behavior before acceptance. Keep prior verified releases and recovery paths.

Before material runtime/data changes, establish affected resources, create appropriate protected backups and verify restore in an isolated target. Preserve source history, unmerged changes, databases, configuration and keys as applicable; GitHub is not a database or secret backup. Never restore over a live reference or production instance as a test. Use documented rollback/recovery and verify the resulting behavior. Keep secrets and sensitive backups outside Git and redact evidence.

Historical adoption and remote-development plans remain provenance; use their operational evidence only after revalidation. This document intentionally contains no fixed task ordering, transient test totals, credentials or production-readiness claim.
