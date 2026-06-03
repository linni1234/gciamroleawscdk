import * as cdk from 'aws-cdk-lib';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { GrafanaCloudWatchIamStack } from '../lib/grafana-cloud-watch-iam-stack';

describe('GrafanaCloudWatchIamStack', () => {
  const synthesizeTemplate = (): Template => {
    const app = new cdk.App();
    const stack = new GrafanaCloudWatchIamStack(app, 'TestStack');

    return Template.fromStack(stack);
  };

  it('creates an IAM role that Grafana Cloud can assume with an external ID', () => {
    const template = synthesizeTemplate();

    template.hasResourceProperties('AWS::IAM::Role', {
      AssumeRolePolicyDocument: {
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: 'sts:AssumeRole',
            Condition: {
              StringEquals: {
                'sts:ExternalId': {
                  Ref: 'externalId',
                },
              },
            },
            Effect: 'Allow',
            Principal: {
              AWS: {
                'Fn::Join': [
                  '',
                  [
                    'arn:',
                    {
                      Ref: 'AWS::Partition',
                    },
                    ':iam::008923505280:root',
                  ],
                ],
              },
            },
          }),
        ]),
      },
      Description: 'Role used by Grafana Cloud to read CloudWatch metrics.',
      RoleName: {
        Ref: 'iamRoleName',
      },
    });
  });

  it('validates deploy-time parameters', () => {
    const template = synthesizeTemplate();

    template.hasParameter('externalId', {
      Type: 'String',
      MinLength: 1,
      MaxLength: 1224,
      AllowedPattern: '[\\w+=,.@:\\/-]+',
    });

    template.hasParameter('iamRoleName', {
      Type: 'String',
      Default: 'GrafanaLabsCloudWatchIntegration',
      MinLength: 1,
      MaxLength: 64,
      AllowedPattern: '[\\w+=,.@-]+',
    });
  });

  it('grants the CloudWatch integration discovery permissions', () => {
    const template = synthesizeTemplate();

    template.hasResourceProperties('AWS::IAM::Policy', {
      PolicyDocument: {
        Statement: Match.arrayWith([
          Match.objectLike({
            Action: Match.arrayWith([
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
            ]),
            Effect: 'Allow',
            Resource: '*',
          }),
        ]),
      },
    });
  });

  it('documents the expected IAM wildcard exception for cdk-nag', () => {
    const template = synthesizeTemplate();

    template.hasResource('AWS::IAM::Policy', {
      Metadata: {
        cdk_nag: {
          rules_to_suppress: Match.arrayWith([
            Match.objectLike({
              id: 'AwsSolutions-IAM5',
              reason: Match.stringLikeRegexp('requires wildcard resources'),
            }),
          ]),
        },
      },
    });
  });
});
