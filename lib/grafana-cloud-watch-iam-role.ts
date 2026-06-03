import * as iam from 'aws-cdk-lib/aws-iam';
import { NagSuppressions } from 'cdk-nag';
import { Construct } from 'constructs';

const GRAFANA_CLOUD_AWS_ACCOUNT_ID = '008923505280';

export interface GrafanaCloudWatchIamRoleProps {
  readonly externalId: string;
  readonly roleName: string;
}

export class GrafanaCloudWatchIamRole extends Construct {
  public readonly role: iam.Role;

  constructor(scope: Construct, id: string, props: GrafanaCloudWatchIamRoleProps) {
    super(scope, id);

    this.role = new iam.Role(this, 'Role', {
      roleName: props.roleName,
      description: 'Role used by Grafana Cloud to read CloudWatch metrics.',
      assumedBy: new iam.AccountPrincipal(GRAFANA_CLOUD_AWS_ACCOUNT_ID),
      externalIds: [props.externalId],
    });

    this.role.addToPolicy(
      new iam.PolicyStatement({
        effect: iam.Effect.ALLOW,
        actions: [
          'tag:GetResources',
          'cloudwatch:GetMetricData',
          'cloudwatch:ListMetrics',
          'apigateway:GET',
          'aps:ListWorkspaces',
          'autoscaling:DescribeAutoScalingGroups',
          'dms:DescribeReplicationInstances',
          'dms:DescribeReplicationTasks',
          'ec2:DescribeTransitGatewayAttachments',
          'ec2:DescribeSpotFleetRequests',
          'shield:ListProtections',
          'storagegateway:ListGateways',
          'storagegateway:ListTagsForResource',
        ],
        resources: ['*'],
      }),
    );

    NagSuppressions.addResourceSuppressions(
      this.role,
      [
        {
          id: 'AwsSolutions-IAM5',
          reason:
            'Grafana CloudWatch integration requires wildcard resources for CloudWatch metric and AWS service discovery APIs that do not support resource-level constraints.',
        },
      ],
      true,
    );
  }
}
