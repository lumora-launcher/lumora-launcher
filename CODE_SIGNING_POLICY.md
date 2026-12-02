# Code Signing Policy — Lumora Launcher

This project uses free code signing provided by **[SignPath.io](https://about.signpath.io/)** with a certificate issued by the **[SignPath Foundation](https://signpath.org/)**.

## Team Roles

- **Committers & Reviewers:** Project maintainers with write access to the official [`lumora-launcher/lumora-launcher`](https://github.com/lumora-launcher/lumora-launcher) repository.
- **Approvers:** Repository owners responsible for reviewing release builds before signing.

## Build & Signing Process

1. All official release artifacts are built transparently from tagged commits (`v*`) on GitHub-hosted CI runners via [`.github/workflows/release.yml`](.github/workflows/release.yml).
2. No locally compiled binaries are submitted for official signing.
3. Every signed release corresponds directly to a publicly auditable Git tag and GitHub Release.

## Privacy Policy

Lumora Launcher collects **no telemetry or personal data**. See our full [Privacy Policy](PRIVACY_POLICY.md) (also available at [https://lumora-launcher.github.io/lumora-launcher/privacy.html](https://lumora-launcher.github.io/lumora-launcher/privacy.html)).
