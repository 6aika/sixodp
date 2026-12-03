import {aws_ec2, aws_iam, aws_s3, aws_ssm, Stack} from "aws-cdk-lib";
import {Construct} from "constructs";
import {Key} from "aws-cdk-lib/aws-kms";
import {BackgroundServerStackProps} from "./background-server-stack-props";
import {EbsDeviceVolumeType} from "aws-cdk-lib/aws-ec2";
import {ManagedPolicy} from "aws-cdk-lib/aws-iam";

export class BackgroundServerStack extends Stack {

    constructor(scope: Construct, id: string, props: BackgroundServerStackProps) {
        super(scope, id, props);
    }

}