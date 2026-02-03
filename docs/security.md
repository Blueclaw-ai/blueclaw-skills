# Security Guidelines

## Principles

- **Deterministic Output** - All skills produce consistent output for identical inputs
- **No Secrets** - Skills never store, log, or transmit secrets; all sensitive data is passed via context only
- **No Network by Default** - Skills make no network calls; external communication is handled by Dockyard
- **Transparent Behavior** - All side effects (if any) are explicit and documented

## Dependency Management

- **Zero Runtime Dependencies:** This package has zero runtime dependencies, eliminating supply chain risks.
- **Dev Only:** TypeScript is the only development dependency.
- **Regular Audits:** Run `npm audit` to check for vulnerabilities.

## Code Security

- **Strict Types:** TypeScript strict mode prevents common vulnerabilities at compile time.
- **Input Validation:** All validators perform strict type checking on inputs.
- **No Dynamic Code:** No `eval()` or dynamic code execution.
- **No File System Access:** Skills do not read or write files.
- **No Network Calls:** Skills make no HTTP requests, DNS lookups, or network connections.
- **No Console Output:** Skills return data via SkillResult, not stdout/stderr.
- **Pure Functions:** Skills are deterministic; same input always produces same output.

## State Management

- **Immutable by Default:** Skills receive immutable context and return new state objects.
- **State Merging:** Use `mergeState()` to safely combine state updates.
- **No Mutations:** Never modify context.state directly; return updated state in result.

## Release Security

- **Reproducible Builds:** Deterministic output ensures integrity across builds.
- **Version Pinning:** All dependencies locked in `package-lock.json`.
- **Audit Trail:** All changes tracked in git history with clear commit messages.
- **Type Safety:** Full TypeScript compilation prevents runtime type errors.

## Future External Integrations

- **Dockyard Bridges:** Network calls and I/O are delegated to Dockyard
- **MVP Scaffolds:** Skills like watcher and publisher are placeholders ready for extension
- **Clear Boundaries:** Skills prepare data; Dockyard handles delivery

## Reporting Security Issues

If you discover a security vulnerability, please report it privately to the maintainers rather than using public issue trackers.
