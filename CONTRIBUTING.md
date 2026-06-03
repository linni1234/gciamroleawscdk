# Contributing

Thanks for helping improve this project.

## Development Setup

Install dependencies with lifecycle scripts disabled:

```bash
npm ci --ignore-scripts
```

Run the standard checks:

```bash
npm run check
```

## Pull Request Guidelines

- Keep changes focused and easy to review.
- Include or update tests for IAM policy, trust policy, or parameter behavior changes.
- Run `npm run build`, `npm test`, and `npm run synth` before opening a PR.
- Do not commit secrets, Grafana external IDs, AWS credentials, `cdk.out/`, `dist/`, or `node_modules/`.
- Document any new `cdk-nag` suppression with a specific reason.

## IAM Changes

This project creates a cross-account IAM role for Grafana Cloud. Treat IAM policy changes as security-sensitive:

- Prefer the smallest permission set that supports the Grafana Cloud integration.
- Keep the external ID condition on the trust policy.
- Avoid broadening the trusted principal beyond Grafana Cloud's documented AWS account unless the README and tests are updated with the reason.
