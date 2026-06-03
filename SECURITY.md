# Security Policy

## Reporting a Vulnerability

Please do not open public issues for vulnerabilities.

Report security concerns privately to the repository owner. Include:

- A short description of the issue
- Impacted files or resources
- Steps to reproduce, if applicable
- Suggested mitigation, if known

## Supported Versions

This project is pre-1.0. Security fixes are expected to land on the latest released version.

## Security Model

The stack creates an AWS IAM role that Grafana Cloud can assume to read CloudWatch metrics. The intended controls are:

- Trust is limited to Grafana Cloud's documented AWS account.
- `sts:ExternalId` is required to reduce confused deputy risk.
- The attached policy is read-only and limited to CloudWatch metric discovery plus related AWS service discovery APIs.
- `Resource: "*"` is documented and suppressed for `cdk-nag` because the required list/discovery APIs do not support resource-level constraints.

Never commit real Grafana external IDs, AWS access keys, session tokens, or customer-specific account details.
