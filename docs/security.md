# Security Guidelines

## Dependency Management

- **No Runtime Dependencies:** This package has zero runtime dependencies, eliminating supply chain risks.
- **Dev Only:** TypeScript is the only development dependency.
- **Regular Audits:** Run `npm audit` to check for vulnerabilities.

## Code Security

- **Strict Types:** TypeScript strict mode prevents common vulnerabilities at compile time.
- **Input Validation:** All validators perform strict type checking.
- **No Dynamic Code:** No `eval()` or dynamic code execution.
- **No External Calls:** No network requests or file system access.

## Release Security

- **Reproducible Builds:** Deterministic output ensures integrity.
- **Version Pinning:** Lock dependencies in `package-lock.json`.
- **Audit Trail:** All changes tracked in git history.

## Reporting Security Issues

If you discover a security vulnerability, please report it privately to the maintainers rather than using public issue trackers.
