# Security review — 2026-12-24

Scope: public static Sudo Command website (React/Vite), generated bilingual pages, CI and existing GitHub Pages deployment. It is not the authenticated systems shown in the portfolio.

## Findings and changes

1. Critical — known vulnerable Vite versions in the development/build toolchain. Evidence: GitHub Actions PR #59 audit and npm audit flagged the previous Vite lock at versions covered by current advisories. Remediation: update to Vite 8.4.5, pin the package version and lock; npm audit reported zero known vulnerabilities after installing. The release audit gate remains enforced. This is a known dependency audit, not proof all vulnerabilities are absent.
2. Medium, defense in depth — risks can arise between deployments. Existing Dependabot and release audit are preserved; an independent weekly security audit is added without deploying or modifying production. Investigate failures before releasing updates. No automatic merging.
3. Informational hosting limitation — GitHub Pages is static. The build ensures early meta CSP with hash-based policy, no inline event handlers, scripts and images from permitted origins, no cross-origin network requests or direct form submission, referrer policy, and artifact integrity. Meta CSP cannot enforce all HTTP-header defenses (e.g. frame-ancestors). Verify actual TLS and edge response headers after custom-domain activation. No claim of an external penetration test or full certification.
4. Portfolio privacy — the existing deployment tests guard reviewed screenshots and forbid internal project destinations and credential-like files. New examples use synthetic information, and the live contact brief remains local until the visitor deliberately opens email or copies it to LINE. Keep customer data, credentials and internal system URLs out of the public repository. The unused legacy App has an empty third-party form key and is not the shipped entry point.

Verification: patched npm audit returned zero; lint, build, security policy, artifact checks and internal link checks were run locally. GitHub Actions must pass before merging. Review alerts regularly, use owner-approved access, and rotate any exposed secret rather than merely deleting it.
