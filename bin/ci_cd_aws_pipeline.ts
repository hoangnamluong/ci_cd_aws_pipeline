#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { CiCdAwsPipelineStack } from "../lib/ci_cd_aws_pipeline-stack";

const app = new cdk.App();
new CiCdAwsPipelineStack(app, "CiCdAwsPipelineStack", {
  env: {
    account: "243124497130",
    region: "ap-southeast-1",
  },
});

app.synth();
