# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses semantic versioning.

## [0.1.0] - 2026-06-03

### Added

- Initial AWS CDK stack for the Grafana Cloud CloudWatch IAM integration.
- IAM role with Grafana Cloud trust principal and external ID condition.
- Read-only CloudWatch and AWS service discovery permissions required by Grafana Cloud.
- `roleArn` CloudFormation output for Grafana Cloud scrape job setup.
- `cdk-nag` AWS Solutions checks with a documented IAM wildcard suppression.
- Unit tests for trust policy, deploy-time parameters, permissions, and nag suppression metadata.
- README instructions for standard AWS credentials and `aws-vault`.
