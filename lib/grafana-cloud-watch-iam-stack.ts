import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { GrafanaCloudWatchIamRole } from './grafana-cloud-watch-iam-role';

export class GrafanaCloudWatchIamStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const externalId = new cdk.CfnParameter(this, 'externalId', {
      type: 'String',
      description: 'Grafana Cloud identifier, also called the Prometheus username or instance ID.',
      minLength: 1,
      maxLength: 1224,
      allowedPattern: '[\\w+=,.@:\\/-]+',
      constraintDescription:
        'External ID must contain only characters accepted by AWS STS: letters, numbers, underscore, plus, equals, comma, period, at-sign, colon, slash, or hyphen.',
    });

    const iamRoleName = new cdk.CfnParameter(this, 'iamRoleName', {
      type: 'String',
      default: 'GrafanaLabsCloudWatchIntegration',
      description: 'Name of the IAM role used by Grafana Cloud for the CloudWatch integration.',
      minLength: 1,
      maxLength: 64,
      allowedPattern: '[\\w+=,.@-]+',
      constraintDescription:
        'IAM role name must contain only letters, numbers, underscore, plus, equals, comma, period, at-sign, or hyphen.',
    });

    const grafanaCloudWatchIamRole = new GrafanaCloudWatchIamRole(this, 'GrafanaCloudWatchIntegrationRole', {
      externalId: externalId.valueAsString,
      roleName: iamRoleName.valueAsString,
    });

    new cdk.CfnOutput(this, 'roleArn', {
      value: grafanaCloudWatchIamRole.role.roleArn,
      description: 'IAM role ARN to use when creating the Grafana Cloud CloudWatch scrape job.',
    });
  }
}
