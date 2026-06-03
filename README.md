# Grafana Cloud IAM CDK

AWS CDK project that creates the AWS IAM role required for Grafana Cloud to read CloudWatch metrics without sharing AWS access keys.

An AWS CDK alternative to the Terraform snippet for creating the Grafana Cloud CloudWatch integration IAM role.

## What It Creates

- An IAM role trusted by the Grafana Cloud AWS account `008923505280`
- An external ID condition for secure cross-account role assumption
- A read-only policy matching Grafana Cloud's CloudWatch integration requirements
- A `roleArn` CloudFormation output for the Grafana Cloud scrape job
- `cdk-nag` AWS Solutions checks with a documented exception for required discovery wildcards

## What It Does Not Create

- Grafana Cloud stacks, dashboards, data sources, or scrape jobs
- AWS access keys or secret keys
- CloudWatch alarms, metrics, log groups, or application resources

## CDK Structure

The app follows the standard CDK pattern of using a stack as the deployment boundary and a construct for the reusable infrastructure:

- `bin/grafana-cloud-iam-cdk.ts` creates the CDK app and enables `cdk-nag` AWS Solutions checks.
- `lib/grafana-cloud-watch-iam-stack.ts` defines the deployable CloudFormation stack, parameters, and `roleArn` output.
- `lib/grafana-cloud-watch-iam-role.ts` defines the reusable construct that creates the IAM role, trust policy, read policy, and documented `cdk-nag` suppression.
- `test/grafana-cloud-watch-iam-stack.test.ts` validates the synthesized CloudFormation template with CDK assertions.

## Prerequisites

- Node.js 20 or newer
- AWS credentials configured for the target account
- AWS CDK bootstrapped in the target account and region
- Your Grafana Cloud external ID

Find the external ID in the Grafana Cloud Portal by opening the Prometheus card and selecting **Details**.

## Quick Start

```bash
npm ci --ignore-scripts
npm run check
npm run deploy -- \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

After deployment, copy the `roleArn` output into the Grafana Cloud CloudWatch scrape job configuration.

Example output:

```text
Outputs:
GrafanaCloudWatchIamStack.roleArn = arn:aws:iam::123456789012:role/GrafanaCloudWatchIntegration
```

Lifecycle scripts are intentionally disabled by `.npmrc` to reduce package supply-chain risk. Dependency versions are pinned in `package.json` and `package-lock.json` so synth and deploy behavior stays reproducible.

## Deploy With Standard AWS Credentials

Verify which AWS account your current shell is using:

```bash
aws sts get-caller-identity
```

Bootstrap the account and region if needed:

```bash
npx cdk bootstrap
```

Preview the change:

```bash
npm run diff -- \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

Deploy the stack:

```bash
npm run deploy -- \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

## Deploy With aws-vault

List your available profiles:

```bash
aws-vault list
```

Verify the target account:

```bash
aws-vault exec YOUR_PROFILE -- aws sts get-caller-identity
```

Bootstrap the account and region if needed:

```bash
aws-vault exec YOUR_PROFILE -- npx cdk bootstrap
```

Preview the change:

```bash
aws-vault exec YOUR_PROFILE -- npm run diff -- \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

Deploy the stack:

```bash
aws-vault exec YOUR_PROFILE -- npm run deploy -- \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

## Destroy

To delete the IAM role and policy, run CDK destroy. This is the CDK equivalent of `terraform destroy`.

```bash
npm run cdk -- destroy \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

With `aws-vault`:

```bash
aws-vault exec YOUR_PROFILE -- npm run cdk -- destroy \
  --parameters externalId="YOUR_GRAFANA_EXTERNAL_ID" \
  --parameters iamRoleName="GrafanaCloudWatchIntegration"
```

Use the same AWS account, region, and profile that you used for deployment.

Destroying the CDK stack does not delete anything in Grafana Cloud. Delete or disable the Grafana Cloud scrape job separately if you no longer want it configured.

## Useful Commands

```bash
npm run build
npm test
npm run synth
npm run check
npm run audit:prod
```

## Troubleshooting

If `aws sts get-caller-identity` fails, confirm your AWS CLI profile or use `aws-vault exec YOUR_PROFILE -- aws sts get-caller-identity`.

If `cdk deploy` says the environment is not bootstrapped, run `npx cdk bootstrap` in the target AWS account and region.

If Grafana Cloud cannot assume the role immediately after deploy, wait a short time for AWS IAM propagation and retry.

If `npm audit --omit=dev` reports `brace-expansion` under `aws-cdk-lib`, note that this is bundled inside the CDK package and cannot be overridden by npm. Upgrade `aws-cdk-lib` when AWS publishes a fixed bundle.

## Security Notes

- The trust policy only allows Grafana Cloud's AWS account to assume the role.
- The external ID condition helps prevent confused deputy attacks.
- The permissions are read-only and scoped to CloudWatch metric discovery and related AWS service discovery APIs required by Grafana Cloud.
- The `AwsSolutions-IAM5` suppression is intentional because CloudWatch metric discovery and several AWS list APIs require `Resource: "*"` and do not support resource-level constraints.
- Never commit real Grafana external IDs, AWS access keys, or session tokens.

## Contributing

See `CONTRIBUTING.md`.

## Security

See `SECURITY.md`.

## License

MIT
