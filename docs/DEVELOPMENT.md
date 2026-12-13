# BTHWANI — Development and operations

This is the operating entry point, not a setup mandate or progress log. Use the actual environment, native manifests, scripts and current Git references. See [engineering instructions](../AGENTS.md) and [baseline execution plan](BASELINE_PLAN.md).

## Existing development environment

Lenovo is the source, development/build/test and runtime host; Surface is the control, browser and physical-device preview workstation. Use the existing approved SSH alias `lenovo` from Surface, with the unified Lenovo account. Use authorized administrative commands only when necessary for development and operations. Avoid redundant source mirrors, mandatory IDEs, duplicate runtimes or broad access grants. Development and isolated testing are the only active environment classes. Do not establish, maintain or depend on inherited Staging/Production infrastructure; design those environments from the actual product only when launch preparation is authorized.

The current Lenovo workspace is `~/bthwani-workspace`. Treat it as one product workspace with separate owning Git repositories. Checkout directory names match their GitHub repository names. Preserve working paths and contracts until a tested migration justifies changing them. Use the existing package linker and native workspaces rather than another orchestration layer. Evaluate repository boundaries under the baseline plan and AGENTS.md; actual consolidation before baseline acceptance requires the specific owner-approved exception described there.

| Local directory | Repository in samriqobth |
| --- | --- |
| platform | platform |
| captain-app | captain-app |
| customer-app | customer-app |
| rider-app | rider-app |
| customer-web | customer-web |
| showcase | showcase |
| platform/packages/* | owning engine repositories, per .gitmodules |
| registry | registry (reference source; not required for daily development) |
| tools/gantry | gantry (operations and recovery candidate) |
| libraries/* and tools/* | owning library/tool repositories |

Confirm current branch, status and origin with native Git before writing. Inspect existing worktrees and running jobs; do not reset, clean or overwrite local work to synchronize. Use native Git and GitHub CLI on both devices with the dedicated BTHWANI account `bthwani2-boop`, independently authenticated per device. Use HTTPS with the native CLI credential helper at host level, not a per-repository credential. The account covers the organization and its current and future repositories. Check `gh api user --jq .login`, `gh auth status` and `git remote get-url origin` before delivery; keep tokens out of Git, logs and containers. Renew authorization through the official device flow if needed. Never request `delete_repo` or delete or transfer repositories or the organization. The absence of that scope does not remove the owner’s destructive capabilities through other routes. Do not bypass protection, change visibility, spend or expose credentials. Retire legacy deploy-key overrides only after their consumers have been verified; retain any keys with unverified dependencies. Preserve pinned submodule commits, upstream remotes and dependency manifests. Fetch/verify each affected dependency before integrating; do not assume all components track the same SDK version.

## Local checkout discipline

Follow the primary-checkout rule in [AGENTS.md](../AGENTS.md). Before writing, verify the owning path, branch, remote, local changes, active writers and runtime consumers. Use ordinary branches in the primary checkout; never switch branches, pull or reset across another writer or a live service without checking impact. Coordinate work in existing issues/PRs; when a conflict cannot be resolved safely, sequence the work or escalate.

For an exception, record the concrete necessity, simpler alternatives considered, proposed path/branch, affected services, scope and retirement condition in the existing work record; obtain explicit prior approval from the responsible developer before creating an extra local development checkout. Reuse an appropriate existing checkout rather than create another, subject to its approved scope and no active conflicting use. Existing extra checkouts must be reviewed for necessity and approval; do not delete or repurpose them blindly. Once the approved purpose ends, verify delivery or preservation of unique commits, changes, untracked assets and required evidence, and confirm no active writer, job or runtime uses the path. Retire it safely, synchronize the primary checkout when safe, and record any blocker in the owning work record. Never force-remove, reset or discard work to make the workspace appear clean.

Ordinary ephemeral CI checkouts, build containers and isolated test/recovery targets that do not create parallel local development checkouts are outside this approval rule; they remain subject to existing security, data and acceptance controls. A local checkout created for testing is not exempt merely because it is called a test checkout.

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

- Platform: follow [root README](../README.md), [package linker instructions](../scripts/README.md), [extension installation](../api/extensions/README.md) and actual Composer, pnpm, Docker and Socket definitions. Use native package linking for source development where useful; inspect status, doctor and dry-run before changes. Verify loaded classes/modules and consumer behavior, not just symlinks; distinguish the source-linked development candidate from a clean, locked development installation. Pin adopted revisions at the existing manifests, locks and submodule pointers, and check the affected consumers against those revisions. Keep development-only path locks/config separate from reproducible clean-development locks; do not publish local paths or credentials.
- Apps: follow the manifests, lockfiles, native Android/iOS projects and repository instructions in the owning app. Preserve existing React Native/Gradle native setup. Use Metro for daily development and ADB on Surface for Android device testing with scoped loopback forwarding when needed. Establish separate non-production application IDs/signing and confirm configuration, deep links, permissions and device data before installing; never overwrite existing phone apps blindly. Native builds are needed for native/compile-time configuration changes. Follow the mobile build policy below; preserve native projects and do not release to stores without authorization.
- API/SDK: update owning contracts and verify affected consumers; use the current owning Postman collection/spec assets for applicable changes (currently `samriqobth/postman`); qualify any relocation per the baseline plan and retain the scoped review requirement. `guides` and repository-native documentation own user/developer guidance; do not duplicate executable contracts. Use `showcase` with isolated fixtures and real browser/device checks where applicable.
- Run relevant native lint, type, unit, integration, dependency and security checks on the exact candidate. For dependency updates verify manifests, lock reproducibility and actual loaded versions. Use controlled synthetic data; verify recovery, negative paths and authorization as needed. Keep failures, skipped checks and unavailable CI visible.

## Instruction discovery across checkouts

The workspace root `AGENTS.md` is only a bootstrap pointer. For independent repository checkouts and worktrees, obtain `platform/AGENTS.md` and its relevant references from the current authorized integration revision (the [canonical main entry](https://github.com/samriqobth/platform/blob/main/AGENTS.md)); verify the revision rather than trusting the currently checked-out development branch or a pinned submodule. Inspect scoped local instructions before writing. Do not change submodule revisions solely to distribute governance, or assume an agent automatically reads parent directories across Git roots. Verify that the active agent has actually received the reference before delegating work.

## Independent development baseline

Use native Composer path repositories, pnpm workspaces, package linking, Metro/Fast Refresh and applicable local build tools. A normal edit must not require publishing a package, changing a version, building an entire image or creating a release. Reload or restart only affected workers/services. Verify actual loaded code and shared versions. Keep generated local configuration separate from reproducible clean-development inputs using existing mechanisms, not another package manager or orchestrator.

Measure the edit-to-visible-result and focused-test loop on Core API, Console, shared engines and mobile; record actual commands, elapsed time and behavior in the owning issue. Fix demonstrated bottlenecks at the owner. Run a clean build/install and integrated tests in an appropriate isolated verification environment at baseline and when affected inputs warrant it, following the local checkout discipline; use synthetic data. Do not require commercial distribution, production-scale tests, an independent marketplace or Staging/Production deployment to accept development. Preserve capabilities and protected recovery inputs.

## Mobile build policy — Android-first, not Android-only

EAS Remote is the sole target route for native mobile builds. During the transition, retain existing verified build checks until their replacement is qualified; do not start new local native build routes. This policy does not apply to backend, web or JavaScript-only verification.

- For each approved new native build cycle, build Android and iOS from the same committed source and compatible configuration: Android installable APK for development/preview, iOS Simulator build (`ios.simulator: true`) for compilation compatibility without Apple Developer membership. Fix build failures on either platform; prioritize functional acceptance on Android physical devices. Defer comprehensive iOS runtime/device tests, APNs, device signing and store releases until product maturity and owner authorization. A successful simulator build is not proof of iPhone runtime compatibility.
- Keep Metro, Fast Refresh, ADB/platform tools and native Android/iOS files. Do not force Expo SDK, Expo Dev Client or EAS Update onto existing React Native projects; qualify any adoption. Reuse compatible build artifacts and assess native fingerprints where supported; avoid native rebuilds for JavaScript-only edits during daily development.
- Reuse existing Expo projects and protected signing credentials after checking ownership, application IDs, profiles, archive contents, dependencies (including private packages), configuration, quotas and costs. Use development/preview identities; production profiles are not a current build requirement. No spending, credential replacement or store submission without appropriate authorization. CI retains lint, type, unit, integration and security checks and uses qualified EAS Remote builds for native acceptance; preserve actual required checks until the replacement passes and protection is aligned.
- Retire redundant local native build scripts, toolchains and caches only after both remote build targets are qualified and other consumers are checked. Keep device-testing tools and recovery assets. See [EAS iOS Simulator builds](https://docs.expo.dev/build-reference/simulators/) and [EAS Build](https://docs.expo.dev/build).

## Work delivery, updates and recovery

Use GitHub's native branch/PR and work-management facilities within current permissions and plan limits. Use the existing [BTHWANI Engineering project](https://github.com/orgs/samriqobth/projects/2) when available; do not create a parallel local tracker or assume that a project or required CI already exists. Verify inherited workflows before enabling or relying on them: inspect their triggers, checkout sources, reusable workflow references, credentials, permissions and external destinations. Remove inherited release/deploy-only automation from active source once consumers are checked; keep routine verification separate from protected publishing and deployment; reuse qualified common checks where useful. Do not treat upstream automation or issue labels as authority to invoke external services. Record actual enforcement gaps instead of treating prose as branch protection.

For upstream updates, inspect the exact revision, release notes, security changes, license and affected interfaces. Integrate in an isolated branch, preserve ancestry where it matters, resolve conflicts deliberately and test our existing and new behavior before acceptance. Keep prior verified releases and recovery paths.

Before material runtime/data changes, establish affected resources, create appropriate protected backups and verify restore in an isolated target. Preserve source history, unmerged changes, databases, configuration and keys as applicable; GitHub is not a database or secret backup. Never restore over a live reference or production instance as a test. Use documented rollback/recovery and verify the resulting behavior. Keep secrets and sensitive backups outside Git and redact evidence.

Historical adoption and remote-development plans remain provenance; use their operational evidence only after revalidation. This document intentionally contains no fixed task ordering, transient test totals, credentials or production-readiness claim.
