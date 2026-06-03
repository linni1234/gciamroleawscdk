# Releasing

This repository is intended to be released through GitHub tags and releases.

## Release Checklist

1. Confirm the working tree is clean.
2. Run:

   ```bash
   npm ci --ignore-scripts
   npm run check
   ```

3. Review `npm run audit:prod`.
   - At the time of `0.1.0`, `aws-cdk-lib` bundles a vulnerable `brace-expansion` version that npm cannot override automatically.
   - Upgrade `aws-cdk-lib` when AWS publishes a fixed bundle.
4. Update `CHANGELOG.md`.
5. Commit the release changes.
6. Tag the release:

   ```bash
   git tag v0.1.0
   git push origin main --tags
   ```

7. Create a GitHub release from the tag and paste the relevant changelog section.
