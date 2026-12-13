# BTHWANI — Verified Product Baseline execution plan

## Purpose and authority

This is the execution plan for capability-preserving evolutionary re-engineering, derived from the owner's 13 December 2026 direction and A–Z engineering review. It is not a second governance policy, a progress report, an approved release, or a frozen backlog. [AGENTS.md](../AGENTS.md) governs work and authority; [PRODUCT.md](PRODUCT.md) owns product intent; [DEVELOPMENT.md](DEVELOPMENT.md) owns technical procedures. [GitHub Project 2](https://github.com/orgs/samriqobth/projects/2), owning issues and PRs own live status, dependencies, decisions and evidence. Keep the plan current only when scope, approach or acceptance changes; do not copy changing task statuses, version inventories or test totals into it.

**Outcome:** one independently buildable, distributable, installable, operable, updateable and recoverable BTHWANI product, preserving every capability in the approved reference scope and all BTHWANI achievements. Repair weak or incomplete implementations; remove unnecessary complexity, not capabilities. Use existing source and mechanisms; no competing product or wholesale rewrite. Optimize for delivered, verified value and lifecycle cost, not number of repositories, issues or lines changed.

The scope includes original public modules, applications, extensions, supported integration interfaces, SDKs, operational and extension-development capabilities at a fixed, explicitly selected reference revision set, plus existing BTHWANI work. The reference set is not established by this document alone. Reconcile upstream release and component revisions, current sources and rights; obtain owner decisions for inaccessible or restricted assets. Reconcile conflicting BTHWANI and upstream behavior explicitly at its owner; incompatibility is a qualification problem, not grounds for discarding achievements. Do not silently omit a capability, redefine a failure as optional, or copy assets without rights. New upstream capabilities after the reference freeze are candidates for subsequent intake, not a moving acceptance target. External providers may remain configurable and disabled until lawfully authorized; prove their capability with suitable test environments. Mock-only evidence is not live-provider acceptance. Any mandatory acceptance gap remains a blocker.

## Execution model and initial decisions

- Begin with read-only inventory and protection, then select independent ready work by risk, value and dependencies. A–Z below are coverage areas, not sequential waves. Run independent work in parallel, with one coordinated writer per shared input (especially manifests, locks, migrations and integration refs).
- Use existing PRs and issues before creating a new work record. At the owning record state outcome, exact inputs, affected consumers, acceptance checks, constraints, review needs and recovery. Deliver small coherent increments; stop affected work on a material conflict, denial or unresolved protected decision, continue independent authorized work.
- Keep source-linked development distinct from reproducible release inputs. Do not replace the reference runtime, mutate real data, publish or spend merely to test a candidate. Establish actual environment, access, active jobs and recovery before action.
- Assess repository consolidation and simplification through isolated reversible experiments. Before baseline acceptance, actual application/repository consolidation, renaming, unrelated architectural refactors, branding and new functional adaptation remain deferred under AGENTS.md. Necessary stabilization, restoration of reference capabilities, dependency/security repairs and removal of demonstrated blockers are in scope; an actual boundary change before acceptance requires a specific owner-approved change of that constraint. Never reduce scope to make a gate pass.

## Work packages A–Z

Each package has a deliverable and exit evidence. Reuse existing tests, manifests, issue/PR evidence and release metadata rather than parallel inventories. Dependencies listed are logical; independent investigation can begin immediately.

### A — Reference capability and rights scope

Select and pin upstream product/component/extension/application revisions and current BTHWANI achievements. Derive capability coverage from routes, controllers, schemas, migrations, UI flows, events, permissions, jobs, providers, SDKs, deployment modes, tests and public contracts; compare actual reference behavior where possible. Map each capability to owning component, exact revision, acceptance test and any missing asset/right. Use existing executable tests and owning records; a generated coverage index is useful only if it avoids duplicate truth. Include dormant, incomplete and externally consumed capabilities. Verify AGPL/GPL and other applicable terms, copyright notices, distribution and network-source obligations; do not equate repository possession with copyright ownership. Owner resolves legal scope and unavailable assets.
**Exit:** fixed reference and complete traceability for mandatory capabilities, no unacknowledged gaps; unresolved rights block affected adoption and baseline acceptance.

### B — Preserve assets and recoverability

Inventory actual Git roots, remotes, active branches/worktrees, unique changes, pinned revisions, builds and environments. Preserve unmerged work in authorized owning repositories, plus protected data/configuration/key backups outside Git. Verify isolated restore before destructive or material changes. Never reset another writer, prune work in use or delete pinned history. Reconcile historical reports with actual runtime.
**Exit:** verified recoverability of source, unique work and affected runtime/data; documented recovery evidence at the owning record. Relates to platform #5.

### C — Governance and delivery

Adopt the central entry, product direction, procedures and this plan through the existing governance PR. Verify instruction discovery in independent checkouts and scoped guidance; keep README/contribution/security entry points and native PR/issue mechanisms aligned. Resolve earlier omissions of Storefront and Postman human-review/no-agent-merge constraints (owning restoration PRs). Review the ten earlier branch rulesets whose creation exceeded explicit authorization; do not roll back or extend permissions without owner decision. The previously denied protection batch must not be retried through other tools. Qualify safe checks before enforcing them; private reporting channel and actual protections must be verified, not inferred from prose.
**Exit:** accepted central reference, consistent scoped instructions, protected decisions resolved and qualified enforcement evidenced; use #10 and #28.

### D — Immediate security and privacy containment/remediation

Trace Telemetry calls, scheduler and providers; prohibit unapproved external data transmission by default, test no-network behavior and explicit configuration. Audit inherited API/SDK host fallback, update manifest, routing registration and telemetry destinations. Investigate actual configuration and egress with authorized redacted evidence; a code path is not proof of a leak. Remove unsafe inherited reusable-workflow/secrets inheritance, insecure transport exceptions and excessive filesystem permissions after proving safe replacements. Verify tenant isolation, authentication, session recovery and Socket channel authorization. Assess exposed secrets through authorized methods; report findings privately per SECURITY.md. Containment is not closure.
**Exit:** owner-reviewed root-cause fixes, negative/permission/egress tests; no unapproved external data flow or known mandatory security blocker.

### E — Controlled source-to-artifact chain

Inventory direct/transitive package origin, gitlinks, resolved revisions, registries, integrity and actual loaded classes/modules. Start with the already-owned Composer sources; verify Console, SDKs, extensions, images and build actions. Build owned packages from pinned authorized sources; use appropriate existing distribution, not upstream npm packages or images merely sharing a name/version. Pin immutable inputs and artifact digests; exclude mutable latest tags in acceptance inputs. Preserve license notices and historical names where needed. Reconcile source/dev and release locks.
**Exit:** every product-owned artifact traces to accepted source, dependency/toolchain inputs and tested digest; no unapproved upstream fallback.

### F — Compatible dependency baseline

Compare resolved locks, supported runtime/toolchain ranges and actual consumer contracts. Qualify PHP/Laravel, MySQL/Redis, Node/pnpm, Ember shared packages and React Native/SDK/Gradle/iOS lines, including necessary platform differences. Use native workspaces, Composer path/VCS/registry and lock mechanisms. Preserve core/extensions separation and generated core-platform compatibility unless a demonstrably superior design replaces it. Resolve conflicts in shared dependencies and test consumers against the same approved versions used by the integrated product. Coordinate #12/#22/#26 before changing overlapping locks. Test clean frozen/locked installs, migrations and upgrades without unintended lock mutations.
**Exit:** compatible resolved graph per build/runtime unit; no unresolved dependency conflict or unexplained duplicate shared version; exact input and consumer-test evidence.

### G — Core and engines

Qualify Core API, Console, Socket, FleetOps, Storefront, Ledger, Pallet, IAM, AI, Customer Portal, Dev Engine, registry integration, shared Ember libraries/data and extension discovery. Restore reference capabilities that are absent from current manifests or disabled unintentionally. Pallet's source exists but direct host dependencies are missing; test the existing extension install route versus core inclusion, resolve older shared-library requirements and prove warehouse flows. Test real routes, services, persistence, authorization, jobs, UI and integration, not just module build. Fix root causes at owners, preserve extension install/update/uninstall contracts.
**Exit:** all in-scope engine capabilities accepted in the integrated product, including negative and failure/recovery paths.

### H — Missing extensions and external integration capabilities

Investigate QuickBooks, Xero, WooCommerce, Flespi, Samsara, LocoNav, Solid, billing-api and internals-api, plus every other capability discovered in A. Verify exact sources, licenses, versions, provider contracts, data handling, and legitimate access; do not import private packages from an external account without rights. Restore reference behavior or prove equivalent lawful implementation. For paid/real providers use approved sandbox/test accounts; distinguish simulation from full acceptance, no live merchant/customer connections or financial effects. Reconcile #13: preservation/qualification of the reference WooCommerce capability is stabilization, merchant acquisition and business adaptation are deferred.
**Exit:** all reference integrations trace to lawful source and required evidence; unavailable rights/providers or unverified mandatory behavior are explicit blockers, not exclusions.

### I — Applications and SDK consumers

Preserve Customer, Captain, Rider and Customer Web capabilities and current role boundaries. Compare SDK 1.x/2.x contracts, transitive Storefront SDKs, authentication and host config; qualify source-built controlled artifacts and all consumers. Exercise navigation, permissions, deep links, offline/resume, location/background tasks, notifications, session refresh/logout, accessibility, device-specific behavior and error recovery. Use existing mobile policy in DEVELOPMENT.md: approved EAS Android APK and iOS simulator builds from exact same candidate; Android physical-device verification; retain native projects. Simulator does not prove iPhone runtime; record actual iOS/device constraints and owner-approved target acceptance scope before baseline, never mark untested mandatory device behavior passed. No app merge or redesign now.
**Exit:** required platform-specific builds, device/behavior and contract gates pass on accepted inputs, with unsupported/unverified target evidence explicit. Reuse platform #6–#8 and app PRs.

### J — Routing and optimization

Preserve route computation, travel-time/distance, navigation, geospatial and optimization capabilities. Distinguish Valhalla and VROOM integration packages from routing/optimization services. Qualify independent hosts or approved providers with representative maps, route constraints, failure handling and performance; no automatic original Fleetbase registration. Maintain device/client contracts and avoid duplicate services without evidence.
**Exit:** expected routing and optimization behavior, valid fallback/error paths and authorized service configuration demonstrated.

### K — Contracts and data integrity

Identify owners of identity, organizations, orders/dispatch, products, stock, ledger, events and external contracts. Trace callers, authorization, schemas and state transitions; correct inconsistency at owners. Preserve financial exactness, balanced/attributable entries, idempotency, transactional stock movements, isolation, event ordering and migration compatibility. No new business rules, real charges, rates or settlement activation during baseline qualification. Verify migrations from prior supported data and concurrency/retry/reversal.
**Exit:** compatible contracts and integrity checks including failures, migration, concurrency and recovery; required independent review.

### L — Verification and test ownership

Preserve useful PHPUnit/Pest/QUnit/Jest/Playwright/Postman tests and examples. Tie capabilities to positive/negative assertions, roles and data invariants. Test real candidate integration using isolated fixtures; qualify coverage and failure detection, not merely test count/lint. Postman collections are reusable assets, not proof of behavior; retain requests, environments (without secrets), examples, scripts and assertions. Replace original Fleetbase checkout/key-dependent skips in contract tests with owned inputs and approved local CLI where supported. Preserve scope-specific review restrictions. Verify equivalent test coverage before moving ownership.
**Exit:** required checks actually run against candidate and fail on representative regressions; evidence linked to exact source/artifact, no silent skips.

### M — Tool and workflow rationalization

Inspect actual responsibilities and consumers of package linker, Fleetbase CLI, Gantry, Registry, Postman, Showcase, Guides, templates, CI and native Git/dependency tooling. Prefer built-in mechanisms when equivalent; preserve installer, extension authoring/discovery/publishing, SDK, fixture, documentation, contract and recovery capabilities. Select one authoritative implementation per duplicated responsibility after comparison and migration tests. Do not create custom orchestrators, agent platforms or duplicate trackers. Trial changes reversibly within the allowed scope.
**Exit:** proven replacement/equivalence and retirement plan for redundant tools; no broken consumers or loss of useful assets.

### N — Repository boundary review

Review every current repository and newly discovered lawful source against capability ownership, code coupling, simultaneous changes, release cadence, build/test independence, external consumers, distribution, security/rights and migration/recovery cost. The following are evaluation groups, not approved merge/deletion orders or an authoritative inventory (discover current repositories live):

| Group | Existing repository candidates | Direction to evaluate |
| --- | --- | --- |
| Integration authority | platform | Retain central product integration |
| Tight platform components | core-api, fleetops, storefront, ledger, pallet, iam-engine, ai, customer-portal, dev-engine, registry-bridge, ember-core, ember-ui, fleetops-data, fleetbase-extensions-indexer | Evaluate selective grouping or shared workspaces; preserve module contracts and independent extension lifecycle where justified |
| Product apps | customer-app, captain-app, rider-app, customer-web | Preserve and qualify individually; future adaptation only after acceptance |
| SDKs | fleetbase-js, storefront-js, fleetbase-php | Preserve all public integration capability; consolidate only if evidence supports |
| Routing integrations | valhalla, vroom | Preserve both responsibilities, evaluate ownership |
| Libraries | countries, ember-accounting, intl-lint, laravel-mysql-spatial, laravel-twilio, leaflet-routing-machine | Evaluate general upstream dependency versus owned patch maintenance; verify all consumers and recoverability |
| Distribution/operations | registry, gantry, fleetbase-cli | Clarify complementary and overlapping responsibilities; preserve publishing, licensing, installation and recovery |
| Tooling/reference | postman, showcase, guides, starter-extension | Evaluate colocating tests, fixtures, knowledge and extension scaffolding at owners, preserve all capability |

Compare existing superproject + native workspace with selective modular monorepo and other justified boundaries using an isolated representative slice (shared library + engine + host + install/upgrade/extension tests). Measure development/release effort, coupling, test/build results, failure isolation, upstream intake and recovery; reject changes without demonstrated benefit. Preserve history, tags, existing package names/consumers and provenance. No permanent boundary change before baseline unless specifically approved as an exception under AGENTS.md.
**Exit:** evidence-backed disposition per repository, migration/compatibility/recovery proof for any proposed boundary change. Do not make target repo count a success metric.

### O — Code simplification

After establishing behavioral characterization, find actual duplicate implementations, dead paths, unnecessary indirection, cyclic dependencies and ownership overlap; include dynamic providers, routes, events, commands, plugins and external consumers before declaring code unused. Fix at owners, choose best equivalent implementation, preserve contracts and rollback. Do not combine broad unrelated cleanup with security/lock changes.
**Exit:** measurable reduction of justified complexity with regression/consumer proof; no capability loss.

### P — Clean and reproducible build

Build API, Console, Socket, required engines/extensions, SDKs, distribution modes and apps from fresh authorized checkouts and native locks using pinned supported toolchains. Inspect installed versions, compiled output and image identities; separate local links from release input. Fail on unexpected lock changes. Test the artifacts produced, not another checkout or original image. Record build commands, environment, exact commits, input locks and output digests in native build/PR/release evidence.
**Exit:** repeatable clean build/install of all required outputs and integrity/provenance verified; no dependency on preexisting vendor/node_modules caches.

### Q — Distribution and release provenance

Compare existing Registry, Releases, Packages, GHCR and applicable distribution routes for each artifact. Preserve catalog, extension discovery, licensing/entitlement, package and install/update capability; ordinary registry hosting is not a substitute for all Registry functions. Qualify controlled artifact availability, signatures/attestations where supported, integrity, SBOM and applicable notices. Use native release metadata to bind exact source/locks/tools/images/artifacts and test evidence; no second hand-maintained manifest. No production publishing, paid accounts or credential changes implied.
**Exit:** independently retrievable, verified release materials and qualified distribution paths; preserve prior releases for recovery.

### R — CI and delivery enforcement

Inventory inherited workflows, triggers, checkout refs, reusable actions, token scopes, secrets, network destinations and publish/deploy effects. Replace upstream-only acceptance paths with BTHWANI-owned revisions and artifacts, pin actions and scope tokens. Keep unqualified external workflows disabled; qualify existing API/Console CI, migrations, integration and native app gates in #26 and related work. Prove negative checks fail, enforce only qualified checks under actual authorized protection. No missing/disabled/skipped check marked pass, no weakening coverage or rules. Record review and recheck exact merge result.
**Exit:** relevant verification executes and protects delivery with required independent review and owner-approved settings; no unqualified workflow reliance.

### S — Runtime and infrastructure

Verify actual host, Compose project, mounts, image digests, loaded code and process topology before relying on preview. Preserve isolated reference/development environments; use approved access. Qualify database/cache/storage/Socket/queue/scheduler, health/readiness, authentication, network segmentation, secrets, restart, lost connectivity, job retries and partial failure. Never use live/reference data for destructive tests. Observe actual egress and service behavior with redacted logs.
**Exit:** accepted artifact set runs correctly in isolated deployment with representative data, failure and recovery evidence; health alone insufficient.

### T — Security acceptance

Apply risk-relevant NIST SSDF, OWASP ASVS and MASVS controls to real candidate; dependency audit, secret handling, auth/session/tenant boundaries, payment/data integrity, API validation, supply chain, plugin/provider permissions and network isolation. Check actual affected paths and negative cases; resolve vulnerabilities and documented risk decisions per authorized scope. Reuse existing scanners and tests without broad unauthorized scanning. Keep sensitive details private.
**Exit:** applicable mandatory security/privacy checks and independent reviews complete; no known security blocker or unresolved mandatory evidence.

### U — Reliability and performance

Set measurable representative workload, latency/error/resource and availability objectives with owner input where needed; compare before/after. Test concurrent dispatch, inventory/ledger writes, queues, tracking and provider degradation. Measure failure/retry/restart and sustained loads safely on isolated infrastructure. Tune or redesign only demonstrated bottlenecks. Avoid performance claims from incomparable environments.
**Exit:** approved target thresholds met with reproducible workload/metrics and no unacceptable behavioral regression.

### V — Install, upgrade, rollback and recovery

Qualify existing Gantry/scripts and all reference installation/distribution modes in scope. Test new install, supported prior-release upgrade, interrupted/failed update, rollback or forward recovery, backup/isolated restore of data/configuration/artifacts and representative behavior. Validate restore across supported data schema versions; protect keys and secrets outside Git. Define and verify approved RPO/RTO where applicable. Never overwrite reference or production to test.
**Exit:** repeatable independent recovery from retained release inputs and protected backups, actual restore evidence; #5 and registry/operations work.

### W — Independence acceptance

In an authorized isolated test environment, block original Fleetbase-specific Git repos, registries, Docker namespaces, service endpoints and fallback destinations while retaining explicitly qualified public dependencies/providers. Execute required clean build, distribution/install, integrated runtime, updates and recovery paths; verify actual network/lookup behavior, not merely grep. Distinguish historical URLs, package identifiers and legal notices from executable dependency. Preserve optional upstream intake outside the acceptance path.
**Exit:** zero mandatory original Fleetbase dependency and zero unauthorized outbound data flow; all required scenarios pass without it.

### X — Integrated product acceptance

Assemble the exact candidate through native integration refs/locks and release metadata. Run mandatory capability, contract, security, compatibility, clean build, mobile/web, runtime, failure, performance, upgrade/restore and independence checks on that set. Link acceptance evidence and reviews at owning issues/PRs. Verify both reference parity and unique BTHWANI achievements. A changed input invalidates affected prior evidence unless unchanged applicability is demonstrated. Apply the gates below; record owner acceptance of the exact baseline, not merely an approval of this plan.
**Exit:** all mandatory gates met, review and authorization complete, accepted release set identified and independently recoverable.

### Y — Approved transition and retirement

After baseline acceptance, evaluate remaining repository consolidation, simplification and identity/organizational changes per N and O. Use small reversible transitions, consumer updates, equivalence checks and protected review. Archive redundant repositories only after explicit authorization and verifying all pinned consumers, historical versions, rights and unique work are retained/recoverable. Do not delete/transfer repositories or request delete_repo. Revalidate accepted product behavior after each transition; do not lose the baseline.
**Exit:** verified transition without lost capabilities/history or unresolved dependency/recovery break; no artificial repo-count target.

### Z — Product adaptation and continuous evolution

Only after baseline acceptance start product-specific journeys/branding, application integration, commercial model and new capabilities per PRODUCT.md. Continue selective upstream intake, revalidate changed components and consumers, and retain independent releases/recovery. Resolve protected commercial/legal/financial/production decisions separately.
**Exit:** subsequent changes meet the same applicable acceptance and review discipline; this is ongoing product engineering, not a prerequisite for baseline acceptance.

## Acceptance decision (all required gates; no inferred pass)

| Gate | Mandatory result and evidence |
| --- | --- |
| Capability scope and parity | 100% of fixed reference capabilities and BTHWANI achievements mapped and accepted; zero missing or silently excluded capabilities; unresolved rights or mandatory provider/device checks block |
| Sources and inputs | Every owned source, revision, resolved dependency, toolchain and artifact identity/provenance known; zero unexplained conflicts or unknown owned release artifacts |
| Quality and contracts | All required native and integrated tests pass on exact candidate, including negative, security, data, consumer and recovery paths; zero known acceptance-blocking defects; no skipped/missing mandatory checks |
| Build and distribution | Clean repeatable required outputs, verified distribution/integrity and artifact-consumer links; no accidental lock mutation or original fallback |
| Runtime and devices | Representative integrated journeys, required supported platform/device targets, actual permissions, jobs, events and failure behavior accepted |
| Security and privacy | Applicable controls and independent review evidenced; no unauthorized outbound data or unresolved mandatory security/rights gap |
| Performance/reliability | Approved workload thresholds and failure/recovery behavior met |
| Independence | Required build/install/operate/update/recover path works with Fleetbase-specific access blocked |
| Recovery | Verified isolated restore, update/rollback, preserved unique work, release history and protected backups |
| Governance/transition | Required reviews/owner decisions and actual enforceable gates satisfied; demonstrated unnecessary duplication within approved stabilization scope addressed; nonessential later refactors do not expand or falsify baseline gate |

100% means all mandatory acceptance conditions met against a fixed scope, not proof of absence of unknown future defects. No percentage is measured until the reference and required checks are established. No approval by the plan author, green automated review, health endpoint, isolated unit suite, or prior test report substitutes for required human review and integrated acceptance.

## Start here: reuse live work

These are starting references from the reviewed plan, not a frozen queue or status table. Recheck current state and exact heads before acting.
- [#3 security dependencies](https://github.com/samriqobth/platform/issues/3), [PR #12](https://github.com/samriqobth/platform/pull/12): qualify security candidate, clean migrations, dependency audit and recovery. Coordinate with [#11 source integration](https://github.com/samriqobth/platform/issues/11) and [PR #22](https://github.com/samriqobth/platform/pull/22) on overlapping Composer inputs; separate dev and release locks.
- [#10 CI/enforcement](https://github.com/samriqobth/platform/issues/10), [PR #26](https://github.com/samriqobth/platform/pull/26), [PR #28](https://github.com/samriqobth/platform/pull/28): qualify CI and governance; resolve protected review and enforcement gaps. [#5 recovery](https://github.com/samriqobth/platform/issues/5): preserve and prove recoverability.
- Discover existing security/auth/realtime, mobile/device, Captain, Customer, registry/distribution and integration records in Project 2 and owning repositories; reuse app/SDK PRs. Reconcile [#13 WooCommerce](https://github.com/samriqobth/platform/issues/13) as described in H and leave future business adaptation deferred.
- First independent ready work: scope/protect current source and recoverability; investigate/contain unauthorized outbound connections and inherited CI; coordinate exact locked source candidate; qualify existing tests and engines/apps where inputs allow. Do not wait for unrelated blockers. Add an owning issue only for a real uncovered outcome; use private reporting for sensitive details.

## Engineering references

Apply the relevant controls proportionately; no certification or blanket compliance claim: [NIST SSDF](https://csrc.nist.gov/projects/ssdf), [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP MASVS](https://mas.owasp.org/MASVS/), [SLSA](https://slsa.dev/), [SPDX](https://spdx.dev/). Use incremental displacement and feedback-driven AI-assisted development where useful, with independent review and native delivery evidence. No new mandated tool, additional agent, reporting format or parallel management system.
